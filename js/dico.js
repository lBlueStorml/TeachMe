// Dictionnaire français, espagnol, anglais : chargement et recherche.
import { norm } from './content.js';
import { pronEs } from './pron-es.js';

let cache = null;

// Retire l'article pour comparer « la cigarette » et « cigarette ».
const ART = /^(le|la|les|l'|un|une|des|du|el|los|las|un|una|unos|unas|the|a|an|to)\s+/;
function bare(s) {
  return norm(s).replace(/^l'/, '').replace(ART, '').replace(/^l'/, '');
}

export async function loadDico() {
  if (cache) return cache;
  const raw = (await import('../data/dico/index.js')).default;
  const cats = [];
  const words = [];
  const seen = new Set();
  let cat = null;
  for (const line of raw.split('\n')) {
    const l = line.trim();
    if (!l || l.startsWith('//')) continue;
    if (l.startsWith('# ')) {
      cat = { id: 'c' + cats.length, name: l.slice(2).trim(), n: 0 };
      cats.push(cat);
      continue;
    }
    const [fr, es, en, enPron] = l.split('|').map((x) => x.trim());
    if (!fr || !es || !en) continue;
    const key = norm(fr + '|' + es + '|' + en);
    if (seen.has(key)) continue;
    seen.add(key);
    const w = { id: words.length, fr, es, en, enPron: enPron || '', cat: cat ? cat.id : '' };
    // formes à comparer : chaque variante séparée par une virgule ou un « / »
    w.keys = [fr, es, en].flatMap((x) => x.replace(/\([^)]*\)/g, ' ').split(/[,/]/)).map(bare).filter(Boolean);
    w.hay = norm(`${fr} ${es} ${en}`);
    words.push(w);
    if (cat) cat.n++;
  }
  cache = { cats, words };
  return cache;
}

export function esPron(w) {
  if (!w._esPron) w._esPron = w.es.split(/,\s*/).map((x) => pronEs(x)).join(', ');
  return w._esPron;
}

// Recherche dans les trois langues, sans tenir compte des accents ni des articles.
export function searchDico(d, q, max = 60) {
  const qq = bare(q);
  if (!qq) return [];
  const terms = qq.split(' ').filter(Boolean);
  const res = [];
  for (const w of d.words) {
    let score = 0;
    for (const k of w.keys) {
      let s = 0;
      if (k === qq) s = 100;
      else if (k.startsWith(qq + ' ') || k.startsWith(qq)) s = 70 - Math.min(20, k.length - qq.length);
      else if ((' ' + k + ' ').includes(' ' + qq + ' ')) s = 50;
      else if ((' ' + k).includes(' ' + qq)) s = 40;
      else if (k.includes(qq)) s = 20;
      if (s > score) score = s;
    }
    if (!score && terms.length > 1 && terms.every((t) => w.hay.includes(t))) score = 15;
    if (score) res.push({ w, score });
  }
  res.sort((a, b) => b.score - a.score || a.w.fr.length - b.w.fr.length);
  return res.slice(0, max).map((x) => x.w);
}
