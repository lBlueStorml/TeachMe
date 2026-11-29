// Conjugaisons calculées à partir de listes simples.

const ES_PERSONS = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ellas / ustedes'];
const ES_PERSONS_FR = ['je', 'tu', 'il / elle / vous (poli)', 'nous', 'vous (en Espagne)', 'ils / elles / vous (plusieurs)'];

const ES_END = {
  ar: {
    pres: ['o', 'as', 'a', 'amos', 'áis', 'an'],
    pret: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'],
    pp: 'ado',
    ger: 'ando',
  },
  er: {
    pres: ['o', 'es', 'e', 'emos', 'éis', 'en'],
    pret: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
    pp: 'ido',
    ger: 'iendo',
  },
  ir: {
    pres: ['o', 'es', 'e', 'imos', 'ís', 'en'],
    pret: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
    pp: 'ido',
    ger: 'iendo',
  },
};
const FUT = ['é', 'ás', 'á', 'emos', 'éis', 'án'];
const HABER = ['he', 'has', 'ha', 'hemos', 'habéis', 'han'];
const IR = ['voy', 'vas', 'va', 'vamos', 'vais', 'van'];
const ESTAR = ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'];

function split6(s) {
  const a = s.split(',').map((x) => x.trim());
  if (a.length !== 6) throw new Error('Conjugaison incomplète : ' + s);
  return a;
}

function esVerb(v) {
  const inf = v.inf;
  const reflexive = inf.endsWith('se');
  const base = reflexive ? inf.slice(0, -2) : inf;
  const type = base.slice(-2);
  const root = base.slice(0, -2);
  const e = ES_END[type] || ES_END.ar;
  const pres = v.pres ? split6(v.pres) : e.pres.map((x) => root + x);
  const pret = v.pret ? split6(v.pret) : e.pret.map((x) => root + x);
  const futStem = v.futStem || base;
  const fut = v.fut ? split6(v.fut) : FUT.map((x) => futStem + x);
  const pp = v.pp || root + e.pp;
  const ger = v.ger || root + e.ger;
  const refl = ['me', 'te', 'se', 'nos', 'os', 'se'];
  const r = (arr) => (reflexive ? arr.map((f, i) => `${refl[i]} ${f}`) : arr);
  const tenses = [
    { id: 'pres', name: 'Présent', hint: 'Ce que je fais en général ou maintenant', forms: r(pres) },
    { id: 'pret', name: 'Passé', hint: 'Une action finie : hier, la semaine dernière (« j\'ai parlé »)', forms: r(pret) },
    { id: 'pc', name: 'Passé récent', hint: 'Aujourd\'hui, cette semaine, déjà (« he hablado »)', forms: r(HABER.map((h) => `${h} ${pp}`)) },
    { id: 'proche', name: 'Futur proche', hint: 'Le plus utilisé à l\'oral : « je vais parler »', forms: IR.map((x) => `${x} a ${inf}`) },
    { id: 'fut', name: 'Futur', hint: 'Plus formel : « je parlerai »', forms: r(fut) },
    { id: 'ger', name: 'En train de', hint: 'estar + gérondif : « je suis en train de parler »', forms: ESTAR.map((x, i) => `${reflexive ? refl[i] + ' ' : ''}${x} ${ger}`) },
  ];
  if (reflexive) {
    tenses[3].forms = IR.map((x, i) => `${x} a ${base}${refl[i]}`);
  }
  return {
    inf,
    fr: v.fr,
    irregular: !!v.irregular,
    note: v.note || '',
    top: !!v.top,
    pp,
    ger,
    persons: ES_PERSONS,
    personsFr: ES_PERSONS_FR,
    tenses,
  };
}

