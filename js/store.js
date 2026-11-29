// Sauvegarde locale : tout reste sur le téléphone.
const KEY = 'langues.v1';

const DEFAULTS = {
  lang: 'es',
  settings: {
    font: 'lexend', // lexend | atkinson
    size: 3, // 1 à 5
    spacing: 'large', // normal | large | xlarge
    bg: 'creme', // creme | bleu | peche | gris | sombre
    syllables: true,
    pron: true,
    newPerDay: 10,
    simpleCards: false,
    dir: 'both', // fr2t | both
  },
  srs: { es: {}, en: {} },
  custom: { es: [], en: [] },
  themesOn: { es: null, en: null }, // null = tous
  grammarDone: { es: {}, en: {} },
  days: {}, // 'AAAA-MM-JJ' : { reviews, correct, newCards, ms }
  favs: { es: {}, en: {} },
  lastBackup: null,
  onboarded: false,
};

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULTS);
    return merge(structuredClone(DEFAULTS), JSON.parse(raw));
  } catch (e) {
    return structuredClone(DEFAULTS);
  }
}

function merge(base, data) {
  for (const k of Object.keys(data || {})) {
    if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && data[k] && typeof data[k] === 'object' && !Array.isArray(data[k])) {
      base[k] = merge(base[k], data[k]);
    } else {
      base[k] = data[k];
    }
  }
  return base;
}

let saveTimer = null;
export function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveNow, 150);
}
export function saveNow() {
  clearTimeout(saveTimer);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Sauvegarde impossible', e);
  }
}

export function get() {
  return state;
}

export function today(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const j = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${j}`;
}

export function dayStats(key = today()) {
  if (!state.days[key]) state.days[key] = { reviews: 0, correct: 0, newCards: 0, ms: 0, es: 0, en: 0 };
  return state.days[key];
}

export function streak() {
  let n = 0;
  const d = new Date();
  // aujourd'hui compte s'il y a eu des révisions, sinon on part d'hier
  if (!(state.days[today(d)] && state.days[today(d)].reviews > 0)) d.setDate(d.getDate() - 1);
  while (state.days[today(d)] && state.days[today(d)].reviews > 0) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function exportData() {
  return JSON.stringify({ app: 'langues', version: 1, exportedAt: new Date().toISOString(), data: state });
}

export function importData(text) {
  const obj = JSON.parse(text);
  if (!obj || obj.app !== 'langues' || !obj.data) throw new Error('Ce fichier ne vient pas de l\'appli TeachMe.');
  state = merge(structuredClone(DEFAULTS), obj.data);
  saveNow();
}

export function resetAll() {
  state = structuredClone(DEFAULTS);
  saveNow();
}

// Demande à iOS de ne pas effacer les données
export async function persist() {
  try {
    if (navigator.storage && navigator.storage.persist) await navigator.storage.persist();
  } catch (e) { /* rien */ }
}

window.addEventListener('pagehide', saveNow);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') saveNow();
});
