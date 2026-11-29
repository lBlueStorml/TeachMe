// Séance de révision : cartes, écrire, remettre en ordre, choix multiple.
import { get, save, dayStats } from './store.js';
import { rate, nextInterval, intervalLabel, startOfDay } from './srs.js';
import { norm, customCard } from './content.js';
import { esc, icon, pronHtml, targetHtml, shuffle, pick, lev, langName } from './ui.js';

const DAY = 86400000;

export function allCards(data, lang) {
  const S = get();
  const cards = [];
  for (const th of data.themes) cards.push(...th.cards);
  for (const c of S.custom[lang]) cards.push(customCard(lang, c));
  // phrases du guide de survie ajoutées aux révisions
  for (const id of Object.keys(S.favs[lang] || {})) {
    const c = data.byId.get(id);
    if (c && c.theme.startsWith('sv-')) cards.push(c);
  }
  return cards;
}

export function counts(data, lang) {
  const S = get();
  const st = S.srs[lang];
  const end = startOfDay() + DAY;
  let due = 0;
  for (const c of allCards(data, lang)) {
    const s = st[c.id];
    if (s && s.r > 0 && s.d < end) due++;
  }
  const newLeft = Math.max(0, S.settings.newPerDay - (dayStats()[`new_${lang}`] || 0));
  return { due, newLeft };
}

function chooseMode(card, s, settings) {
  if (settings.simpleCards) return Math.random() < 0.5 || settings.dir !== 'both' ? 'flash' : 'flashRev';
  const r = s.r;
  if (r === 1) return 'choice';
  if (r === 2) return card.words >= 3 ? 'order' : 'choiceRev';
  const opts = ['flash', 'flash', 'type'];
  opts.push(card.words >= 3 ? 'order' : 'choiceRev');
  if (settings.dir === 'both') opts.push('flashRev');
  return opts[Math.floor(Math.random() * opts.length)];
}

export function buildSession(data, lang, opts = {}) {
  const S = get();
  const st = S.srs[lang];
  const end = startOfDay() + DAY;
  let cards = allCards(data, lang);
  if (opts.themeId) cards = cards.filter((c) => c.theme === opts.themeId);

  const due = cards
    .filter((c) => st[c.id] && st[c.id].r > 0 && st[c.id].d < end)
    .sort((a, b) => st[a.id].d - st[b.id].d)
    .slice(0, opts.maxReviews || 150);

  let budget;
  if (opts.extraNew) budget = opts.extraNew;
  else if (opts.themeId) budget = 10;
  else budget = Math.max(0, S.settings.newPerDay - (dayStats()[`new_${lang}`] || 0));
  if (opts.reviewOnly) budget = 0;

  const on = S.themesOn[lang];
  const unseen = (c) => !st[c.id] || st[c.id].r === 0;
  let fresh = [];
  if (budget > 0) {
    const custom = cards.filter((c) => c.custom && unseen(c));
    const favs = cards.filter((c) => c.theme.startsWith('sv-') && unseen(c));
    const themed = [];
    const themes = opts.themeId ? data.themes.filter((t) => t.id === opts.themeId) : data.themes.filter((t) => !on || on[t.id] !== false);
    // on avance thème par thème, en commençant par ceux déjà entamés
    const started = themes.filter((t) => t.cards.some((c) => st[c.id] && st[c.id].r > 0));
    const rest = themes.filter((t) => !started.includes(t));
    for (const th of [...started, ...rest]) for (const c of th.cards) if (unseen(c)) themed.push(c);
    fresh = [...custom, ...favs, ...themed].slice(0, budget);
  }

  const reviews = due.map((c) => ({ card: c, mode: chooseMode(c, st[c.id], S.settings) }));
  const intros = fresh.map((c) => ({ card: c, mode: 'intro' }));
  // mélange : une nouvelle carte toutes les 3 révisions
  const queue = [];
  let ri = 0;
  let ni = 0;
  while (ri < reviews.length || ni < intros.length) {
    for (let k = 0; k < 3 && ri < reviews.length; k++) queue.push(reviews[ri++]);
    if (ni < intros.length) queue.push(intros[ni++]);
  }
  return { lang, data, queue, pos: 0, done: 0, good: 0, newCount: 0, started: Date.now(), itemStart: Date.now(), pool: cards, themeId: opts.themeId || null };
}

// ——— Rendu ———

