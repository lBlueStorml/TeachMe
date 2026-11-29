// Chargement et lecture du contenu (thèmes, règles, verbes, survie, faux amis).
import { pronEs } from './pron-es.js';
import { conjugateEs, conjugateEn } from './conjugate.js';

const cache = {};

function slug(s) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
}

export function norm(s) {
  return (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, "'")
    .replace(/[¿?¡!.,;:«»"()…]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function lines(block) {
  return (block || '')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('//'));
}

// Ligne de carte : « français | langue | (prononciation anglaise) | astuce »
function parseCard(lang, themeId, line) {
  const parts = line.split('|').map((x) => x.trim());
  let fr, t, pron, note;
  if (lang === 'es') {
    [fr, t, note] = parts;
    // prononciation forcée possible : « ... | ... | ~pron | astuce »
    if (note && note.startsWith('~')) {
      pron = note.slice(1).trim();
      note = parts[3];
    }
  } else {
    [fr, t, pron, note] = parts;
  }
  if (!fr || !t) return null;
  const card = { id: `${lang}:${themeId}:${slug(t)}`, theme: themeId, fr, t, note: note || '', lang };
  if (lang === 'es') {
    card.pron = pron || pronEs(t);
    const m = t.match(/^(el|la|los|las|un|una)\s/i);
    if (m && t.split(/\s+/).length <= 3) {
      const a = m[1].toLowerCase();
      card.gender = ['el', 'los', 'un'].includes(a) ? 'masc.' : 'fém.';
    }
  } else {
    card.pron = pron || '';
  }
  card.words = t.split(/\s+/).length;
  return card;
}

function parseGrammarEx(lang, gid, block) {
  return lines(block).map((l, i) => {
    const [q, good, bad, fr, why] = l.split('|').map((x) => x.trim());
    return {
      id: `${lang}:g:${gid}:${i}`,
      q,
      good,
      bad: (bad || '').split('/').map((x) => x.trim()).filter(Boolean),
      fr: fr || '',
      why: why || '',
    };
  });
}

function parseSurvival(lang, cat) {
  return lines(cat.lines).map((l) => {
    const p = parseCard(lang, 'sv-' + cat.id, l);
    if (p) p.cat = cat.id;
    return p;
  }).filter(Boolean);
}

function parseFalseFriends(lang, block) {
  return lines(block).map((l, i) => {
    const [word, looks, real, ex, exFr] = l.split('|').map((x) => x.trim());
    return { id: `${lang}:ff:${i}`, word, looks, real, ex: ex || '', exFr: exFr || '' };
  });
}

export async function loadLang(lang) {
  if (cache[lang]) return cache[lang];
  const mod = await import(`../data/${lang}/index.js`);
  const raw = mod.default;
  const themes = raw.themes.map((th) => ({
    ...th,
    cards: lines(th.cards).map((l) => parseCard(lang, th.id, l)).filter(Boolean),
  }));
  // dédoublonnage des identifiants
  const seen = new Set();
  for (const th of themes) {
    th.cards = th.cards.filter((c) => {
      if (seen.has(c.id)) return false;
      seen.add(c.id);
      return true;
    });
  }
  const grammar = raw.grammar.map((g) => ({ ...g, exercises: parseGrammarEx(lang, g.id, g.ex) }));
  const survival = raw.survival.map((cat) => ({ ...cat, items: parseSurvival(lang, cat) }));
  const verbs = (lang === 'es' ? conjugateEs : conjugateEn)(raw.verbs);
  const falseFriends = parseFalseFriends(lang, raw.falseFriends);
  const byId = new Map();
  for (const th of themes) for (const c of th.cards) byId.set(c.id, c);
  for (const cat of survival) for (const c of cat.items) byId.set(c.id, c);
  const data = { lang, themes, grammar, survival, verbs, falseFriends, byId, guide: raw.guide || '' };
  cache[lang] = data;
  return data;
}

export function customCard(lang, c) {
  const card = {
    id: c.id,
    theme: 'perso',
    fr: c.fr,
    t: c.t,
    note: c.note || '',
    lang,
    custom: true,
  };
  card.pron = c.pron || (lang === 'es' ? pronEs(c.t) : '');
  card.words = c.t.split(/\s+/).length;
  return card;
}

export function newCustomId(lang) {
  return `${lang}:perso:${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}
