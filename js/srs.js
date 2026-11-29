// Révision espacée (inspirée de SM-2, simplifiée).
// Chaque carte revient juste avant le moment où on risque de l'oublier.

const DAY = 86400000;

export function startOfDay(t = Date.now()) {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function newState() {
  return { i: 0, e: 2.5, r: 0, l: 0, d: 0 };
}

// grade : 0 = pas du tout, 1 = difficile, 2 = bien, 3 = facile
export function nextInterval(st, grade) {
  if (grade === 0) return 0;
  if (!st || st.r === 0) return grade === 3 ? 4 : grade === 2 ? 1 : 1;
  const i = Math.max(1, st.i);
  if (grade === 1) return Math.max(i + 1, Math.round(i * 1.2));
  if (grade === 2) return Math.max(i + 1, Math.round(i * st.e));
  return Math.max(i + 2, Math.round(i * st.e * 1.3));
}

export function rate(st, grade) {
  const s = st ? { ...st } : newState();
  const ni = nextInterval(s, grade);
  if (grade === 0) {
    if (s.r > 0) {
      s.l += 1;
      s.e = Math.max(1.3, s.e - 0.2);
    }
    s.i = 0;
    s.d = Date.now(); // revient dans la même session
    s.again = true;
    return s;
  }
  if (s.r > 0) {
    if (grade === 1) s.e = Math.max(1.3, s.e - 0.15);
    if (grade === 3) s.e = Math.min(3.2, s.e + 0.15);
  }
  if (s.again && grade >= 2) {
    // après une erreur, on repart doucement
    s.i = 1;
  } else {
    s.i = ni;
  }
  s.again = false;
  s.r += 1;
  s.d = startOfDay() + s.i * DAY;
  s.last = Date.now();
  return s;
}

export function intervalLabel(days) {
  if (days <= 0) return 'tout de suite';
  if (days === 1) return 'demain';
  if (days < 7) return `dans ${days} jours`;
  if (days < 30) {
    const w = Math.round(days / 7);
    return w === 1 ? 'dans 1 semaine' : `dans ${w} semaines`;
  }
  if (days < 365) {
    const m = Math.round(days / 30);
    return `dans ${m} mois`;
  }
  return 'dans 1 an et plus';
}

export function isDue(st, now = Date.now()) {
  return st && st.r > 0 && st.d <= now;
}

export function level(st) {
  if (!st || st.r === 0) return 0; // nouvelle
  if (st.i < 7) return 1; // en cours
  if (st.i < 21) return 2; // connue
  return 3; // maîtrisée
}