function clash(a, b) {
  // évite de proposer une autre bonne réponse (ex. « Bonjour » et « Bonjour (le matin) »)
  const x = norm(a.fr.replace(/\(.*?\)/g, ''));
  const y = norm(b.fr.replace(/\(.*?\)/g, ''));
  const s = norm(a.t);
  const u = norm(b.t);
  return x === y || x.startsWith(y + ' ') || y.startsWith(x + ' ') || s === u;
}

function distractors(sess, card, field, n = 3) {
  const same = sess.pool.filter((c) => c.theme === card.theme && c.id !== card.id && !clash(c, card));
  let cands = same;
  if (cands.length < n) {
    const others = [...sess.data.byId.values(), ...sess.pool].filter((c) => c.id !== card.id && !clash(c, card));
    cands = [...same, ...pick(others, 20)];
  }
  // on préfère des réponses de longueur proche
  const len = card[field].length;
  const sorted = shuffle(cands).sort((a, b) => Math.abs(a[field].length - len) - Math.abs(b[field].length - len));
  const out = [];
  const seen = new Set([norm(card[field])]);
  for (const c of sorted) {
    const k = norm(c[field]);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(c[field]);
    if (out.length >= n) break;
  }
  return out;
}

function header(sess) {
  const total = sess.queue.length;
  const pct = total ? Math.round((sess.pos / total) * 100) : 0;
  const th = sess.themeId ? sess.data.themes.find((t) => t.id === sess.themeId) : null;
  return `
  <div class="sess-top">
    <button class="icon-btn" data-act="quit" aria-label="Quitter la séance">${icon('close', 20)}</button>
    <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${sess.pos}"><div style="width:${pct}%"></div></div>
    <span class="count">${Math.min(sess.pos + 1, total)} / ${total}</span>
  </div>
  <div class="chips"><span class="chip lang-${sess.lang}">${langName(sess.lang)}</span>${th ? `<span class="chip">${esc(th.name)}</span>` : ''}</div>`;
}

