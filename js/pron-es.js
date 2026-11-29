// Découpage en syllabes et prononciation « à la française » pour l'espagnol.
// L'orthographe espagnole est très régulière : on peut tout calculer.

const STRONG = 'aeoáéóíú';
const WEAK = 'iuü';
const VOWELS = STRONG + WEAK;
const INSEP = ['pl', 'pr', 'bl', 'br', 'fl', 'fr', 'cl', 'cr', 'gl', 'gr', 'dr', 'tr', 'kl', 'kr'];
const ACCENTED = 'áéíóú';
const has = (str, c) => !!c && str.includes(c);

function isVowelAt(w, i) {
  const c = w[i];
  if (c === 'y') {
    // y voyelle seulement en fin de mot ou avant une consonne (hoy, muy)
    const n = w[i + 1];
    return n === undefined || !has(VOWELS, n);
  }
  if (c === 'u' && i > 0 && (w[i - 1] === 'q' || w[i - 1] === 'g') && has('eéií', w[i + 1])) {
    return false; // u muet de que, qui, gue, gui
  }
  return VOWELS.includes(c);
}

// Découpe le mot en unités (consonnes composées ch, ll, rr, qu, gu traitées à part)
function units(w) {
  const out = [];
  for (let i = 0; i < w.length; i++) {
    const two = w.slice(i, i + 2);
    if (['ch', 'll', 'rr'].includes(two)) {
      out.push({ t: two, v: false });
      i++;
      continue;
    }
    if ((two === 'qu' || two === 'gu') && has('eéií', w[i + 2])) {
      out.push({ t: two, v: false });
      i++;
      continue;
    }
    out.push({ t: w[i], v: isVowelAt(w, i) });
  }
  return out;
}

function isStrong(c) {
  return STRONG.includes(c);
}

// Renvoie la liste des syllabes d'un mot (minuscules, sans ponctuation)
export function syllabify(word) {
  const w = word.toLowerCase();
  const u = units(w);
  // groupes : noyaux vocaliques et consonnes
  const groups = [];
  for (const x of u) {
    const last = groups[groups.length - 1];
    if (last && last.v === x.v) {
      if (x.v) {
        const prev = last.items[last.items.length - 1];
        // hiatus : deux voyelles fortes, ou une faible accentuée (í, ú)
        const F = 'aeoáéó';
        if ((F.includes(prev) && F.includes(x.t)) || ('íú'.includes(prev)) || ('íú'.includes(x.t))) {
          groups.push({ v: true, items: [x.t] });
          continue;
        }
      }
      last.items.push(x.t);
    } else {
      groups.push({ v: x.v, items: [x.t] });
    }
  }
  // construction des syllabes
  const syl = [];
  let cur = '';
  for (let g = 0; g < groups.length; g++) {
    const grp = groups[g];
    if (grp.v) {
      // deux noyaux consécutifs (hiatus) : coupe
      if (cur && /[aeiouáéíóúüy]$/.test(cur) && g > 0 && groups[g - 1].v) {
        syl.push(cur);
        cur = '';
      }
      cur += grp.items.join('');
      continue;
    }
    const cons = grp.items;
    const isFirst = g === 0;
    const isLast = g === groups.length - 1;
    if (isFirst || isLast) {
      cur += cons.join('');
      continue;
    }
    // consonnes entre deux voyelles
    let split; // nombre de consonnes qui restent avec la syllabe précédente
    if (cons.length === 1) split = 0;
    else if (cons.length === 2) split = INSEP.includes(cons.join('')) ? 0 : 1;
    else if (cons.length === 3) split = INSEP.includes(cons.slice(1).join('')) ? 1 : 2;
    else split = 2;
    cur += cons.slice(0, split).join('');
    syl.push(cur);
    cur = cons.slice(split).join('');
  }
  if (cur) syl.push(cur);
  return syl.filter(Boolean);
}