export function conjugateEs(raw) {
  const out = [];
  for (const l of raw.regular.split('\n').map((x) => x.trim()).filter(Boolean)) {
    const [inf, fr, flag] = l.split('|').map((x) => x.trim());
    out.push(esVerb({ inf, fr, top: flag === '*' }));
  }
  for (const v of raw.irregular) out.push(esVerb({ ...v, irregular: true }));
  return out.sort((a, b) => (b.top - a.top) || a.inf.localeCompare(b.inf, 'es'));
}

// ——— Anglais ———

const EN_PERSONS = ['I', 'you', 'he / she / it', 'we', 'you', 'they'];
const EN_PERSONS_FR = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];

function third(b) {
  if (b === 'have') return 'has';
  if (b === 'be') return 'is';
  if (/(s|x|z|ch|sh|o)$/.test(b)) return b + 'es';
  if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + 'ies';
  return b + 's';
}
function regPast(b) {
  if (b.endsWith('e')) return b + 'd';
  if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + 'ied';
  return b + 'ed';
}
function ing(b) {
  if (b.endsWith('ie')) return b.slice(0, -2) + 'ying';
  if (b.endsWith('e') && !b.endsWith('ee') && b !== 'be') return b.slice(0, -1) + 'ing';
  return b + 'ing';
}

function enVerb({ base, past, pp, fr, pron, ing: ingForm, top }) {
  const g = ingForm || ing(base);
  const isBe = base === 'be';
  const presForms = isBe
    ? ['am', 'are', 'is', 'are', 'are', 'are']
    : [base, base, third(base), base, base, base];
  const pastForms = isBe ? ['was', 'were', 'was', 'were', 'were', 'were'] : Array(6).fill(past);
  const have = ['have', 'have', 'has', 'have', 'have', 'have'];
  const be = ['am', 'are', 'is', 'are', 'are', 'are'];
  const contr = ["I'm", "you're", "he's", "we're", "you're", "they're"];
  return {
    inf: base,
    fr,
    irregular: past !== regPast(base) || pp !== regPast(base),
    top: !!top,
    past,
    pp,
    pron: pron || '',
    persons: EN_PERSONS,
    personsFr: EN_PERSONS_FR,
    tenses: [
      { id: 'pres', name: 'Présent', hint: 'Habitudes et vérités : « je travaille (tous les jours) ». Attention au -s avec he / she / it.', forms: presForms },
      { id: 'cont', name: 'En ce moment', hint: 'be + -ing : « je suis en train de… ». Très utilisé.', forms: be.map((x) => `${x} ${g}`), alt: contr.map((x) => `${x} ${g}`) },
      { id: 'past', name: 'Passé', hint: 'Une action finie : yesterday, last week (« j\'ai travaillé »)', forms: pastForms },
      { id: 'pp', name: 'Present perfect', hint: 'have + participe : expérience ou résultat (« I have been to Peru »)', forms: have.map((x) => `${x} ${pp}`) },
      { id: 'fut', name: 'Futur', hint: 'will + verbe, pareil pour tout le monde', forms: Array(6).fill(`will ${base}`) },
      { id: 'proche', name: 'Futur proche', hint: 'be going to + verbe : ce qui est prévu', forms: be.map((x) => `${x} going to ${base}`) },
    ],
  };
}

export function conjugateEn(raw) {
  const out = [];
  for (const l of raw.irregular.split('\n').map((x) => x.trim()).filter(Boolean)) {
    const [base, past, pp, fr, pron, ingF, flag] = l.split('|').map((x) => x.trim());
    out.push(enVerb({ base, past, pp, fr, pron, ing: ingF || '', top: flag === '*' }));
  }
  for (const l of raw.regular.split('\n').map((x) => x.trim()).filter(Boolean)) {
    const [base, fr, pron, pastF, ingF, flag] = l.split('|').map((x) => x.trim());
    const past = pastF || regPast(base);
    out.push(enVerb({ base, past, pp: past, fr, pron, ing: ingF || '', top: flag === '*' }));
  }
  return out.sort((a, b) => (b.top - a.top) || a.inf.localeCompare(b.inf, 'en'));
}