function answerBlock(card, lang, big = true) {
  const S = get().settings;
  return `
  <p class="target ${big ? 'xl' : ''}" lang="${lang}">${targetHtml(card.t, lang)}</p>
  ${S.pron && card.pron ? `<div class="pron"><span class="lbl">Ça se lit</span><span class="p">${pronHtml(card.pron)}</span></div>` : ''}
  ${card.gender ? `<span class="tag">${card.gender === 'masc.' ? 'masculin' : 'féminin'}</span>` : ''}
  ${card.note ? `<div class="tip">${icon('bulb', 22)}<span>${esc(card.note).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</span></div>` : ''}`;
}

function compareTyped(typed, card, field = 't') {
  const a = norm(typed);
  const b = norm(card[field]);
  if (!a) return null;
  if (a === b) return { ok: true, exact: typed.trim().toLowerCase() === card[field].toLowerCase().replace(/[¿?¡!.]/g, '').trim() || true, msg: 'Parfait !' };
  // plusieurs réponses possibles séparées par « / »
  const alts = card[field].split('/').map(norm);
  if (alts.includes(a)) return { ok: true, msg: 'Parfait !' };
  const d = Math.min(...alts.map((x) => lev(a, x)));
  const tol = Math.max(1, Math.floor(b.length / 8));
  if (d <= tol) return { ok: true, near: true, msg: 'Presque ! Regarde la petite différence.' };
  return { ok: false, msg: 'Pas tout à fait.' };
}

export function renderItem(sess) {
  const item = sess.queue[sess.pos];
  if (!item) return renderEnd(sess);
  const { card, mode } = item;
  const lang = sess.lang;
  sess.itemStart = Date.now();
  if (mode === 'intro') {
    return `${header(sess)}
    <div class="card grow">
      <span class="kicker">Nouvelle carte</span>
      <p class="fr-big">${esc(card.fr)}</p>
      <hr>
      ${answerBlock(card, lang)}
    </div>
    <p class="hint">Lis-la deux ou trois fois, puis cache-la dans ta tête.</p>
    <button class="btn primary" data-act="introNext">C'est noté</button>`;
  }
  if (mode === 'flash' || mode === 'flashRev') {
    const rev = mode === 'flashRev';
    return `${header(sess)}
    <div class="card grow center" id="qcard">
      <span class="kicker">${rev ? 'Que veut dire ?' : `Comment dit-on en ${lang === 'es' ? 'espagnol' : 'anglais'} ?`}</span>
      ${rev ? `<p class="target xl" lang="${lang}">${targetHtml(card.t, lang)}</p>` : `<p class="fr-big">${esc(card.fr)}</p>`}
    </div>
    <div class="field">
      <label for="typed">Écris ta réponse (facultatif)</label>
      <input id="typed" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Tape ici, sans stress" ${rev ? '' : `lang="${lang}"`}>
      <span class="small">Écrire aide à retenir. Les accents ne comptent pas.</span>
    </div>
    <button class="btn primary" data-act="reveal">Voir la réponse</button>`;
  }
  if (mode === 'type') {
    return `${header(sess)}
    <div class="card grow center">
      <span class="kicker">Écris en ${lang === 'es' ? 'espagnol' : 'anglais'}</span>
      <p class="fr-big">${esc(card.fr)}</p>
      ${card.words > 1 ? `<span class="small">${card.words} mots · commence par « ${esc(card.t.replace(/^[¿¡]/, '').split(/\s+/)[0])} »</span>` : `<span class="small">${card.t.replace(/^[¿¡]/, '').length} lettres · commence par « ${esc(card.t.replace(/^[¿¡]/, '')[0])} »</span>`}
    </div>
    <div class="field">
      <label for="typed">Ta réponse</label>
      <input id="typed" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" lang="${lang}" placeholder="Tape ici">
    </div>
    <div class="row2">
      <button class="btn ghost" data-act="typeSkip">Je ne sais pas</button>
      <button class="btn primary" data-act="typeCheck">Vérifier</button>
    </div>`;
  }
  if (mode === 'choice' || mode === 'choiceRev') {
    const rev = mode === 'choiceRev';
    const field = rev ? 'fr' : 't';
    const opts = shuffle([card[field], ...distractors(sess, card, field)]);
    item.correct = card[field];
    return `${header(sess)}
    <div class="card center">
      <span class="kicker">${rev ? 'Que veut dire ?' : 'Choisis la bonne traduction'}</span>
      ${rev ? `<p class="target xl" lang="${lang}">${targetHtml(card.t, lang)}</p>${get().settings.pron && card.pron ? `<div class="pron inline"><span class="p">${pronHtml(card.pron)}</span></div>` : ''}` : `<p class="fr-big">${esc(card.fr)}</p>`}
    </div>
    <div class="choices" role="group" aria-label="Réponses">
      ${opts.map((o, i) => `<button class="choice" data-act="choose" data-i="${i}" ${rev ? '' : `lang="${lang}"`}>${rev ? esc(o) : targetHtml(o, lang)}</button>`).join('')}
    </div>
    <div id="after"></div>`;
  }
  if (mode === 'order') {
    const words = card.t.split(/\s+/);
    const other = distractors(sess, card, 't', 6).join(' ').split(/\s+/).filter((w) => !words.map(norm).includes(norm(w)));
    const tiles = shuffle([...words.map((w, i) => ({ w, k: 'w' + i })), ...(other.length ? [{ w: other[0], k: 'x' }] : [])]);
    item.tiles = tiles;
    item.placed = [];
    return `${header(sess)}
    <div class="stack">
      <span class="kicker">Remets les mots dans l'ordre</span>
      <p class="fr-big">${esc(card.fr)}</p>
    </div>
    <div class="answer-zone" id="zone" aria-label="Ta phrase" lang="${lang}"></div>
    <span class="small">Touche un mot pour l'ajouter, touche-le encore pour l'enlever.${other.length ? ' Un intrus s\'est glissé.' : ''}</span>
    <div class="tiles" id="tiles" lang="${lang}">
      ${tiles.map((t, i) => `<button class="tile" data-act="tile" data-i="${i}">${esc(t.w)}</button>`).join('')}
    </div>
    <div class="grow"></div>
    <div id="after"></div>
    <button class="btn primary" data-act="orderCheck" id="orderBtn" disabled>Vérifier</button>`;
  }
  return '';
}

function ratingButtons(card, sess) {
  const s = get().srs[sess.lang][card.id];
  const lbl = (g) => intervalLabel(nextInterval(s, g));
  return `
  <div class="rate">
    <span class="q">Tu t'en souvenais ?</span>
    <div class="grid2">
      <button class="rbtn" data-act="rate" data-g="0"><span>Pas du tout</span><small>${lbl(0)}</small></button>
      <button class="rbtn" data-act="rate" data-g="1"><span>Difficile</span><small>${lbl(1)}</small></button>
      <button class="rbtn good" data-act="rate" data-g="2"><span>Bien</span><small>${lbl(2)}</small></button>
      <button class="rbtn easy" data-act="rate" data-g="3"><span>Facile</span><small>${lbl(3)}</small></button>
    </div>
  </div>`;
}

function record(sess, card, grade) {
  const S = get();
  const st = S.srs[sess.lang];
  const prev = st[card.id];
  const wasNew = !prev || prev.r === 0;
  st[card.id] = rate(prev, grade);
  const ds = dayStats();
  ds.reviews++;
  ds[sess.lang] = (ds[sess.lang] || 0) + 1;
  if (grade >= 2) ds.correct++;
  ds.ms += Math.min(60000, Date.now() - sess.itemStart);
  if (wasNew && grade > 0) {
    ds[`new_${sess.lang}`] = (ds[`new_${sess.lang}`] || 0) + 1;
    ds.newCards++;
    sess.newCount++;
  }
  sess.done++;
  if (grade >= 2) sess.good++;
  if (grade === 0) {
    // la carte revient un peu plus tard, avec la réponse à revoir
    const at = Math.min(sess.queue.length, sess.pos + 4);
    sess.queue.splice(at, 0, { card, mode: wasNew ? 'choice' : 'flash', retry: true });
  }
  save();
}

export function bindSession(root, sess, rerender, quit) {
  const item = sess.queue[sess.pos];
  const next = () => {
    sess.pos++;
    rerender();
  };
  root.onclick = (ev) => {
    const b = ev.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const act = b.dataset.act;
    const card = item && item.card;
    if (act === 'quit') return quit();
    if (act === 'home') return quit();
    if (act === 'more') return sess.onMore && sess.onMore();
    if (act === 'introNext') {
      // la carte sera demandée un peu plus loin en choix multiple
      const at = Math.min(sess.queue.length, sess.pos + 3);
      sess.queue.splice(at, 0, { card, mode: 'choice' });
      const ds = dayStats();
      ds.ms += Math.min(60000, Date.now() - sess.itemStart);
      save();
      return next();
    }
    if (act === 'reveal') {
      const typed = root.querySelector('#typed').value;
      const rev = item.mode === 'flashRev';
      const res = compareTyped(typed, card, rev ? 'fr' : 't');
      const zone = root.querySelector('#qcard');
      zone.classList.remove('center');
      zone.innerHTML = `
        <span class="kicker">${rev ? esc(card.t) : esc(card.fr)}</span>
        ${res ? `<div class="feedback ${res.ok ? 'ok' : 'ko'}">${res.ok ? icon('check', 20) : ''}<span>${res.msg}${typed ? ` Tu as écrit : « ${esc(typed)} »` : ''}</span></div>` : ''}
        ${rev ? `<p class="fr-big">${esc(card.fr)}</p><hr>${answerBlock(card, sess.lang, false)}` : answerBlock(card, sess.lang)}`;
      root.querySelector('.field').remove();
      b.outerHTML = ratingButtons(card, sess);
      return;
    }
    if (act === 'rate') {
      record(sess, card, Number(b.dataset.g));
      return next();
    }
    if (act === 'typeCheck' || act === 'typeSkip') {
      const typed = act === 'typeSkip' ? '' : root.querySelector('#typed').value;
      if (act === 'typeCheck' && !typed.trim()) {
        root.querySelector('#typed').focus();
        return;
      }
      const res = compareTyped(typed, card) || { ok: false, msg: 'Pas grave, la voici.' };
      item.result = res;
      const grade = res.ok ? (res.near ? 1 : 2) : 0;
      item.grade = grade;
      const main = root.querySelector('.card');
      main.classList.remove('center');
      main.innerHTML = `
        <span class="kicker">${esc(card.fr)}</span>
        <div class="feedback ${res.ok ? 'ok' : 'ko'}">${res.ok ? icon('check', 20) : ''}<span>${res.msg}${typed ? ` Tu as écrit : « ${esc(typed)} »` : ''}</span></div>
        ${answerBlock(card, sess.lang)}`;
      root.querySelector('.field').remove();
      root.querySelector('.row2').outerHTML = `
        ${!res.ok && typed ? '<button class="btn ghost" data-act="typeOverride">En fait, j\'avais juste</button>' : ''}
        <button class="btn primary" data-act="cont">Continuer</button>`;
      return;
    }
    if (act === 'typeOverride') {
      item.grade = 2;
      record(sess, card, 2);
      return next();
    }
    if (act === 'cont') {
      record(sess, card, item.grade ?? 2);
      return next();
    }
    if (act === 'choose') {
      if (item.answered) return;
      item.answered = true;
      const buttons = [...root.querySelectorAll('.choice')];
      const chosen = b.textContent.replace(/·/g, '');
      const correct = (item.mode === 'choiceRev' ? card.fr : card.t);
      const ok = norm(chosen) === norm(correct);
      for (const x of buttons) {
        x.disabled = true;
        if (norm(x.textContent.replace(/·/g, '')) === norm(correct)) x.classList.add('right');
      }
      if (!ok) b.classList.add('wrong');
      item.grade = ok ? 2 : 0;
      root.querySelector('#after').innerHTML = `
        <div class="card soft">${item.mode === 'choiceRev' ? `<p class="fr-mid">${esc(card.fr)}</p>` : ''}${answerBlock(card, sess.lang, false)}</div>
        <button class="btn primary" data-act="cont">${ok ? 'Bien joué, continuer' : 'Continuer'}</button>`;
      root.querySelector('#after .btn').focus();
      return;
    }
    if (act === 'tile') {
      const i = Number(b.dataset.i);
      if (b.closest('#zone')) {
        item.placed = item.placed.filter((x) => x !== i);
      } else {
        item.placed.push(i);
      }
      const zone = root.querySelector('#zone');
      const pool = root.querySelector('#tiles');
      zone.innerHTML = item.placed.map((k) => `<button class="tile on" data-act="tile" data-i="${k}">${esc(item.tiles[k].w)}</button>`).join('');
      pool.innerHTML = item.tiles.map((t, k) => (item.placed.includes(k) ? `<span class="tile ghost" aria-hidden="true">${esc(t.w)}</span>` : `<button class="tile" data-act="tile" data-i="${k}">${esc(t.w)}</button>`)).join('');
      root.querySelector('#orderBtn').disabled = item.placed.length === 0;
      return;
    }
    if (act === 'orderCheck') {
      const built = item.placed.map((k) => item.tiles[k].w).join(' ');
      const ok = norm(built) === norm(card.t);
      item.grade = ok ? 2 : 0;
      root.querySelectorAll('.tile').forEach((t) => (t.disabled = true));
      root.querySelector('#after').innerHTML = `
        <div class="feedback ${ok ? 'ok' : 'ko'}">${ok ? icon('check', 20) : ''}<span>${ok ? 'Bravo, c\'est la bonne phrase.' : 'Pas tout à fait. Voici la bonne phrase :'}</span></div>
        <div class="card soft">${answerBlock(card, sess.lang, false)}</div>`;
      b.outerHTML = '<button class="btn primary" data-act="cont">Continuer</button>';
      return;
    }
  };
  const input = root.querySelector('#typed');
  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const btn = root.querySelector('[data-act="reveal"],[data-act="typeCheck"]');
        if (btn) btn.click();
      }
    });
    if (item && item.mode === 'type') setTimeout(() => input.focus(), 50);
  }
}

