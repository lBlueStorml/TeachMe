import * as store from './store.js';
import { get, save, saveNow, dayStats, streak, today } from './store.js';
import { loadLang, norm, customCard, newCustomId } from './content.js';
import { buildSession, renderItem, bindSession, counts, allCards } from './session.js';
import { level, startOfDay } from './srs.js';
import { esc, rich, icon, pronHtml, targetHtml, shuffle, pick, langName, toast } from './ui.js';
import { pronEs } from './pron-es.js';
import { loadDico, searchDico, esPron } from './dico.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');
let data = null; // contenu de la langue active
let session = null;
let showItem = null;

// ——— Réglages d'affichage ———
export function applySettings() {
  const s = get().settings;
  const html = document.documentElement;
  html.dataset.font = s.font;
  html.dataset.bg = s.bg;
  html.dataset.spacing = s.spacing;
  html.style.setProperty('--fs', [15, 16.5, 18, 20, 22.5][s.size - 1] + 'px');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = getComputedStyle(html).getPropertyValue('--bg').trim() || '#FBF7EF';
}

const L = () => get().lang;
const isStandalone = () => window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;

async function ensureData(lang = L()) {
  if (!data || data.lang !== lang) data = await loadLang(lang);
  return data;
}

// ——— Routeur ———
function parseHash() {
  const h = location.hash.replace(/^#\/?/, '');
  const [pathRaw, qs] = h.split('?');
  const path = pathRaw.split('#')[0];
  const parts = path.split('/').filter(Boolean).map(decodeURIComponent);
  const q = Object.fromEntries(new URLSearchParams(qs || ''));
  return { parts, q };
}

export function go(hash) {
  if (location.hash === hash) route();
  else location.hash = hash;
}

const TABS = [
  { id: '', label: 'Accueil', ic: 'home' },
  { id: 'themes', label: 'Thèmes', ic: 'cards' },
  { id: 'regles', label: 'Règles', ic: 'book' },
  { id: 'dico', label: 'Dico', ic: 'dico' },
  { id: 'survie', label: 'Survie', ic: 'compass' },
  { id: 'moi', label: 'Progrès', ic: 'chart' },
];

function renderNav(active, hidden) {
  nav.hidden = !!hidden;
  document.body.classList.toggle('no-nav', !!hidden);
  if (hidden) return;
  nav.innerHTML = TABS.map((t) => `<a href="#/${t.id}" class="tab ${active === t.id ? 'on' : ''}" ${active === t.id ? 'aria-current="page"' : ''}>${icon(t.ic, 24)}<span>${t.label}</span></a>`).join('');
}

async function route() {
  const { parts, q } = parseHash();
  const [p0, p1] = parts;
  await ensureData();
  window.scrollTo(0, 0);
  const S = get();
  if (!S.onboarded && p0 !== 'aide') return screenWelcome();
  switch (p0) {
    case undefined:
    case '':
      renderNav('');
      return screenHome();
    case 'seance':
      renderNav('', true);
      return screenSession(q);
    case 'themes':
      renderNav('themes');
      return p1 ? screenTheme(p1) : screenThemes();
    case 'regles':
      renderNav('regles');
      return screenRules();
    case 'lecon':
      renderNav('regles');
      return screenLesson(p1);
    case 'quiz':
      renderNav('regles', true);
      return screenGrammarQuiz(p1);
    case 'verbes':
      renderNav('regles');
      return p1 ? screenVerb(p1) : screenVerbs(q);
    case 'conjug':
      renderNav('regles', true);
      return screenVerbQuiz(p1);
    case 'fauxamis':
      renderNav('regles', true);
      return screenFalseFriends();
    case 'dico':
      renderNav('dico');
      return screenDico(q);
    case 'survie':
      renderNav('survie');
      return screenSurvival(p1, q);
    case 'montrer':
      renderNav('survie', true);
      return screenShow();
    case 'moi':
      renderNav('moi');
      return screenProfile();
    case 'reglages':
      renderNav('moi');
      return screenSettings();
    case 'mescartes':
      renderNav('moi');
      return screenCustom(q);
    case 'aide':
      renderNav(S.onboarded ? 'moi' : '', !S.onboarded);
      return screenHelp(p1);
    default:
      renderNav('');
      return screenHome();
  }
}

function setScreen(html, cls = '') {
  app.className = 'screen ' + cls;
  // espaces insécables du français : pas de « ? » seul en début de ligne
  app.innerHTML = html.replace(/>([^<]+)</g, (m, t) => '>' + t.replace(/ ([?!:;»])/g, '\u00A0$1').replace(/« /g, '«\u00A0') + '<');
  app.onclick = null;
  app.oninput = null;
  app.onchange = null;
  const h = app.querySelector('h1');
  document.title = h ? `${h.textContent} · TeachMe` : 'TeachMe';
}

function langSwitch() {
  const l = L();
  return `<div class="seg" role="group" aria-label="Langue">
    <button data-lang="en" class="${l === 'en' ? 'on en' : 'en'}" aria-pressed="${l === 'en'}">English</button>
    <button data-lang="es" class="${l === 'es' ? 'on es' : 'es'}" aria-pressed="${l === 'es'}">Español</button>
  </div>`;
}

async function bindLang(ev) {
  const b = ev.target.closest('button[data-lang]');
  if (!b) return false;
  const S = get();
  if (S.lang !== b.dataset.lang) {
    S.lang = b.dataset.lang;
    save();
    document.documentElement.dataset.lang = S.lang;
    await ensureData();
    route();
  }
  return true;
}

function backBtn(href, label = 'Retour') {
  return `<a class="icon-btn" href="${href}" aria-label="${label}">${icon('back', 20)}</a>`;
}

function themeProgress(th) {
  const st = get().srs[L()];
  let seen = 0;
  let known = 0;
  for (const c of th.cards) {
    const lv = level(st[c.id]);
    if (lv > 0) seen++;
    if (lv >= 2) known++;
  }
  return { seen, known, total: th.cards.length, pct: th.cards.length ? Math.round((seen / th.cards.length) * 100) : 0 };
}

// ——— Bienvenue ———
function screenWelcome() {
  renderNav('', true);
  setScreen(`
  <div class="stack pad-top">
    <h1 class="h-xl">Bienvenue dans TeachMe</h1>
    <p class="lead">Une appli faite pour toi : tout passe par l'écrit, rien par l'oreille.</p>
    <ul class="ticks">
      <li>${icon('check', 20)}<span><b>10 minutes par jour.</b> Les cartes reviennent juste avant que tu les oublies.</span></li>
      <li>${icon('check', 20)}<span><b>La prononciation est écrite à la française</b>, avec la syllabe forte en gras.</span></li>
      <li>${icon('check', 20)}<span><b>Des règles courtes</b>, avec des astuces pour retenir.</span></li>
      <li>${icon('check', 20)}<span><b>Un dictionnaire de près de 3 000 mots</b>, en espagnol et en anglais.</span></li>
      <li>${icon('check', 20)}<span><b>Tout marche sans réseau.</b> Tes progrès restent sur ton téléphone.</span></li>
    </ul>
    <h2>Par quelle langue tu commences ?</h2>
    ${langSwitch()}
    <p class="small">Tu pourras passer de l'une à l'autre à tout moment.</p>
    <button class="btn primary" data-act="start">C'est parti</button>
  </div>`);
  app.onclick = async (ev) => {
    if (await bindLang(ev)) return screenWelcome();
    if (ev.target.closest('[data-act="start"]')) {
      get().onboarded = true;
      saveNow();
      store.persist();
      go('#/');
    }
  };
}

// ——— Accueil ———
function screenHome() {
  const S = get();
  const lang = L();
  const { due, newLeft } = counts(data, lang);
  const total = due + newLeft;
  const sk = streak();
  const ds = dayStats();
  const doneToday = ds[lang] || 0;
  const hour = new Date().getHours();
  const hello = hour < 5 ? 'Bonsoir' : hour < 18 ? 'Salut' : 'Bonsoir';
  const nextLesson = data.grammar.find((g) => !S.grammarDone[lang][g.id]);
  const started = data.themes.filter((t) => themeProgress(t).seen > 0);
  const themesShown = (started.length ? started : data.themes).slice(0, 6);
  const hasProgress = Object.keys(S.srs.es).length + Object.keys(S.srs.en).length > 20;
  const backupOld = hasProgress && (!S.lastBackup || Date.now() - S.lastBackup > 14 * 86400000);
  setScreen(`
  <div class="stack">
    <div class="head-row">
      <div>
        <h1>${hello}</h1>
        <p class="muted">${sk > 0 ? `${sk} jour${sk > 1 ? 's' : ''} d'affilée. Continue comme ça.` : 'Une petite séance aujourd\'hui ?'}</p>
      </div>
      <a class="icon-btn" href="#/reglages" aria-label="Confort de lecture">${icon('sliders', 22)}</a>
    </div>
    ${!isStandalone() ? `<a class="banner" href="#/aide/installer">${icon('phone', 22)}<span><b>Installe l'appli sur ton iPhone</b> pour qu'elle marche sans réseau. Voir comment.</span></a>` : ''}
    ${langSwitch()}
    <div class="card">
      <span class="kicker c-lang">Séance du jour</span>
      ${total > 0 ? `<span class="h-card">${total} carte${total > 1 ? 's' : ''}, environ ${Math.max(2, Math.round(due * 0.25 + newLeft * 0.6))} min</span>` : `<span class="h-card">${doneToday ? 'Tout est fait pour aujourd\'hui' : 'Rien à réviser'}</span>`}
      <div class="chips">
        <span class="chip">${due} à revoir</span>
        <span class="chip">${newLeft} nouvelle${newLeft > 1 ? 's' : ''}</span>
        ${doneToday ? `<span class="chip">${doneToday} réponse${doneToday > 1 ? 's' : ''} aujourd'hui</span>` : ''}
      </div>
      ${total > 0 ? '<a class="btn primary" href="#/seance">Commencer</a>' : '<a class="btn ghost" href="#/seance?plus=5">Apprendre 5 cartes de plus</a>'}
    </div>
    ${backupOld ? `<a class="banner warn" href="#/reglages#sauvegarde">${icon('download', 22)}<span><b>Pense à sauvegarder tes progrès</b> dans un fichier, au cas où tu perds ton téléphone.</span></a>` : ''}
    ${nextLesson ? `
    <a class="card row link" href="#/lecon/${nextLesson.id}">
      <span class="ico-box">${icon('book', 24)}</span>
      <span class="grow"><span class="kicker">Règle à découvrir</span><span class="h-sm">${esc(nextLesson.title)}</span></span>
      ${icon('next', 20)}
    </a>` : ''}
    <div class="head-row"><h2>${started.length ? 'Mes thèmes en cours' : 'Les thèmes'}</h2><a href="#/themes">Tout voir</a></div>
    <div class="grid2">
      ${themesShown.map((t) => {
        const p = themeProgress(t);
        return `<a class="tcard" href="#/themes/${t.id}">${icon(t.icon || 'cards', 22)}<span class="tname">${esc(t.name)}</span><span class="small">${p.total} cartes</span><span class="pbar"><span style="width:${p.pct}%"></span></span></a>`;
      }).join('')}
    </div>
    <a class="card row link" href="#/dico">
      <span class="ico-box">${icon('dico', 24)}</span>
      <span class="grow"><span class="h-sm">Dictionnaire</span><span class="small">Près de 3 000 mots, en français, espagnol et anglais</span></span>
      ${icon('next', 20)}
    </a>
    <a class="card row link" href="#/survie">
      <span class="ico-box">${icon('compass', 24)}</span>
      <span class="grow"><span class="h-sm">Guide de survie</span><span class="small">Les phrases à montrer, même sans réseau</span></span>
      ${icon('next', 20)}
    </a>
  </div>`);
  app.onclick = (ev) => bindLang(ev);
}

// ——— Dictionnaire ———
let dico = null;

function dicoAdded(lang, t) {
  return get().custom[lang].some((c) => norm(c.t) === norm(t));
}

function dicoLine(w, lang) {
  const t = lang === 'es' ? w.es : w.en;
  const pron = lang === 'es' ? esPron(w) : w.enPron;
  const added = dicoAdded(lang, t);
  const showPron = get().settings.pron;
  return `<div class="dline ${lang}">
    <span class="dtag ${lang}">${lang === 'es' ? 'ES' : 'EN'}</span>
    <div class="grow"><span class="t" lang="${lang}">${targetHtml(t, lang)}</span>${showPron && pron ? `<span class="p">${pronHtml(pron)}</span>` : ''}</div>
    <button class="icon-btn soft" data-dshow="${w.id}" data-l="${lang}" aria-label="Montrer en grand">${icon('expand', 20)}</button>
    <button class="icon-btn soft ${added ? 'on' : ''}" data-dadd="${w.id}" data-l="${lang}" aria-pressed="${added}" aria-label="${added ? 'Déjà dans mes révisions' : `Ajouter à mes révisions d'${lang === 'es' ? 'espagnol' : 'anglais'}`}">${icon(added ? 'check' : 'plus', 20)}</button>
  </div>`;
}

function dicoCard(w) {
  const first = L();
  const second = first === 'es' ? 'en' : 'es';
  const cat = dico.cats.find((c) => c.id === w.cat);
  return `<div class="dword" id="dw${w.id}">
    <div class="dfr"><span>${esc(w.fr)}</span>${cat ? `<span class="small">${esc(cat.name)}</span>` : ''}</div>
    ${dicoLine(w, first)}
    ${dicoLine(w, second)}
  </div>`;
}

async function screenDico(q) {
  if (!dico) {
    setScreen('<div class="stack"><h1>Dictionnaire</h1><p class="muted">Ouverture du dictionnaire…</p></div>');
    dico = await loadDico();
  }
  const qs = q.q || '';
  const cat = q.cat ? dico.cats.find((c) => c.id === q.cat) : null;
  const results = qs ? searchDico(dico, qs) : cat ? dico.words.filter((w) => w.cat === cat.id) : [];
  setScreen(`
  <div class="stack">
    ${cat && !qs ? `<div class="head-row left"><a class="icon-btn" href="#/dico" aria-label="Retour">${icon('back', 20)}</a><span class="muted">Dictionnaire</span></div><h1>${esc(cat.name)}</h1>` : `<h1>Dictionnaire</h1>
    <p class="muted">Écris un mot en français, en espagnol ou en anglais. Le bouton ${icon('plus', 16)} l'ajoute à tes révisions.</p>`}
    <div class="search">${icon('search', 20)}<label for="dq" class="sr">Chercher un mot</label><input id="dq" type="search" placeholder="cendrier, agua, ticket…" value="${esc(qs)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></div>
    ${qs ? `<p class="small">${results.length ? `${results.length === 60 ? 'Les 60 premiers' : results.length} résultat${results.length > 1 ? 's' : ''} pour « ${esc(qs)} »` : ''}</p>` : ''}
    ${qs || cat ? `<div class="list" id="dlist">${results.map(dicoCard).join('') || `<div class="card"><p>Ce mot n'est pas dans le dictionnaire.</p><p class="small">Essaie sans le pluriel, ou un mot proche. Tu peux aussi le créer toi-même.</p><a class="btn ghost" href="#/mescartes?fr=${encodeURIComponent(qs)}">Créer ma carte</a></div>`}</div>` : `
    <h2>Par thème</h2>
    <div class="dcats">${dico.cats.map((c) => `<a class="dcat" href="#/dico?cat=${c.id}"><span>${esc(c.name)}</span><span class="small">${c.n}</span></a>`).join('')}</div>
    <p class="small center">${dico.words.length} mots et expressions, disponibles sans réseau.</p>`}
  </div>`);
  const inp = app.querySelector('#dq');
  let t;
  inp.oninput = () => {
    clearTimeout(t);
    t = setTimeout(() => {
      const pos = inp.selectionStart;
      const v = inp.value;
      history.replaceState(null, '', v ? `#/dico?q=${encodeURIComponent(v)}` : (cat ? `#/dico?cat=${cat.id}` : '#/dico'));
      screenDico(v ? { q: v } : (cat ? { cat: cat.id } : {}));
      const n = app.querySelector('#dq');
      n.focus();
      n.setSelectionRange(pos, pos);
    }, 180);
  };
  inp.onkeydown = (ev) => { if (ev.key === 'Enter') inp.blur(); };
  app.onclick = (ev) => {
    const sh = ev.target.closest('[data-dshow]');
    if (sh) {
      const w = dico.words[+sh.dataset.dshow];
      const l = sh.dataset.l;
      showItem = { t: l === 'es' ? w.es : w.en, fr: w.fr, pron: l === 'es' ? esPron(w) : w.enPron, id: 'tmp', theme: 'tmp', lang: l };
      return go('#/montrer');
    }
    const ad = ev.target.closest('[data-dadd]');
    if (ad) {
      const w = dico.words[+ad.dataset.dadd];
      const l = ad.dataset.l;
      const tt = l === 'es' ? w.es : w.en;
      const S = get();
      if (dicoAdded(l, tt)) {
        toast('Déjà dans tes révisions');
        return;
      }
      S.custom[l].push({ id: newCustomId(l), fr: w.fr, t: tt, note: '', pron: l === 'en' ? w.enPron : '', added: Date.now(), from: 'dico' });
      save();
      session = null;
      toast(`Ajouté à tes révisions d'${l === 'es' ? 'espagnol' : 'anglais'}`);
      const card = app.querySelector('#dw' + w.id);
      if (card) card.outerHTML = dicoCard(w);
    }
  };
}

// ——— Séance ———
function screenSession(q) {
  const lang = L();
  if (!session || session.lang !== lang || q.fresh || session.key !== location.hash) {
    session = buildSession(data, lang, { themeId: q.theme, extraNew: q.plus ? Number(q.plus) : 0 });
    session.key = location.hash;
  }
  const s = session;
  s.onMore = () => {
    session = buildSession(data, lang, { themeId: s.themeId, extraNew: 5, reviewOnly: false });
    session.key = location.hash;
    session.onMore = s.onMore;
    draw();
  };
  const quit = () => {
    session = null;
    history.length > 1 ? go(s.themeId ? `#/themes/${s.themeId}` : '#/') : go('#/');
  };
  const draw = () => {
    setScreen(renderItem(session), 'session');
    bindSession(app, session, draw, quit);
  };
  draw();
}

// ——— Thèmes ———
function screenThemes() {
  const on = get().themesOn[L()] || {};
  const levels = [
    { n: 1, name: 'Pour démarrer' },
    { n: 2, name: 'Pour se débrouiller' },
    { n: 3, name: 'Pour discuter' },
  ];
  setScreen(`
  <div class="stack">
    <h1>Thèmes</h1>
    ${langSwitch()}
    <p class="muted">Les séances du jour piochent dans les thèmes cochés, dans l'ordre. Tu peux aussi apprendre un thème précis.</p>
    ${levels.map((lv) => {
      const ths = data.themes.filter((t) => (t.level || 1) === lv.n);
      if (!ths.length) return '';
      return `<h2>${lv.name}</h2>
      <div class="list">
      ${ths.map((t) => {
        const p = themeProgress(t);
        return `<a class="lrow" href="#/themes/${t.id}">
          <span class="ico-box">${icon(t.icon || 'cards', 22)}</span>
          <span class="grow"><span class="h-sm">${esc(t.name)}</span><span class="small">${p.seen} / ${p.total} vues${on[t.id] === false ? ' · hors séances' : ''}</span><span class="pbar"><span style="width:${p.pct}%"></span></span></span>
          ${icon('next', 20)}
        </a>`;
      }).join('')}
      </div>`;
    }).join('')}
    <a class="card row link" href="#/mescartes">
      <span class="ico-box">${icon('plus', 24)}</span>
      <span class="grow"><span class="h-sm">Mes cartes</span><span class="small">Ajoute les mots appris sur place</span></span>
      ${icon('next', 20)}
    </a>
  </div>`);
  app.onclick = (ev) => bindLang(ev);
}

function screenTheme(id) {
  const th = data.themes.find((t) => t.id === id);
  if (!th) return go('#/themes');
  const S = get();
  const lang = L();
  const st = S.srs[lang];
  const on = S.themesOn[lang] || {};
  const p = themeProgress(th);
  const lvName = ['Nouvelle', 'En cours', 'Connue', 'Maîtrisée'];
  setScreen(`
  <div class="stack">
    <div class="head-row left">${backBtn('#/themes')}<span class="muted">${p.seen} / ${p.total} cartes vues · ${p.known} connues</span></div>
    <h1>${esc(th.name)}</h1>
    ${th.desc ? `<p class="muted">${rich(th.desc)}</p>` : ''}
    <a class="btn primary" href="#/seance?theme=${th.id}">${p.seen < p.total ? 'Apprendre ce thème' : 'Réviser ce thème'}</a>
    <label class="switch-row"><span>Inclure dans les séances du jour</span><input type="checkbox" id="incl" ${on[th.id] === false ? '' : 'checked'}></label>
    <div class="seg small-seg" role="group" aria-label="Affichage">
      <button data-hide="0" class="on" aria-pressed="true">Tout voir</button>
      <button data-hide="1" aria-pressed="false">Cacher la traduction</button>
    </div>
    <div class="list cards-list" id="clist">
      ${th.cards.map((c) => {
        const lv = level(st[c.id]);
        return `<button class="crow" data-card="${esc(c.id)}">
          <span class="lv lv${lv}" title="${lvName[lv]}" aria-label="${lvName[lv]}"></span>
          <span class="grow"><span class="fr">${esc(c.fr)}</span><span class="t" lang="${lang}">${targetHtml(c.t, lang)}</span>${S.settings.pron && c.pron ? `<span class="p">${pronHtml(c.pron)}</span>` : ''}${c.note ? `<span class="n">${rich(c.note)}</span>` : ''}</span>
        </button>`;
      }).join('')}
    </div>
    <p class="small legend"><span class="lv lv0"></span> nouvelle <span class="lv lv1"></span> en cours <span class="lv lv2"></span> connue <span class="lv lv3"></span> maîtrisée</p>
  </div>`);
  app.onclick = (ev) => {
    const h = ev.target.closest('[data-hide]');
    if (h) {
      app.querySelectorAll('[data-hide]').forEach((b) => {
        b.classList.toggle('on', b === h);
        b.setAttribute('aria-pressed', b === h);
      });
      document.getElementById('clist').classList.toggle('hide-t', h.dataset.hide === '1');
      return;
    }
    const c = ev.target.closest('[data-card]');
    if (c && document.getElementById('clist').classList.contains('hide-t')) c.classList.toggle('open');
  };
  app.querySelector('#incl').onchange = (e) => {
    if (!S.themesOn[lang]) S.themesOn[lang] = {};
    S.themesOn[lang][th.id] = e.target.checked;
    save();
  };
}

// ——— Règles ———
function screenRules() {
  const S = get();
  const lang = L();
  const done = S.grammarDone[lang];
  const levels = [...new Set(data.grammar.map((g) => g.level || 1))];
  const lvNames = { 1: 'Les bases', 2: 'Pour se débrouiller', 3: 'Pour aller plus loin' };
  setScreen(`
  <div class="stack">
    <h1>Règles</h1>
    ${langSwitch()}
    <div class="grid2">
      <a class="tcard" href="#/verbes">${icon('swap', 22)}<span class="tname">Conjugaison</span><span class="small">${data.verbs.length} verbes</span></a>
      <a class="tcard" href="#/fauxamis">${icon('warning', 22)}<span class="tname">Faux amis</span><span class="small">${data.falseFriends.length} pièges</span></a>
    </div>
    <a class="card row link" href="#/aide/prononciation">
      <span class="ico-box">${icon('book', 24)}</span>
      <span class="grow"><span class="h-sm">Lire la prononciation</span><span class="small">Comment lire les « ça se lit »</span></span>
      ${icon('next', 20)}
    </a>
    ${levels.map((lv) => `
      <h2>${lvNames[lv] || 'Niveau ' + lv}</h2>
      <div class="list">
      ${data.grammar.filter((g) => (g.level || 1) === lv).map((g) => {
        const d = done[g.id];
        return `<a class="lrow" href="#/lecon/${g.id}">
          <span class="num ${d ? 'done' : ''}">${d ? icon('check', 18) : data.grammar.indexOf(g) + 1}</span>
          <span class="grow"><span class="h-sm">${esc(g.title)}</span>${g.sub ? `<span class="small">${esc(g.sub)}</span>` : ''}</span>
          ${icon('next', 20)}
        </a>`;
      }).join('')}
      </div>`).join('')}
  </div>`);
  app.onclick = (ev) => bindLang(ev);
}

// Mini-langage des leçons
function renderBody(body, lang) {
  const out = [];
  const ls = body.split('\n');
  let i = 0;
  const showPron = get().settings.pron;
  while (i < ls.length) {
    const line = ls[i].trim();
    if (!line) { i++; continue; }
    if (line.startsWith('## ')) { out.push(`<h3>${rich(line.slice(3))}</h3>`); i++; continue; }
    if (line.startsWith('# ')) { out.push(`<h2>${rich(line.slice(2))}</h2>`); i++; continue; }
    if (line.startsWith('! ')) { out.push(`<div class="tip">${icon('bulb', 22)}<span>${rich(line.slice(2))}</span></div>`); i++; continue; }
    if (line.startsWith('? ')) { out.push(`<div class="tip warn">${icon('warning', 22)}<span>${rich(line.slice(2))}</span></div>`); i++; continue; }
    if (line.startsWith('> ')) {
      const ex = [];
      while (i < ls.length && ls[i].trim().startsWith('> ')) {
        const [t, fr, pr] = ls[i].trim().slice(2).split(' = ').map((x) => x.trim());
        const plain = t.replace(/\*\*|==|__/g, '');
        const pron = pr || (lang === 'es' ? pronEs(plain) : '');
        ex.push(`<div class="ex"><span class="t" lang="${lang}">${rich(t)}</span>${fr ? `<span class="fr">${rich(fr)}</span>` : ''}${showPron && pron ? `<span class="p">${pronHtml(pron)}</span>` : ''}</div>`);
        i++;
      }
      out.push(`<div class="exs">${ex.join('')}</div>`);
      continue;
    }
    if (line.startsWith('- ')) {
      const li = [];
      while (i < ls.length && ls[i].trim().startsWith('- ')) { li.push(`<li>${rich(ls[i].trim().slice(2))}</li>`); i++; }
      out.push(`<ul class="bul">${li.join('')}</ul>`);
      continue;
    }
    if (line.startsWith('|')) {
      const rows = [];
      while (i < ls.length && ls[i].trim().startsWith('|')) {
        rows.push(ls[i].trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim()));
        i++;
      }
      const [head, ...rest] = rows;
      out.push(`<div class="tbl-wrap"><table><thead><tr>${head.map((x) => `<th>${rich(x)}</th>`).join('')}</tr></thead><tbody>${rest.map((r) => `<tr>${r.map((x) => `<td>${rich(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    out.push(`<p>${rich(line)}</p>`);
    i++;
  }
  return out.join('');
}

function screenLesson(id) {
  const g = data.grammar.find((x) => x.id === id);
  if (!g) return go('#/regles');
  const idx = data.grammar.indexOf(g);
  const nextG = data.grammar[idx + 1];
  const done = get().grammarDone[L()][g.id];
  setScreen(`
  <div class="stack lesson">
    <div class="head-row left">${backBtn('#/regles')}<span class="muted">Règle ${idx + 1} sur ${data.grammar.length}${g.mins ? ` · ${g.mins} min` : ''}</span></div>
    <h1>${rich(g.title)}</h1>
    ${g.sub ? `<p class="lead">${rich(g.sub)}</p>` : ''}
    ${renderBody(g.body, L())}
    ${g.exercises.length ? `<a class="btn primary" href="#/quiz/${g.id}">M'entraîner, ${Math.min(g.exercises.length, 8)} questions</a>` : ''}
    ${done ? `<p class="small center">Déjà fait : ${done} % de bonnes réponses.</p>` : ''}
    ${nextG ? `<a class="btn ghost" href="#/lecon/${nextG.id}">Règle suivante : ${esc(nextG.title)}</a>` : ''}
  </div>`);
}

function quizFrame({ title, back, pos, total, body }) {
  const pct = Math.round((pos / total) * 100);
  return `
  <div class="sess-top">
    <a class="icon-btn" href="${back}" aria-label="Quitter">${icon('close', 20)}</a>
    <div class="bar"><div style="width:${pct}%"></div></div>
    <span class="count">${Math.min(pos + 1, total)} / ${total}</span>
  </div>
  <span class="kicker">${esc(title)}</span>
  ${body}`;
}

function runQuiz({ items, title, back, render, onEnd }) {
  let pos = 0;
  let good = 0;
  const draw = () => {
    if (pos >= items.length) {
      const pct = Math.round((good / items.length) * 100);
      onEnd && onEnd(pct);
      setScreen(`
      <div class="end">
        <div class="big-ico">${icon('check', 44)}</div>
        <h1>${pct >= 80 ? 'Bravo !' : pct >= 50 ? 'Pas mal du tout' : 'Ça viendra'}</h1>
        <p class="lead">${good} bonnes réponses sur ${items.length}.</p>
        <button class="btn primary" data-act="again">Recommencer</button>
        <a class="btn ghost" href="${back}">Terminer</a>
      </div>`, 'session');
      app.onclick = (ev) => {
        if (ev.target.closest('[data-act="again"]')) {
          pos = 0;
          good = 0;
          items = shuffle(items);
          draw();
        }
      };
      return;
    }
    const it = items[pos];
    const r = render(it);
    setScreen(quizFrame({ title, back, pos, total: items.length, body: `
      ${r.question}
      <div class="choices" role="group" aria-label="Réponses">
        ${r.options.map((o, i) => `<button class="choice" data-i="${i}" ${r.optLang ? `lang="${r.optLang}"` : ''}>${esc(o)}</button>`).join('')}
      </div>
      <div id="after"></div>` }), 'session');
    let answered = false;
    app.onclick = (ev) => {
      const b = ev.target.closest('.choice');
      if (b && !answered) {
        answered = true;
        const chosen = r.options[Number(b.dataset.i)];
        const ok = chosen === r.correct;
        if (ok) good++;
        app.querySelectorAll('.choice').forEach((x, i) => {
          x.disabled = true;
          if (r.options[i] === r.correct) x.classList.add('right');
        });
        if (!ok) b.classList.add('wrong');
        app.querySelector('#after').innerHTML = `${r.after ? `<div class="card soft">${r.after}</div>` : ''}<button class="btn primary" data-act="next">Continuer</button>`;
        app.querySelector('[data-act="next"]').focus();
        return;
      }
      if (ev.target.closest('[data-act="next"]')) {
        pos++;
        draw();
      }
    };
  };
  draw();
}

function screenGrammarQuiz(id) {
  const g = data.grammar.find((x) => x.id === id);
  if (!g) return go('#/regles');
  const lang = L();
  const items = pick(g.exercises, 8);
  runQuiz({
    items,
    title: g.title,
    back: `#/lecon/${g.id}`,
    render: (it) => {
      const options = shuffle([it.good, ...it.bad]);
      const qHtml = esc(it.q).replace(/___/g, '<span class="blank">?</span>');
      const full = esc(it.q).replace(/___/g, `<b class="c-lang">${esc(it.good)}</b>`);
      return {
        question: `<div class="card center"><span class="small">Complète la phrase</span><p class="target lg" lang="${lang}">${qHtml}</p>${it.fr ? `<span class="muted">${esc(it.fr)}</span>` : ''}</div>`,
        options,
        optLang: lang,
        correct: it.good,
        after: `<p class="target md" lang="${lang}">${full}</p>${it.why ? `<div class="tip">${icon('bulb', 22)}<span>${rich(it.why)}</span></div>` : ''}`,
      };
    },
    onEnd: (pct) => {
      const S = get();
      S.grammarDone[lang][g.id] = Math.max(pct, S.grammarDone[lang][g.id] || 0) || 1;
      const ds = dayStats();
      ds.reviews += 0;
      save();
    },
  });
}

// ——— Verbes ———
function screenVerbs(q) {
  const lang = L();
  const filter = norm(q.q || '');
  const list = data.verbs.filter((v) => !filter || norm(v.inf).includes(filter) || norm(v.fr).includes(filter));
  setScreen(`
  <div class="stack">
    <div class="head-row left">${backBtn('#/regles')}<h1>Conjugaison</h1></div>
    <p class="muted">${lang === 'es' ? 'Les verbes les plus utiles en voyage. Les irréguliers sont signalés.' : 'En anglais, la conjugaison est simple. Le plus dur : les verbes irréguliers au passé.'}</p>
    <a class="btn primary" href="#/conjug">M'entraîner sur les verbes essentiels</a>
    <div class="search">${icon('search', 20)}<label for="vq" class="sr">Chercher un verbe</label><input id="vq" type="search" placeholder="Chercher un verbe (français ou ${lang === 'es' ? 'espagnol' : 'anglais'})" value="${esc(q.q || '')}" autocomplete="off" autocorrect="off" autocapitalize="off"></div>
    <div class="list">
      ${list.map((v) => `<a class="lrow" href="#/verbes/${encodeURIComponent(v.inf)}">
        <span class="grow"><span class="h-sm" lang="${lang}">${esc(v.inf)}${v.top ? ' <span class="tag">essentiel</span>' : ''}${v.irregular ? ' <span class="tag warn">irrégulier</span>' : ''}</span><span class="small">${esc(v.fr)}${lang === 'en' && v.irregular ? ` · ${esc(v.past)} · ${esc(v.pp)}` : ''}</span></span>
        ${icon('next', 20)}
      </a>`).join('') || '<p class="muted">Aucun verbe trouvé.</p>'}
    </div>
  </div>`);
  const inp = app.querySelector('#vq');
  inp.oninput = () => {
    const pos = inp.selectionStart;
    history.replaceState(null, '', `#/verbes?q=${encodeURIComponent(inp.value)}`);
    screenVerbs({ q: inp.value });
    const n = app.querySelector('#vq');
    n.focus();
    n.setSelectionRange(pos, pos);
  };
}

function screenVerb(inf) {
  const v = data.verbs.find((x) => x.inf === inf);
  if (!v) return go('#/verbes');
  const lang = L();
  const showPron = get().settings.pron;
  setScreen(`
  <div class="stack">
    <div class="head-row left">${backBtn('#/verbes')}<span class="muted">${v.irregular ? 'Verbe irrégulier' : 'Verbe régulier'}</span></div>
    <h1 lang="${lang}">${esc(v.inf)}</h1>
    <p class="lead">${esc(v.fr)}</p>
    ${showPron ? `<div class="pron"><span class="lbl">Ça se lit</span><span class="p">${pronHtml(lang === 'es' ? pronEs(v.inf) : v.pron)}</span></div>` : ''}
    ${lang === 'en' ? `<div class="three"><div><span class="small">Base</span><b lang="en">${esc(v.inf)}</b></div><div><span class="small">Passé</span><b lang="en">${esc(v.past)}</b></div><div><span class="small">Participe</span><b lang="en">${esc(v.pp)}</b></div></div>` : ''}
    ${v.note ? `<div class="tip">${icon('bulb', 22)}<span>${rich(v.note)}</span></div>` : ''}
    <a class="btn ghost" href="#/conjug/${encodeURIComponent(v.inf)}">M'entraîner sur ce verbe</a>
    ${v.tenses.map((t) => `
      <div class="card tense">
        <h2>${esc(t.name)}</h2>
        <p class="small">${rich(t.hint)}</p>
        <table class="conj">
          ${t.forms.map((f, i) => {
            if (lang === 'es' && i === 4) return `<tr class="dim"><td>${esc(v.persons[i])}</td><td lang="es">${esc(f)}</td></tr>`;
            const show = lang === 'en' && t.id === 'cont' && t.alt ? `${esc(f)}<span class="small"> (${esc(t.alt[i])})</span>` : esc(f);
            const hl = lang === 'en' && t.id === 'pres' && i === 2 ? ' class="hl"' : '';
            return `<tr${hl}><td>${esc(v.persons[i])}</td><td lang="${lang}">${show}${lang === 'es' && showPron ? `<span class="p">${pronHtml(pronEs(f))}</span>` : ''}</td></tr>`;
          }).join('')}
        </table>
      </div>`).join('')}
    ${lang === 'es' ? '<p class="small">En grisé : « vosotros », utilisé seulement en Espagne. En Amérique latine, on dit « ustedes » pour « vous » à plusieurs.</p>' : ''}
  </div>`);
}

function screenVerbQuiz(inf) {
  const lang = L();
  let verbs = inf ? data.verbs.filter((v) => v.inf === inf) : data.verbs.filter((v) => v.top);
  if (!verbs.length) verbs = data.verbs.slice(0, 15);
  const tenseIds = lang === 'es' ? ['pres', 'pres', 'pret', 'proche', 'pc'] : ['pres', 'past', 'past', 'pp', 'cont'];
  const persons = lang === 'es' ? [0, 1, 2, 3, 5] : [0, 1, 2, 3, 5];
  const items = [];
  for (let k = 0; k < 10; k++) {
    const v = verbs[Math.floor(Math.random() * verbs.length)];
    const tid = tenseIds[Math.floor(Math.random() * tenseIds.length)];
    const t = v.tenses.find((x) => x.id === tid) || v.tenses[0];
    const pi = persons[Math.floor(Math.random() * persons.length)];
    items.push({ v, t, pi });
  }
  runQuiz({
    items,
    title: 'Conjugaison',
    back: inf ? `#/verbes/${encodeURIComponent(inf)}` : '#/verbes',
    render: ({ v, t, pi }) => {
      const correct = t.forms[pi];
      const pool = new Set();
      t.forms.forEach((f, i) => { if (f !== correct && i !== 4) pool.add(f); });
      v.tenses.forEach((tt) => { if (tt.forms[pi] !== correct) pool.add(tt.forms[pi]); });
      const options = shuffle([correct, ...pick([...pool], 3)]);
      return {
        question: `<div class="card center"><span class="small">${esc(t.name)} · ${esc(v.fr)}</span><p class="target lg" lang="${lang}">${esc(v.persons[pi])} … <span class="muted">(${esc(v.inf)})</span></p><span class="muted">${esc(v.personsFr[pi])}</span></div>`,
        options,
        optLang: lang,
        correct,
        after: `<p class="target md" lang="${lang}">${esc(v.persons[pi])} <b class="c-lang">${esc(correct)}</b></p><p class="small">${rich(t.hint)}</p>`,
      };
    },
  });
}

function screenFalseFriends() {
  const lang = L();
  const all = data.falseFriends;
  const items = pick(all, Math.min(10, all.length));
  runQuiz({
    items,
    title: 'Faux amis',
    back: '#/regles',
    render: (ff) => {
      const others = pick(all.filter((x) => x !== ff).map((x) => x.real), 2);
      const options = shuffle([ff.real, ff.looks, ...others].filter((x, i, a) => a.indexOf(x) === i));
      return {
        question: `<div class="card center"><span class="small">Ce mot veut dire…</span><p class="target xl" lang="${lang}">${esc(ff.word)}</p></div>`,
        options,
        correct: ff.real,
        after: `<p><b lang="${lang}">${esc(ff.word)}</b> = ${esc(ff.real)}. Et pas « ${esc(ff.looks)} ».</p>${ff.ex ? `<div class="ex"><span class="t" lang="${lang}">${esc(ff.ex)}</span><span class="fr">${esc(ff.exFr)}</span></div>` : ''}`,
      };
    },
  });
}

// ——— Survie ———
function searchAll(qs) {
  const lang = L();
  const words = norm(qs).split(' ').filter((w) => w.length > 1);
  if (!words.length) return [];
  const pool = [...data.survival.flatMap((c) => c.items), ...allCards(data, lang)];
  const seen = new Set();
  const res = [];
  for (const c of pool) {
    if (seen.has(c.id)) continue;
    const hay = norm(c.fr + ' ' + c.t);
    const score = words.filter((w) => hay.includes(w)).length;
    if (score) {
      seen.add(c.id);
      res.push({ c, score });
    }
  }
  return res.sort((a, b) => b.score - a.score || a.c.t.length - b.c.t.length).slice(0, 40).map((x) => x.c);
}

function phraseRow(c, lang) {
  const fav = get().favs[lang][c.id];
  const canFav = c.theme.startsWith('sv-');
  return `<div class="prow">
    <div class="grow"><span class="fr">${esc(c.fr)}</span><span class="t" lang="${lang}">${esc(c.t)}</span>${get().settings.pron && c.pron ? `<span class="p">${pronHtml(c.pron)}</span>` : ''}</div>
    <div class="acts">
      <button class="icon-btn soft" data-show="${esc(c.id)}" aria-label="Montrer en grand">${icon('expand', 22)}</button>
      ${canFav ? `<button class="icon-btn soft ${fav ? 'on' : ''}" data-fav="${esc(c.id)}" aria-label="${fav ? 'Retirer de mes révisions' : 'Ajouter à mes révisions'}" aria-pressed="${!!fav}">${icon('star', 22, fav ? 'fill="currentColor"' : '')}</button>` : ''}
    </div>
  </div>`;
}

function screenSurvival(catId, q) {
  const lang = L();
  const cat = data.survival.find((c) => c.id === catId) || data.survival[0];
  const qs = q.q || '';
  const results = qs ? searchAll(qs) : cat.items;
  setScreen(`
  <div class="stack">
    <h1>Guide de survie</h1>
    <p class="muted">Touche ${icon('expand', 16)} pour montrer la phrase en grand. L'étoile l'ajoute à tes révisions.</p>
    ${langSwitch()}
    <div class="search">${icon('search', 20)}<label for="sq" class="sr">Chercher une phrase</label><input id="sq" type="search" placeholder="Chercher : toilettes, prix, bus…" value="${esc(qs)}" autocomplete="off" autocorrect="off" autocapitalize="off"></div>
    ${qs ? '' : `<div class="chips scroll" role="group" aria-label="Situations">
      ${data.survival.map((c) => `<a class="chip big ${c.id === cat.id ? 'on' : ''}" href="#/survie/${c.id}" ${c.id === cat.id ? 'aria-current="true"' : ''}>${esc(c.name)}</a>`).join('')}
    </div>`}
    ${qs ? `<p class="small">${results.length} résultat${results.length > 1 ? 's' : ''} pour « ${esc(qs)} »</p>` : ''}
    <div class="list" id="plist">${results.map((c) => phraseRow(c, lang)).join('') || '<p class="muted">Rien trouvé. Essaie un autre mot, en français ou dans la langue.</p>'}</div>
    <button class="btn ghost" data-act="custom">${icon('pen', 20)} Écrire ma propre phrase à montrer</button>
  </div>`);
  const inp = app.querySelector('#sq');
  let t;
  inp.oninput = () => {
    clearTimeout(t);
    t = setTimeout(() => {
      const pos = inp.selectionStart;
      history.replaceState(null, '', inp.value ? `#/survie/${cat.id}?q=${encodeURIComponent(inp.value)}` : `#/survie/${cat.id}`);
      screenSurvival(cat.id, { q: inp.value });
      const n = app.querySelector('#sq');
      n.focus();
      n.setSelectionRange(pos, pos);
    }, 200);
  };
  app.onclick = async (ev) => {
    if (await bindLang(ev)) return;
    const s = ev.target.closest('[data-show]');
    if (s) {
      const c = data.byId.get(s.dataset.show) || allCards(data, lang).find((x) => x.id === s.dataset.show);
      showItem = c;
      return go('#/montrer');
    }
    const f = ev.target.closest('[data-fav]');
    if (f) {
      const S = get();
      const id = f.dataset.fav;
      if (S.favs[lang][id]) {
        delete S.favs[lang][id];
        toast('Retirée de tes révisions');
      } else {
        S.favs[lang][id] = 1;
        toast('Ajoutée à tes révisions');
      }
      save();
      session = null;
      f.outerHTML = phraseRow(data.byId.get(id), lang).match(/<button class="icon-btn soft[^"]*" data-fav[\s\S]*?<\/button>/)[0];
      return;
    }
    if (ev.target.closest('[data-act="custom"]')) {
      const txt = prompt2();
      return txt;
    }
  };
  function prompt2() {
    const box = document.createElement('div');
    box.className = 'card';
    box.innerHTML = `
      <div class="field"><label for="ct">Phrase à montrer (dans la langue)</label><textarea id="ct" rows="3" lang="${lang}" placeholder="${lang === 'es' ? 'Ej. : ¿Hay un cajero cerca?' : 'Ex. : Is there an ATM nearby?'}"></textarea></div>
      <div class="field"><label for="cf">Traduction pour toi (facultatif)</label><input id="cf" type="text" placeholder="Y a-t-il un distributeur près d'ici ?"></div>
      <button class="btn primary" data-act="showCustom">Montrer</button>`;
    const btn = app.querySelector('[data-act="custom"]');
    btn.replaceWith(box);
    box.querySelector('#ct').focus();
    box.querySelector('[data-act="showCustom"]').onclick = () => {
      const t2 = box.querySelector('#ct').value.trim();
      if (!t2) return;
      showItem = { t: t2, fr: box.querySelector('#cf').value.trim(), pron: lang === 'es' ? pronEs(t2) : '', id: 'tmp', theme: 'tmp' };
      go('#/montrer');
    };
  }
}

function screenShow() {
  const c = showItem;
  const lang = (c && c.lang) || L();
  if (!c) return go('#/survie');
  const ask = lang === 'es' ? { write: 'Escriba aquí con el dedo', erase: 'Borrar', kb: 'Teclado', pen: 'Dibujar', type: 'Escriba aquí su respuesta' } : { write: 'Please write here with your finger', erase: 'Clear', kb: 'Keyboard', pen: 'Draw', type: 'Type your answer here' };
  setScreen(`
  <div class="show">
    <div class="head-row">
      <span class="muted">Tourne l'écran vers la personne</span>
      <div class="row-gap">
        <button class="icon-btn" data-act="flip" aria-label="Retourner le texte">${icon('rotate', 20)}</button>
        <button class="icon-btn" data-act="close" aria-label="Fermer">${icon('close', 20)}</button>
      </div>
    </div>
    <div id="phrase" class="phrase">
      <p class="huge" lang="${lang}">${esc(c.t)}</p>
      ${c.fr ? `<p class="muted">${esc(c.fr)}</p>` : ''}
    </div>
    <div class="pad">
      <div class="head-row"><span class="c-lang b" lang="${lang}" id="padlbl">${ask.write}</span>
        <div class="row-gap">
          <button class="btn sm ghost" data-act="mode" lang="${lang}">${icon('keyboard', 18)} ${ask.kb}</button>
          <button class="btn sm ghost" data-act="erase" lang="${lang}">${ask.erase}</button>
        </div>
      </div>
      <canvas id="canvas" aria-label="Zone pour écrire avec le doigt"></canvas>
      <textarea id="kb" class="kb" hidden rows="4" lang="${lang}" placeholder="${ask.type}"></textarea>
    </div>
    <button class="btn primary" data-act="find" hidden id="findBtn">Chercher ces mots</button>
  </div>`, 'session');
  const canvas = app.querySelector('#canvas');
  const ctx = canvas.getContext('2d');
  const fit = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = r.width * dpr;
    canvas.height = r.height * dpr;
    ctx.scale(dpr, dpr);
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--ink-pen').trim() || '#1F3F7A';
  };
  requestAnimationFrame(fit);
  let drawing = false;
  const pt = (e) => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  canvas.onpointerdown = (e) => {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    const [x, y] = pt(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 0.1, y + 0.1);
    ctx.stroke();
  };
  canvas.onpointermove = (e) => {
    if (!drawing) return;
    const [x, y] = pt(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };
  canvas.onpointerup = canvas.onpointercancel = () => (drawing = false);
  const kb = app.querySelector('#kb');
  kb.oninput = () => (app.querySelector('#findBtn').hidden = !kb.value.trim());
  app.onclick = (ev) => {
    const b = ev.target.closest('[data-act]');
    if (!b) return;
    const a = b.dataset.act;
    if (a === 'close') return history.back();
    if (a === 'flip') return app.querySelector('#phrase').classList.toggle('flipped');
    if (a === 'erase') {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      kb.value = '';
      app.querySelector('#findBtn').hidden = true;
      return;
    }
    if (a === 'mode') {
      const toKb = kb.hidden;
      kb.hidden = !toKb;
      canvas.hidden = toKb;
      b.innerHTML = toKb ? `${icon('pen', 18)} ${ask.pen}` : `${icon('keyboard', 18)} ${ask.kb}`;
      app.querySelector('#padlbl').textContent = toKb ? ask.type : ask.write;
      if (toKb) kb.focus();
      else requestAnimationFrame(fit);
      return;
    }
    if (a === 'find') return go(`#/dico?q=${encodeURIComponent(kb.value)}`);
  };
}

// ——— Progrès ———
function langStats(lang, d) {
  const st = get().srs[lang];
  let seen = 0;
  let known = 0;
  let mastered = 0;
  for (const s of Object.values(st)) {
    const lv = level(s);
    if (lv > 0) seen++;
    if (lv >= 2) known++;
    if (lv >= 3) mastered++;
  }
  const total = d ? d.themes.reduce((n, t) => n + t.cards.length, 0) : 0;
  return { seen, known, mastered, total };
}

async function screenProfile() {
  const S = get();
  const es = await loadLang('es');
  const en = await loadLang('en');
  const stEs = langStats('es', es);
  const stEn = langStats('en', en);
  const days = [];
  const d = new Date();
  d.setDate(d.getDate() - 13);
  for (let i = 0; i < 14; i++) {
    const k = today(d);
    days.push({ k, n: (S.days[k] && S.days[k].reviews) || 0, label: ['D', 'L', 'M', 'M', 'J', 'V', 'S'][d.getDay()] });
    d.setDate(d.getDate() + 1);
  }
  const max = Math.max(10, ...days.map((x) => x.n));
  const totalMs = Object.values(S.days).reduce((n, x) => n + (x.ms || 0), 0);
  const hours = Math.floor(totalMs / 3600000);
  const mins = Math.round((totalMs % 3600000) / 60000);
  const gEs = Object.keys(S.grammarDone.es).length;
  const gEn = Object.keys(S.grammarDone.en).length;
  const block = (name, cls, st, g, gt) => `
    <div class="card">
      <span class="kicker ${cls}">${name}</span>
      <div class="stats3">
        <div><b>${st.seen}</b><span>vues</span></div>
        <div><b>${st.known}</b><span>connues</span></div>
        <div><b>${st.mastered}</b><span>maîtrisées</span></div>
      </div>
      <span class="pbar ${cls}"><span style="width:${st.total ? Math.round((st.seen / st.total) * 100) : 0}%"></span></span>
      <span class="small">${st.seen} cartes vues sur ${st.total} · ${g} règle${g > 1 ? 's' : ''} sur ${gt}</span>
    </div>`;
  setScreen(`
  <div class="stack">
    <h1>Tes progrès</h1>
    <div class="stats3 card">
      <div><b>${streak()}</b><span>jours d'affilée</span></div>
      <div><b>${hours ? `${hours} h ${mins}` : `${mins} min`}</b><span>de travail</span></div>
      <div><b>${Object.values(S.days).reduce((n, x) => n + (x.reviews || 0), 0)}</b><span>réponses</span></div>
    </div>
    <div class="card">
      <span class="kicker">Les 14 derniers jours</span>
      <div class="bars" role="img" aria-label="Réponses par jour sur les 14 derniers jours">
        ${days.map((x) => `<div class="bcol"><div class="b" style="height:${Math.round((x.n / max) * 100)}%"></div><span>${x.label}</span></div>`).join('')}
      </div>
    </div>
    ${block('Español', 'es', stEs, gEs, es.grammar.length)}
    ${block('English', 'en', stEn, gEn, en.grammar.length)}
    <p class="small">« Connue » : la carte revient dans une semaine ou plus. « Maîtrisée » : dans trois semaines ou plus.</p>
    <div class="list">
      <a class="lrow" href="#/mescartes"><span class="ico-box">${icon('plus', 22)}</span><span class="grow h-sm">Mes cartes</span>${icon('next', 20)}</a>
      <a class="lrow" href="#/reglages"><span class="ico-box">${icon('sliders', 22)}</span><span class="grow h-sm">Réglages et sauvegarde</span>${icon('next', 20)}</a>
      <a class="lrow" href="#/aide/prononciation"><span class="ico-box">${icon('book', 22)}</span><span class="grow h-sm">Lire la prononciation</span>${icon('next', 20)}</a>
      <a class="lrow" href="#/aide/methode"><span class="ico-box">${icon('question', 22)}</span><span class="grow h-sm">Comment bien apprendre avec l'appli</span>${icon('next', 20)}</a>
      <a class="lrow" href="#/aide/installer"><span class="ico-box">${icon('phone', 22)}</span><span class="grow h-sm">Installer sur l'iPhone</span>${icon('next', 20)}</a>
    </div>
  </div>`);
}

// ——— Réglages ———
function screenSettings() {
  const S = get();
  const s = S.settings;
  const seg = (key, opts, label) => `
    <div class="field"><span class="lbl-b">${label}</span>
    <div class="seg n${opts.length}" role="group" aria-label="${label}">
      ${opts.map(([v, l, st]) => `<button data-set="${key}" data-v="${v}" class="${String(s[key]) === String(v) ? 'on' : ''}" aria-pressed="${String(s[key]) === String(v)}" ${st ? `style="${st}"` : ''}>${l}</button>`).join('')}
    </div></div>`;
  const sw = (key, label, help) => `<label class="switch-row"><span>${label}${help ? `<span class="small">${help}</span>` : ''}</span><input type="checkbox" data-sw="${key}" ${s[key] ? 'checked' : ''}></label>`;
  const last = S.lastBackup ? new Date(S.lastBackup).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) : null;
  setScreen(`
  <div class="stack">
    <div class="head-row left">${backBtn('#/moi')}<h1>Réglages</h1></div>
    <div class="card soft preview">
      <span class="kicker">Aperçu</span>
      <span class="target md" lang="es">${targetHtml('¿Dónde está la estación?', 'es')}</span>
      ${s.pron ? `<span class="p">${pronHtml(pronEs('¿Dónde está la estación?'))}</span>` : ''}
      <span class="muted">Où est la gare ?</span>
    </div>
    <h2>Confort de lecture</h2>
    ${seg('font', [['lexend', 'Lexend', "font-family:'Lexend'"], ['atkinson', 'Atkinson', "font-family:'Atkinson Hyperlegible'"]], 'Police')}
    <div class="field"><label for="size" class="lbl-b">Taille du texte</label>
      <div class="range-row"><span aria-hidden="true" style="font-size:14px">A</span><input id="size" type="range" min="1" max="5" step="1" value="${s.size}"><span aria-hidden="true" style="font-size:24px">A</span></div>
    </div>
    ${seg('spacing', [['normal', 'Normal'], ['large', 'Large', 'letter-spacing:.05em'], ['xlarge', 'Très large', 'letter-spacing:.1em']], 'Espace entre les lettres')}
    <div class="field"><span class="lbl-b">Couleur de fond</span>
      <div class="swatches" role="group" aria-label="Couleur de fond">
        ${[['creme', 'Crème', '#FBF7EF'], ['bleu', 'Bleu pâle', '#E8EEF8'], ['peche', 'Pêche', '#FBE9DA'], ['gris', 'Gris doux', '#ECECEA'], ['sombre', 'Sombre', '#1E2127']].map(([v, l, c]) => `<button data-set="bg" data-v="${v}" class="sw ${s.bg === v ? 'on' : ''}" aria-pressed="${s.bg === v}" aria-label="${l}" style="background:${c}"></button>`).join('')}
      </div>
    </div>
    ${sw('syllables', 'Découper les mots espagnols en syllabes', 'es·ta·ción')}
    ${sw('pron', 'Afficher la prononciation écrite', '« ça se lit »')}
    <h2>Séances</h2>
    ${seg('newPerDay', [[5, '5'], [10, '10'], [15, '15'], [20, '20'], [30, '30']], 'Nouvelles cartes par jour (par langue)')}
    <p class="small">10 par jour, c'est environ 300 mots et phrases par mois. Monte si tu as le temps, baisse si les révisions s'accumulent.</p>
    ${seg('dir', [['fr2t', 'Français → langue'], ['both', 'Dans les deux sens']], 'Sens des cartes')}
    ${sw('simpleCards', 'Seulement des cartes simples', 'Sans exercices d\'écriture ni de choix')}
    <h2 id="sauvegarde">Sauvegarde</h2>
    <p class="muted">Tes progrès sont sur ce téléphone. Fais une sauvegarde de temps en temps et garde le fichier (dans Fichiers, iCloud ou envoyé par mail), pour ne rien perdre si tu changes de téléphone.</p>
    ${last ? `<p class="small">Dernière sauvegarde : ${last}</p>` : '<p class="small">Pas encore de sauvegarde.</p>'}
    <button class="btn primary" data-act="export">${icon('download', 20)} Sauvegarder mes progrès</button>
    <label class="btn ghost file-btn">${icon('upload', 20)} Restaurer une sauvegarde<input type="file" id="imp" accept="application/json,.json,text/plain" class="sr"></label>
    <button class="btn danger" data-act="reset">Tout effacer et recommencer</button>
    <p class="small center">TeachMe · version ${window.APP_VERSION || ''}</p>
  </div>`);
  if (location.hash.endsWith('#sauvegarde')) setTimeout(() => document.getElementById('sauvegarde').scrollIntoView(), 50);
  app.onclick = async (ev) => {
    const b = ev.target.closest('[data-set]');
    if (b) {
      const v = b.dataset.v;
      s[b.dataset.set] = /^\d+$/.test(v) ? Number(v) : v;
      save();
      applySettings();
      return screenSettings();
    }
    const a = ev.target.closest('[data-act]');
    if (!a) return;
    if (a.dataset.act === 'export') return doExport();
    if (a.dataset.act === 'reset') {
      if (a.dataset.confirm) {
        store.resetAll();
        applySettings();
        return go('#/');
      }
      a.dataset.confirm = '1';
      a.textContent = 'Touche encore pour confirmer : tout sera effacé';
    }
  };
  app.onchange = (ev) => {
    const t = ev.target;
    if (t.dataset.sw) {
      s[t.dataset.sw] = t.checked;
      save();
      applySettings();
      return screenSettings();
    }
    if (t.id === 'size') {
      s.size = Number(t.value);
      save();
      applySettings();
    }
    if (t.id === 'imp' && t.files[0]) {
      const r = new FileReader();
      r.onload = () => {
        try {
          store.importData(r.result);
          applySettings();
          data = null;
          toast('Sauvegarde restaurée');
          go('#/');
        } catch (e) {
          toast(e.message || 'Fichier illisible');
        }
      };
      r.readAsText(t.files[0]);
    }
  };
  app.querySelector('#size').oninput = (e) => {
    s.size = Number(e.target.value);
    applySettings();
    save();
  };
}

async function doExport() {
  const S = get();
  S.lastBackup = Date.now();
  saveNow();
  const json = store.exportData();
  const name = `teachme-sauvegarde-${today()}.json`;
  const file = new File([json], name, { type: 'application/json' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'Sauvegarde TeachMe' });
      toast('Sauvegarde prête');
      return;
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  toast('Sauvegarde téléchargée');
}

// ——— Mes cartes ———
function screenCustom(q) {
  const S = get();
  const lang = L();
  const list = S.custom[lang];
  const st = S.srs[lang];
  const editing = q.edit ? list.find((c) => c.id === q.edit) : null;
  setScreen(`
  <div class="stack">
    <div class="head-row left">${backBtn('#/moi')}<h1>Mes cartes</h1></div>
    ${langSwitch()}
    <p class="muted">Un mot entendu ou lu sur place ? Ajoute-le ici : il entre dans tes séances, en priorité.</p>
    <form class="card" id="addf">
      <div class="field"><label for="af">En français</label><input id="af" required type="text" value="${esc(editing ? editing.fr : (q.fr || ''))}" placeholder="Ex. : le bus de nuit"></div>
      <div class="field"><label for="at">En ${lang === 'es' ? 'espagnol' : 'anglais'}</label><input id="at" required type="text" lang="${lang}" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(editing ? editing.t : '')}" placeholder="${lang === 'es' ? 'Ex. : el bus nocturno' : 'Ex. : the night bus'}"></div>
      ${lang === 'en' ? `<div class="field"><label for="ap">Comment ça se lit (facultatif)</label><input id="ap" type="text" value="${esc(editing ? editing.pron || '' : '')}" placeholder="Ex. : ze NAÏT beuss"><span class="small">Mets en majuscules la syllabe forte.</span></div>` : '<p class="small" id="autopron"></p>'}
      <div class="field"><label for="an">Astuce pour retenir (facultatif)</label><input id="an" type="text" value="${esc(editing ? editing.note : '')}"></div>
      <button class="btn primary" type="submit">${editing ? 'Enregistrer' : 'Ajouter la carte'}</button>
      ${editing ? '<a class="btn ghost" href="#/mescartes">Annuler</a>' : ''}
    </form>
    <h2>${list.length} carte${list.length > 1 ? 's' : ''} en ${lang === 'es' ? 'espagnol' : 'anglais'}</h2>
    <div class="list">
      ${list.slice().reverse().map((c) => {
        const cc = customCard(lang, c);
        return `<div class="prow">
          <span class="lv lv${level(st[c.id])}"></span>
          <div class="grow"><span class="fr">${esc(c.fr)}</span><span class="t" lang="${lang}">${esc(c.t)}</span>${cc.pron ? `<span class="p">${pronHtml(cc.pron)}</span>` : ''}</div>
          <div class="acts">
            <a class="icon-btn soft" href="#/mescartes?edit=${encodeURIComponent(c.id)}" aria-label="Modifier">${icon('pen', 20)}</a>
            <button class="icon-btn soft" data-del="${esc(c.id)}" aria-label="Supprimer">${icon('trash', 20)}</button>
          </div>
        </div>`;
      }).join('') || '<p class="muted">Pas encore de carte perso.</p>'}
    </div>
  </div>`);
  const at = app.querySelector('#at');
  const ap = app.querySelector('#autopron');
  if (ap) {
    const upd = () => (ap.innerHTML = at.value.trim() ? `Ça se lit : ${pronHtml(pronEs(at.value))}` : 'La prononciation sera écrite automatiquement.');
    at.oninput = upd;
    upd();
  }
  app.querySelector('#addf').onsubmit = (e) => {
    e.preventDefault();
    const fr = app.querySelector('#af').value.trim();
    const t = at.value.trim();
    if (!fr || !t) return;
    const card = {
      id: editing ? editing.id : newCustomId(lang),
      fr,
      t,
      note: app.querySelector('#an').value.trim(),
      pron: lang === 'en' ? app.querySelector('#ap').value.trim() : '',
      added: Date.now(),
    };
    if (editing) Object.assign(editing, card);
    else list.push(card);
    save();
    session = null;
    toast(editing ? 'Carte modifiée' : 'Carte ajoutée');
    go('#/mescartes');
  };
  app.onclick = async (ev) => {
    if (await bindLang(ev)) return;
    const d = ev.target.closest('[data-del]');
    if (d) {
      if (!d.dataset.confirm) {
        d.dataset.confirm = '1';
        d.classList.add('danger');
        d.setAttribute('aria-label', 'Confirmer la suppression');
        toast('Touche encore pour supprimer');
        return;
      }
      S.custom[lang] = list.filter((c) => c.id !== d.dataset.del);
      delete st[d.dataset.del];
      save();
      screenCustom({});
    }
  };
}

// ——— Aide ———
async function screenHelp(topic) {
  const lang = L();
  const pages = {
    installer: {
      title: 'Installer sur l\'iPhone',
      body: `
Une fois installée, l'appli s'ouvre comme les autres et **marche sans réseau**.
# En 4 étapes
- Ouvre ce lien dans **Safari** (pas dans Chrome, ni dans une autre appli).
- Touche le bouton **Partager** (le carré avec une flèche vers le haut).
- Descends et touche **« Sur l'écran d'accueil »**.
- Touche **Ajouter**. L'icône « TeachMe » apparaît sur ton écran.
! Ouvre-la une fois avec du réseau après l'installation : tout le contenu se télécharge sur le téléphone. Ensuite, le mode avion ne la gêne plus.
? Si tu effaces l'icône, tes progrès sont effacés avec elle. Pense à faire une sauvegarde dans les réglages.`,
    },
    methode: {
      title: 'Comment bien apprendre',
      body: `
# Un peu chaque jour
**10 minutes par jour valent mieux qu'une heure le dimanche.** Le cerveau retient ce qu'on lui redemande au bon moment.
# Sois honnête avec les boutons
- **Pas du tout** : la carte revient dans la séance.
- **Difficile** : tu as trouvé, mais en cherchant longtemps.
- **Bien** : tu as trouvé sans trop de mal.
- **Facile** : c'était immédiat.
! L'appli calcule toute seule quand te redemander chaque carte. Si tu dis « facile » trop vite, tu la reverras trop tard.
# Écris
Écrire la réponse, même mal, aide beaucoup à retenir. Les accents ne comptent pas.
# Utilise-la sur le terrain
- Avant d'entrer dans un resto ou une gare, ouvre le thème qui correspond et relis 5 phrases.
- Un mot nouveau ? Ajoute-le dans **Mes cartes**.
- Bloqué ? Le mode **Montrer** du guide de survie te sauve : la personne peut t'écrire sa réponse.
# Ne t'inquiète pas pour l'oreille
Tu n'as pas besoin de tout comprendre à l'oral. Demande aux gens d'écrire, de parler plus lentement, ou de répéter. Ils le font volontiers.`,
    },
    prononciation: { title: 'Lire la prononciation', body: data.guide },
  };
  const p = pages[topic] || pages.methode;
  setScreen(`
  <div class="stack lesson">
    <div class="head-row left">${backBtn(get().onboarded ? '#/moi' : '#/')}<span class="muted">Aide</span></div>
    <h1>${esc(p.title)}</h1>
    ${renderBody(p.body, lang)}
  </div>`);
}

// ——— Démarrage ———
export async function start() {
  document.documentElement.dataset.lang = get().lang;
  applySettings();
  window.addEventListener('hashchange', route);
  await route();
  if (get().onboarded) store.persist();
}