function stressIndex(word, syl) {
  for (let i = 0; i < syl.length; i++) {
    if ([...syl[i]].some((c) => ACCENTED.includes(c))) return i;
  }
  if (syl.length === 1) return -1;
  const last = word[word.length - 1];
  if ('aeiouns'.includes(last)) return syl.length - 2;
  return syl.length - 1;
}

// Convertit une syllabe espagnole en lettres françaises
function sylToFr(s, isWordStart, nextStart) {
  let out = '';
  const closed = !/[aeiouáéíóúüy]$/.test(s);
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    const n = s[i + 1] || '';
    const p = s[i - 1] || '';
    const two = c + n;
    if (two === 'ch') { out += 'tch'; i++; continue; }
    if (two === 'll') { out += 'y'; i++; continue; }
    if (two === 'rr') { out += 'rr'; i++; continue; }
    if (two === 'qu') { out += 'k'; i++; continue; }
    if (two === 'gu' && has('eéií', s[i + 2])) { out += 'gu'; i++; continue; }
    switch (c) {
      case 'a': case 'á': out += 'a'; break;
      case 'e': case 'é': {
        const after = s.slice(i + 1);
        out += closed && ![...after].some((x) => VOWELS.includes(x)) ? 'è' : 'é';
        break;
      }
      case 'i': case 'í':
        if (c === 'i' && has(VOWELS, n) && !has('iíy', n)) out += 'y';
        else if (c === 'i' && has('aeoáéó', p)) out += 'ï';
        else out += 'i';
        break;
      case 'y':
        if (has(VOWELS, n)) out += 'y';
        else out += has('aeoáéó', p) ? 'ï' : 'i';
        break;
      case 'o': case 'ó': out += 'o'; break;
      case 'u': case 'ú': case 'ü': out += 'ou'; break;
      case 'b': case 'v': out += 'b'; break;
      case 'c': out += has('eéií', n) ? 's' : 'k'; break;
      case 'g': out += has('eéií', n) ? 'kh' : 'g'; break;
      case 'j': out += 'kh'; break;
      case 'h': break;
      case 'ñ': out += 'gn'; break;
      case 'z': out += 's'; break;
      case 'x': out += 'ks'; break;
      case 'w': out += 'ou'; break;
      case 'r': out += isWordStart && i === 0 ? 'rr' : 'r'; break;
      case 'n':
        out += i === s.length - 1 && has(VOWELS, p) ? 'nn' : 'n';
        break;
      case 'm':
        out += i === s.length - 1 && has(VOWELS, p) ? 'mm' : 'm';
        break;
      case 's':
        out += i === s.length - 1 && !nextStart ? 's' : 's';
        break;
      default: out += c;
    }
  }
  return out;
}

const cache = new Map();

export function pronWord(word) {
  const w = word.toLowerCase();
  if (cache.has(w)) return cache.get(w);
  if (/\d/.test(w)) return w;
  const syl = syllabify(w);
  const st = stressIndex(w, syl);
  const parts = syl.map((s, i) => {
    const fr = sylToFr(s, i === 0, syl[i + 1]);
    return i === st ? fr.toUpperCase() : fr;
  });
  const res = parts.join('-');
  cache.set(w, res);
  return res;
}

// Prononciation d'une phrase entière : « KOUÈNN-ta » etc.
export function pronEs(text) {
  return text
    .replace(/[¿?¡!.,;:«»"()…]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map(pronWord)
    .join(' ');
}

// Version affichée avec points entre les syllabes : « cuen·ta »
export function syllableText(text) {
  return text.replace(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g, (word) => {
    if (word.length < 5) return word;
    const syl = syllabify(word.toLowerCase());
    if (syl.length < 2) return word;
    // reporte la casse d'origine
    let pos = 0;
    return syl.map((s) => {
      const part = word.slice(pos, pos + s.length);
      pos += s.length;
      return part;
    }).join('·');
  });
}