function renderEnd(sess) {
  const mins = Math.max(1, Math.round((Date.now() - sess.started) / 60000));
  const pct = sess.done ? Math.round((sess.good / sess.done) * 100) : 0;
  if (!sess.recorded) sess.recorded = true;
  if (sess.queue.length === 0) {
    return `
    <div class="end">
      <div class="big-ico">${icon('check', 44)}</div>
      <h1>Rien à réviser pour l'instant</h1>
      <p>Toutes tes cartes sont à jour. Tu peux apprendre de nouvelles cartes en plus, ou revenir demain.</p>
      <button class="btn primary" data-act="more">Apprendre 5 cartes de plus</button>
      <button class="btn ghost" data-act="home">Retour à l'accueil</button>
    </div>`;
  }
  return `
  <div class="end">
    <div class="big-ico">${icon('check', 44)}</div>
    <h1>Séance terminée</h1>
    <div class="stats3">
      <div><b>${sess.done}</b><span>réponses</span></div>
      <div><b>${pct} %</b><span>justes</span></div>
      <div><b>${sess.newCount}</b><span>nouvelles</span></div>
    </div>
    <p>${mins} min de travail. Les cartes reviendront au bon moment, inutile de les revoir aujourd'hui.</p>
    <button class="btn primary" data-act="home">Retour à l'accueil</button>
    <button class="btn ghost" data-act="more">Apprendre 5 cartes de plus</button>
  </div>`;
}
