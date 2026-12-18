'use strict';

/* ================= Helfer ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = $('#view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const DAY = 86400000;
const PRAISE = ['Bravo!', 'Perfetto!', 'Esatto!', 'Ottimo!', 'Benissimo!', 'Giusto!', 'Fantastico!'];

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2700);
}
function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }

/* ================= Daten aufbereiten ================= */
const LEVELS = [null,
  { name: 'Einsteiger', cefr: 'A1' },
  { name: 'Grundlagen', cefr: 'A1–A2' },
  { name: 'Fortgeschritten', cefr: 'A2–B1' },
  { name: 'Gut', cefr: 'B1–B2' },
  { name: 'Experte', cefr: 'B2–C1' }];

const VOCAB = [];
const seenIt = new Set();
VOCAB_CATEGORIES.forEach(cat => {
  cat.words = [];
  let lvl = 1;
  cat.raw.trim().split('\n').forEach(line => {
    line = line.trim();
    const m = line.match(/^#\s*([1-5])/);
    if (m) { lvl = +m[1]; return; }
    const [it, de] = line.split('|').map(s => (s || '').trim());
    if (!it || !de) return;
    // Gleiches Wort mit gleicher Bedeutung in zwei Themen nur einmal; Homonyme (piacere, la pesca …) bleiben
    const key = it + '|' + de.split('/')[0].replace(/\(.*?\)/g, '').trim().toLowerCase();
    if (seenIt.has(key)) return;
    seenIt.add(key);
    const w = {
      id: cat.id + ':' + it, it, cat: cat.id, lvl,
      de: de.split('/').map(s => s.trim()).join(' / '),
      alts: de.split('/').map(s => s.replace(/\(.*?\)/g, '').trim().toLowerCase()),
    };
    VOCAB.push(w); cat.words.push(w);
  });
  cat.words.sort((a, b) => a.lvl - b.lvl);
});
const CAT = Object.fromEntries(VOCAB_CATEGORIES.map(c => [c.id, c]));
const WORD = Object.fromEntries(VOCAB.map(w => [w.id, w]));
// Doppelte Lektions-IDs: die zuletzt geladene Fassung gewinnt
{ const byId = new Map(); GRAMMAR.forEach(l => byId.set(l.id, l)); GRAMMAR.length = 0; GRAMMAR.push(...byId.values()); }
GRAMMAR.sort((a, b) => (a.level || 1) - (b.level || 1));
GRAMMAR.forEach(l => { l.level = l.level || 1; l.ex.forEach(ex => { ex.lvl = ex.l || l.level; }); });
const LESSON = Object.fromEntries(GRAMMAR.map(l => [l.id, l]));
const TEXTS = typeof READING !== 'undefined' ? READING.slice().sort((a, b) => a.level - b.level) : [];
const TEXT = Object.fromEntries(TEXTS.map(t => [t.id, t]));

/* ================= Speicher (localStorage) ================= */
const KEY = 'italiano.v1';
const INTERVALS = [0, 1, 3, 7, 16, 35]; // Tage bis zur nächsten Wiederholung je Box
function defaultState() {
  return { cards: {}, xp: 0, xpByDay: {}, streak: 0, lastDay: null, lessons: {}, reading: {}, games: { match: null, blitz: 0 },
    settings: { goal: 50, newPerSession: 8, rate: 0.9, sound: true, level: 1 } };
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && typeof s === 'object') {
      const d = defaultState();
      return Object.assign(d, s, { settings: Object.assign(d.settings, s.settings || {}), games: Object.assign(d.games, s.games || {}) });
    }
  } catch (e) { /* kaputte Daten ignorieren */ }
  return defaultState();
}
let S = load();
function save() { localStorage.setItem(KEY, JSON.stringify(S)); }

function dayStr(d = new Date()) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function today() { return dayStr(); }
function dayOffset(n) { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; }
function startOfDay(n) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d.getTime(); }

function addXP(n) {
  if (!n) return;
  const t = today();
  const before = S.xpByDay[t] || 0;
  S.xp += n;
  S.xpByDay[t] = before + n;
  if (S.lastDay !== t) {
    S.streak = S.lastDay === dayStr(dayOffset(-1)) ? S.streak + 1 : 1;
    S.lastDay = t;
  }
  save(); updateTopbar();
  if (before < S.settings.goal && S.xpByDay[t] >= S.settings.goal) setTimeout(() => toast('🎯 Tagesziel erreicht!'), 400);
}
function currentStreak() { return (S.lastDay === today() || S.lastDay === dayStr(dayOffset(-1))) ? S.streak : 0; }
function level() { return Math.floor(Math.sqrt(S.xp / 50)) + 1; }
function learnedCount() { return Object.keys(S.cards).filter(id => WORD[id]).length; }
function dueCards() {
  const now = Date.now();
  return VOCAB.filter(w => S.cards[w.id] && S.cards[w.id].due <= now).sort((a, b) => S.cards[a.id].due - S.cards[b.id].due);
}
/* ================= Schwierigkeitsstufen ================= */
// Gewicht eines Inhalts der Stufe l bei gewählter Stufe L:
// meist die eigene Stufe, oft eine darunter, ab und zu leichtere, selten eine darüber.
function levelWeight(l) {
  const d = l - S.settings.level;
  if (d === 0) return 6;
  if (d === -1) return 3;
  if (d === -2) return 1.5;
  if (d < -2) return 0.8;
  if (d === 1) return 0.6;
  return 0;
}
// Zieht n Elemente ohne Zurücklegen, gewichtet. Reicht der Vorrat nicht, wird mit den leichtesten Resten aufgefüllt.
function weightedSample(items, n, wfn, lvlOf) {
  const pool = items.map(x => ({ x, w: wfn(x) }));
  const pos = pool.filter(o => o.w > 0), rest = pool.filter(o => o.w <= 0);
  const out = [];
  while (out.length < n && pos.length) {
    let r = Math.random() * pos.reduce((s, o) => s + o.w, 0);
    let i = 0;
    for (; i < pos.length - 1; i++) { r -= pos[i].w; if (r <= 0) break; }
    out.push(pos[i].x); pos.splice(i, 1);
  }
  if (out.length < n && lvlOf) rest.sort((a, b) => lvlOf(a.x) - lvlOf(b.x)).slice(0, n - out.length).forEach(o => out.push(o.x));
  return out;
}
function lvlBadge(l) { return `<span class="lvl lvl${l}" title="Stufe ${l}: ${LEVELS[l].name}">${l}</span>`; }
function levelPicker() {
  const L = S.settings.level;
  return `<div class="card level-card">
    <div class="row"><b class="grow">Schwierigkeit</b><span class="muted small">${LEVELS[L].name} · ${LEVELS[L].cefr}</span></div>
    <div class="lvl-picker">${[1, 2, 3, 4, 5].map(n => `<button class="lvl-btn ${n === L ? 'on' : ''}" data-lvl="${n}">${n}</button>`).join('')}</div>
  </div>`;
}
function wireLevelPicker(after) {
  $$('[data-lvl]').forEach(b => b.onclick = () => {
    S.settings.level = +b.dataset.lvl; save();
    toast(`Stufe ${S.settings.level}: ${LEVELS[S.settings.level].name}`);
    after();
  });
}

function updateTopbar() {
  $('#pStreak').textContent = currentStreak();
  $('#pXp').textContent = S.xpByDay[today()] || 0;
}

/* ================= Aussprache & Töne ================= */
let itVoice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices();
  const it = vs.filter(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith('it'));
  itVoice = it.find(v => /natural|online|google/i.test(v.name)) || it[0] || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speak(text) {
  if (!('speechSynthesis' in window) || !text) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'it-IT';
  if (itVoice) u.voice = itVoice;
  u.rate = S.settings.rate;
  speechSynthesis.speak(u);
}
function wireSay(root = document) {
  $$('[data-say]', root).forEach(b => b.onclick = e => { e.preventDefault(); e.stopPropagation(); speak(b.dataset.say); });
}
let actx = null;
function beep(ok) {
  if (!S.settings.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const t = actx.currentTime;
    (ok ? [660, 880] : [320, 220]).forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      const s = t + i * 0.09;
      o.type = ok ? 'sine' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(0.12, s + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 0.18);
      o.connect(g).connect(actx.destination); o.start(s); o.stop(s + 0.2);
    });
  } catch (e) { /* ohne Ton weiter */ }
}

/* ================= Antworten prüfen ================= */
function norm(s) {
  return String(s).toLowerCase().normalize('NFC').replace(/[’`´]/g, "'").replace(/[.,!?;:¿¡–-]/g, ' ').replace(/\s+/g, ' ').trim();
}
function stripAccents(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function stripArticle(s) { return s.replace(/^(il|lo|la|i|gli|le|un|uno|una) /, '').replace(/^(l'|un')/, ''); }
function lev(a, b) {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
function checkItalian(input, target) {
  const a = norm(input), t = norm(target);
  if (!a) return { ok: false };
  if (a === t) return { ok: true };
  if (stripAccents(a) === stripAccents(t)) return { ok: true, note: 'Achte auf den Akzent: ' + target };
  const ta = stripArticle(t);
  if (ta !== t && stripAccents(a) === stripAccents(ta)) return { ok: true, note: 'Richtig – aber lerne den Artikel mit: ' + target };
  if (t.length >= 5 && lev(stripAccents(a), stripAccents(t)) === 1) return { ok: true, note: 'Kleiner Tippfehler – richtig ist: ' + target };
  if (ta !== t && ta.length >= 5 && lev(stripAccents(a), stripAccents(ta)) === 1) return { ok: true, note: 'Fast! Richtig ist: ' + target };
  return { ok: false };
}
function checkAnswers(input, answers) {
  const a = norm(input);
  if (!a) return { ok: false };
  for (const t of answers) if (a === norm(t)) return { ok: true };
  for (const t of answers) if (stripAccents(a) === stripAccents(norm(t))) return { ok: true, note: 'Achte auf den Akzent: ' + t };
  return { ok: false };
}

/* ================= Vokabel-Fragen ================= */
function overlaps(a, b) { return a.it === b.it || a.alts.some(x => b.alts.includes(x)); }
function distractors(w, n = 3) {
  // Ablenker bevorzugt aus demselben Thema und mit ähnlicher Stufe – das macht es knifflig
  const near = x => Math.abs(x.lvl - w.lvl);
  const same = shuffle(VOCAB.filter(x => x.cat === w.cat && !overlaps(x, w))).sort((a, b) => near(a) - near(b));
  const other = shuffle(VOCAB.filter(x => x.cat !== w.cat && !overlaps(x, w))).sort((a, b) => near(a) - near(b));
  const res = [];
  for (const x of same.concat(other)) {
    if (res.length >= n) break;
    if (!res.some(r => overlaps(r, x))) res.push(x);
  }
  return res;
}
function vq(w, mode) {
  const base = { key: w.id + '|' + mode, word: w, review: w.it + ' — ' + w.de };
  if (mode === 'type') {
    const hasArt = stripArticle(w.it) !== w.it;
    return { ...base, kind: 'type', sub: 'Schreibe auf Italienisch', prompt: w.de, hint: hasArt ? 'mit Artikel' : '', answer: w.it, check: v => checkItalian(v, w.it) };
  }
  const opts = shuffle([w, ...distractors(w)]);
  if (mode === 'de-it') return { ...base, kind: 'choice', sub: 'Wie heißt das auf Italienisch?', prompt: w.de, options: opts.map(x => x.it), answer: w.it };
  if (mode === 'listen') return { ...base, kind: 'choice', listen: true, say: w.it, autoSay: true, sub: 'Hör zu – was bedeutet das?', options: opts.map(x => x.de), answer: w.de };
  return { ...base, kind: 'choice', sub: 'Was bedeutet das?', prompt: w.it, say: w.it, options: opts.map(x => x.de), answer: w.de };
}
function canListen() { return !!itVoice && S.settings.sound; }
// Fragetyp: je sicherer das Wort und je höher die gewählte Stufe, desto öfter Eintippen statt Auswählen
function modeFor(box) {
  const L = S.settings.level;
  const pType = Math.min(0.7, 0.15 * (box - 1) + 0.1 * (L - 1));
  const pListen = canListen() && box >= 2 ? 0.15 : 0;
  const r = Math.random();
  if (r < pType) return 'type';
  if (r < pType + pListen) return 'listen';
  return Math.random() < 0.4 + 0.05 * L ? 'de-it' : 'it-de';
}
function schedule(w, ok) {
  const c = S.cards[w.id]; if (!c) return;
  c.last = Date.now();
  if (ok) { c.right++; c.box = Math.min(5, c.box + 1); c.due = startOfDay(INTERVALS[c.box]); }
  else { c.wrong++; c.box = 1; c.due = startOfDay(1); }
  save();
}

/* ================= Grammatik-Fragen ================= */
function grammarQuestion(ex, lid, idx) {
  const clean = s => s.replace(/\s*\([^)]*\)/g, '').replace(/' /g, "'").trim();
  const fill = (q, a) => q.replace('___', a + ' ').replace(/' /g, "'").replace(/\s+/g, ' ').replace(/ ([?.!,])/g, '$1');
  const base = { key: lid + '#' + idx, sentence: true, explain: ex.e };
  if (ex.t === 'c') {
    const ans = ex.o[0], gap = ex.q.includes('___');
    return { ...base, kind: 'choice', sub: ex.s || 'Wähle die richtige Lösung', prompt: ex.q, options: shuffle(ex.o), answer: ans,
      sayAfter: gap ? clean(fill(ex.q, ans)) : (/\s/.test(ans) ? ans : null),
      review: gap ? fill(ex.q, ans) : ex.q + ' → ' + ans };
  }
  if (ex.t === 't') {
    const answers = [].concat(ex.a);
    return { ...base, kind: 'type', sub: ex.s || 'Ergänze die Lücke', prompt: ex.q, hint: ex.h, answer: answers[0],
      check: v => checkAnswers(v, answers), sayAfter: clean(fill(ex.q, answers[0])), review: fill(ex.q, answers[0]) };
  }
  const answers = [].concat(ex.a);
  return { ...base, kind: 'order', sub: ex.s || 'Bilde den Satz auf Italienisch', prompt: ex.de,
    tiles: shuffle(answers[0].split(' ').concat(ex.x || [])), answer: answers[0],
    check: v => checkAnswers(v, answers), sayAfter: answers[0], review: ex.de + ' → ' + answers[0] };
}

/* ================= Quiz-Engine ================= */
let keyHandler = null;
let cleanup = () => {};
document.addEventListener('keydown', e => { if (keyHandler) keyHandler(e); });

function fmtPrompt(p) { return esc(p).replace('___', '<span class="blank">?</span>'); }

function startQuiz(opts) {
  const queue = opts.questions.slice();
  const total = queue.length;
  const first = new Map(), tries = new Map(), mistakes = [];
  const xpPer = opts.xpPer ?? 10;
  let cur = null, answered = false, xp = 0, correctFirst = 0;
  let check = () => {};
  document.body.classList.add('in-quiz');
  next();

  function progressPct() {
    const s = new Set(queue.map(q => q.key));
    if (cur && !answered) s.add(cur.key);
    return Math.round((total - s.size) / total * 100);
  }

  function next() {
    if (!queue.length) return finish();
    cur = queue.shift(); answered = false;
    render();
  }

  function render() {
    const q = cur;
    let body = `<div class="q-sub">${esc(q.sub || '')}</div>`;
    if (q.kind === 'choice') {
      body += q.listen
        ? `<div class="q-prompt center"><button class="speak big" data-say="${esc(q.say)}" aria-label="Anhören">🔊</button></div>`
        : `<div class="q-prompt ${q.sentence ? 'sentence' : ''}"><span>${fmtPrompt(q.prompt)}</span>${q.say ? `<button class="speak" data-say="${esc(q.say)}" aria-label="Anhören">🔊</button>` : ''}</div>`;
      body += `<div class="options">${q.options.map((o, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>`;
    } else if (q.kind === 'type') {
      body += `<div class="q-prompt ${q.sentence ? 'sentence' : ''}"><span>${fmtPrompt(q.prompt)}</span></div>
        ${q.hint ? `<p class="muted small">Hinweis: ${esc(q.hint)}</p>` : ''}
        <input class="answer-input" id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Antwort auf Italienisch …">
        <div class="accents">${['à', 'è', 'é', 'ì', 'ò', 'ù'].map(c => `<button class="tile small" data-acc="${c}" tabindex="-1">${c}</button>`).join('')}</div>`;
    } else {
      body += `<div class="q-prompt sentence"><span>${esc(q.prompt)}</span></div>
        <div class="order-answer" id="oa"></div>
        <div class="order-bank" id="ob">${q.tiles.map((t, i) => `<button class="tile" data-t="${i}">${esc(t)}</button>`).join('')}</div>`;
    }
    view.innerHTML = `<div class="quiz">
      <div class="quiz-head"><button class="icon-btn" id="quit" aria-label="Beenden">✕</button><div class="progress"><div style="width:${progressPct()}%"></div></div></div>
      <div class="quiz-body">${body}</div>
      <div class="quiz-foot" id="foot">${q.kind === 'choice'
        ? '<p class="muted center small" style="margin:6px 0">Wähle die richtige Antwort</p>'
        : '<button class="btn primary block" id="check">Prüfen</button>'}</div>
    </div>`;
    $('#quit').onclick = () => { keyHandler = null; go(opts.exitTo || '#/home'); };
    wireSay(view);
    if (q.autoSay) setTimeout(() => speak(q.say), 250);

    if (q.kind === 'choice') {
      const choose = i => {
        if (answered || i >= q.options.length) return;
        const ok = q.options[i] === q.answer;
        $$('.opt').forEach((b, j) => {
          b.disabled = true;
          if (q.options[j] === q.answer) b.classList.add('correct');
          else if (j === i) b.classList.add('wrong');
        });
        grade(ok);
      };
      $$('.opt').forEach(b => b.onclick = () => choose(+b.dataset.i));
      check = () => {};
      keyHandler = e => {
        if (answered) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } return; }
        if (/^[1-9]$/.test(e.key)) choose(+e.key - 1);
      };
      return;
    }

    if (q.kind === 'type') {
      const inp = $('#ans');
      setTimeout(() => inp.focus(), 50);
      $$('[data-acc]').forEach(b => b.onclick = () => {
        const s = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? s;
        inp.value = inp.value.slice(0, s) + b.dataset.acc + inp.value.slice(en);
        inp.focus(); inp.setSelectionRange(s + 1, s + 1);
      });
      check = () => {
        if (answered) return;
        if (!inp.value.trim()) { inp.focus(); return; }
        const r = q.check(inp.value);
        inp.disabled = true;
        grade(r.ok, r.note);
      };
    } else {
      const picked = [];
      const draw = () => {
        $('#oa').innerHTML = picked.map((ti, pos) => `<button class="tile" data-p="${pos}">${esc(q.tiles[ti])}</button>`).join('');
        $$('#ob .tile').forEach(b => b.classList.toggle('used', picked.includes(+b.dataset.t)));
        $$('#oa .tile').forEach(b => b.onclick = () => { if (answered) return; picked.splice(+b.dataset.p, 1); draw(); });
      };
      $$('#ob .tile').forEach(b => b.onclick = () => {
        if (answered) return;
        const t = +b.dataset.t;
        if (!picked.includes(t)) { picked.push(t); draw(); }
      });
      check = () => {
        if (answered || !picked.length) return;
        const r = q.check(picked.map(i => q.tiles[i]).join(' '));
        grade(r.ok, r.note);
      };
      q._undo = () => { if (picked.length && !answered) { picked.pop(); draw(); } };
    }
    $('#check').onclick = () => check();
    keyHandler = e => {
      if (e.key === 'Enter') { e.preventDefault(); if (answered) next(); else check(); return; }
      if (q.kind === 'order' && e.key === 'Backspace') { e.preventDefault(); q._undo(); }
    };
  }

  function grade(ok, note) {
    answered = true;
    const q = cur;
    if (!first.has(q.key)) {
      first.set(q.key, ok);
      if (ok) { correctFirst++; xp += xpPer; addXP(xpPer); } else mistakes.push(q);
      if (opts.onFirst) opts.onFirst(q, ok);
    }
    if (!ok) {
      const t = (tries.get(q.key) || 0) + 1;
      tries.set(q.key, t);
      if (t < 3) queue.splice(Math.min(queue.length, 2 + Math.floor(Math.random() * 2)), 0, q);
    }
    beep(ok);
    const say = q.word ? q.word.it : q.sayAfter;
    if (say && S.settings.sound) setTimeout(() => speak(say), 350);
    $('.progress > div').style.width = progressPct() + '%';

    let detail = '';
    if (q.word) detail = `<div class="fb-text">${ok ? '' : 'Richtig: '}<b>${esc(q.word.it)}</b> = ${esc(q.word.de)}</div>`;
    else if (!ok) detail = `<div class="fb-text">Richtig: <b>${esc(q.answer)}</b></div>`;
    const foot = $('#foot');
    foot.className = 'quiz-foot ' + (ok ? 'ok' : 'bad');
    foot.innerHTML = `<div class="fb-title">${ok ? pick(PRAISE) : 'Nicht ganz …'}</div>${detail}
      ${note ? `<div class="fb-note">${esc(note)}</div>` : ''}
      ${q.explain ? `<div class="fb-note">💡 ${esc(q.explain)}</div>` : ''}
      <button class="btn ${ok ? 'primary' : 'danger'} block" id="nextBtn">Weiter <kbd style="color:inherit;border-color:currentColor;opacity:.7">Enter</kbd></button>`;
    $('#nextBtn').onclick = () => { if (answered) next(); };
  }

  function finish() {
    keyHandler = null;
    document.body.classList.remove('in-quiz');
    if (opts.onFinish) opts.onFinish({ correctFirst, total, mistakes });
    const pct = Math.round(correctFirst / total * 100);
    view.innerHTML = `<div class="result">
      <div class="big">${pct >= 90 ? '🏆' : pct >= 60 ? '🎉' : '💪'}</div>
      <h1>${pct >= 90 ? 'Perfetto!' : pct >= 60 ? 'Ben fatto!' : 'Weiter so!'}</h1>
      <p class="muted">${correctFirst} von ${total} auf Anhieb richtig · +${xp} XP</p>
      ${mistakes.length ? `<div class="card" style="text-align:left;margin-top:20px"><h3>Das üben wir noch</h3>${mistakes.map(m => `<div class="mrow">${esc(m.review || m.answer)}</div>`).join('')}</div>` : ''}
      <div class="stack">
        ${opts.again ? '<button class="btn primary block" id="again">Nochmal</button>' : ''}
        <button class="btn block" id="done">Fertig</button>
      </div></div>`;
    if (opts.again) $('#again').onclick = opts.again;
    $('#done').onclick = () => go(opts.exitTo || '#/home');
    keyHandler = e => { if (e.key === 'Enter') { e.preventDefault(); go(opts.exitTo || '#/home'); } };
  }
}

/* ================= Ansichten ================= */
function wordOfDay() {
  const n = Math.floor(startOfDay(0) / DAY);
  const pool = VOCAB.filter(w => w.lvl === S.settings.level);
  const list = pool.length ? pool : VOCAB;
  return list[(n * 7919) % list.length];
}

function viewHome() {
  const goal = S.settings.goal, xt = S.xpByDay[today()] || 0, pct = Math.min(100, Math.round(xt / goal * 100));
  const due = dueCards().length, learned = learnedCount();
  const L = S.settings.level;
  const unseen = VOCAB.filter(w => !S.cards[w.id] && w.lvl <= L).length;
  const nextLesson = GRAMMAR.find(l => !S.lessons[l.id] && l.level <= L) || GRAMMAR.find(l => !S.lessons[l.id]);
  const lessonIdx = nextLesson ? GRAMMAR.indexOf(nextLesson) : -1;
  const w = wordOfDay();
  const h = new Date().getHours();
  const greet = h < 11 ? 'Buongiorno!' : h < 18 ? 'Ciao!' : 'Buonasera!';
  const sub = learned === 0 ? 'Willkommen! Starte mit deinen ersten Wörtern.'
    : xt >= goal ? 'Tagesziel geschafft – bravissimo! 🎯' : `Noch ${goal - xt} XP bis zum Tagesziel.`;

  view.innerHTML = `
    <section class="hero">
      <div><h1>${greet}</h1><p class="muted">${sub}</p></div>
      <div class="ring" style="--p:${pct}"><div><span><b>${xt}</b>von ${goal} XP</span></div></div>
    </section>
    <div class="stat-row">
      <div class="stat"><b>🔥 ${currentStreak()}</b><span>Tage in Folge</span></div>
      <div class="stat"><b>⭐ ${level()}</b><span>Level</span></div>
      <div class="stat"><b>📚 ${learned}</b><span>Wörter</span></div>
    </div>
    ${levelPicker()}
    <div class="stack" style="margin-top:12px">
      ${learned ? `<a class="action ${due ? 'primary' : ''}" href="#/review">
        <span class="emoji">🔁</span><span class="txt"><b>Wiederholen</b><span>${due ? `${due} ${due === 1 ? 'Wort ist' : 'Wörter sind'} fällig` : 'Heute nichts fällig – freies Üben'}</span></span>
        ${due ? `<span class="badge">${due}</span>` : ''}</a>` : ''}
      <a class="action ${!due ? 'primary' : ''}" href="#/learn/mix">
        <span class="emoji">✨</span><span class="txt"><b>Neue Wörter lernen</b><span>Gemischt aus allen Themen · ${unseen} neue bis Stufe ${L}</span></span></a>
      ${lessonIdx >= 0 ? `<a class="action" href="#/lesson/${GRAMMAR[lessonIdx].id}">
        <span class="emoji">📖</span><span class="txt"><b>Grammatik</b><span>${esc(GRAMMAR[lessonIdx].title)} · Stufe ${GRAMMAR[lessonIdx].level}</span></span></a>` : ''}
      <a class="action" href="#/mix"><span class="emoji">🎲</span><span class="txt"><b>Grammatik-Training</b><span>Gemischte Übungen passend zu Stufe ${L}</span></span></a>
      ${TEXTS.length ? `<a class="action" href="#/read/random"><span class="emoji">📰</span><span class="txt"><b>Textverständnis</b><span>Kurzen Text lesen und Fragen beantworten</span></span></a>` : ''}
      <a class="action" href="#/games"><span class="emoji">🎮</span><span class="txt"><b>Spielen</b><span>Paare finden · Blitz-Runde</span></span></a>
    </div>
    <h2>Parola del giorno</h2>
    <div class="card row">
      <div class="grow"><div style="font-size:24px;font-weight:800">${esc(w.it)}</div><div class="muted">${esc(w.de)}</div></div>
      <button class="speak" data-say="${esc(w.it)}" aria-label="Anhören">🔊</button>
    </div>`;
  wireSay(view);
  wireLevelPicker(viewHome);
}

function boxDots(w) {
  const c = S.cards[w.id];
  if (!c) return '<span class="muted">neu</span>';
  return '●'.repeat(c.box) + '<span style="opacity:.25">' + '●'.repeat(5 - c.box) + '</span>';
}

function viewVocab() {
  const L = S.settings.level;
  view.innerHTML = `<h1>Vokabeln</h1>
    <p class="muted">${learnedCount()} von ${VOCAB.length} Wörtern gelernt. Die Zahl im Kreis ist die Schwierigkeitsstufe, die Punkte zeigen, wie sicher du ein Wort kannst.</p>
    ${levelPicker()}
    <div class="stack" style="margin-top:12px">
      <a class="action primary" href="#/learn/mix"><span class="emoji">✨</span><span class="txt"><b>Gemischt lernen</b><span>Neue Wörter aus allen Themen, passend zu Stufe ${L}</span></span></a>
      ${learnedCount() ? `<a class="action" href="#/practice/all"><span class="emoji">🎯</span><span class="txt"><b>Gemischt üben</b><span>Gelernte Wörter, Schwerpunkt auf Stufe ${L} und Schwächen</span></span></a>` : ''}
      ${VOCAB_CATEGORIES.map(c => {
        const n = c.words.length, l = c.words.filter(w => S.cards[w.id]).length, m = c.words.filter(w => (S.cards[w.id]?.box || 0) >= 4).length;
        const byLvl = [1, 2, 3, 4, 5].map(k => c.words.filter(w => w.lvl === k).length);
        return `<div class="card">
          <div class="row"><span class="cat-ic">${c.icon}</span><div class="grow"><h3>${esc(c.name)}</h3>
            <div class="muted small">${l}/${n} gelernt · ${m} gemeistert</div></div></div>
          <div class="progress" style="margin:12px 0 6px"><div style="width:${l / n * 100}%"></div></div>
          <div class="muted small" style="margin-bottom:10px">${byLvl.map((k, i) => k ? `${lvlBadge(i + 1)} ${k}` : '').join(' &nbsp; ')}</div>
          <div class="row">
            ${l < n ? `<a class="btn primary small" href="#/learn/${c.id}">Lernen</a>` : ''}
            ${l ? `<a class="btn small" href="#/practice/${c.id}">Üben</a>` : ''}
          </div>
          <details data-cat="${c.id}"><summary>Wortliste anzeigen</summary><div class="wl"></div></details>
        </div>`;
      }).join('')}
    </div>`;
  // Wortlisten erst beim Aufklappen erzeugen (über 1000 Wörter)
  $$('details[data-cat]').forEach(d => d.addEventListener('toggle', () => {
    const box = $('.wl', d);
    if (!d.open || box.childElementCount) return;
    box.innerHTML = CAT[d.dataset.cat].words.map(w => `<div class="wl-row">${lvlBadge(w.lvl)}<span class="dots">${boxDots(w)}</span><b>${esc(w.it)}</b><span class="muted">${esc(w.de)}</span><button class="speak sm" data-say="${esc(w.it)}" aria-label="Anhören">🔊</button></div>`).join('');
    wireSay(box);
  }));
  wireLevelPicker(viewVocab);
}

function learnCategory(catId) {
  const mix = catId === 'mix';
  const cat = mix ? { id: 'mix', name: 'Gemischt', words: VOCAB } : CAT[catId];
  if (!cat) return go('#/vocab');
  const words = weightedSample(cat.words.filter(w => !S.cards[w.id]), S.settings.newPerSession, w => levelWeight(w.lvl), w => w.lvl)
    .sort((a, b) => a.lvl - b.lvl);
  if (!words.length) {
    view.innerHTML = `<div class="result"><div class="big">✅</div><h1>Alles gelernt!</h1>
      <p class="muted">Du kennst alle Wörter aus „${esc(cat.name)}“.</p>
      <div class="stack"><a class="btn primary block" href="#/practice/${mix ? 'all' : cat.id}">Üben</a><a class="btn block" href="#/vocab">Zur Übersicht</a></div></div>`;
    return;
  }
  let i = 0;
  document.body.classList.add('in-quiz');

  function show() {
    const w = words[i];
    view.innerHTML = `<div class="quiz">
      <div class="quiz-head"><button class="icon-btn" id="quit" aria-label="Beenden">✕</button>
        <div class="progress"><div style="width:${i / words.length * 100}%"></div></div><span class="muted small">${i + 1}/${words.length}</span></div>
      <div class="quiz-body">
        <div class="q-sub">Neues Wort · ${esc(mix ? CAT[w.cat].name : cat.name)} · Stufe ${w.lvl}</div>
        <div class="card flash">
          <div class="it">${esc(w.it)}</div><div class="de">${esc(w.de)}</div>
          <button class="speak big" data-say="${esc(w.it)}" style="margin-top:22px" aria-label="Anhören">🔊</button>
        </div>
        <p class="muted center small">Sprich das Wort laut nach – das hilft beim Merken.</p>
      </div>
      <div class="quiz-foot"><div class="row">
        ${i > 0 ? '<button class="btn" id="prev">← Zurück</button>' : ''}
        <button class="btn primary" id="nxt" style="flex:1">${i < words.length - 1 ? 'Weiter →' : 'Jetzt üben! 🎯'}</button>
      </div></div></div>`;
    wireSay(view);
    $('#quit').onclick = () => { keyHandler = null; go('#/vocab'); };
    $('#nxt').onclick = forward;
    if (i > 0) $('#prev').onclick = back;
    if (S.settings.sound) setTimeout(() => speak(w.it), 200);
  }
  function forward() { if (i < words.length - 1) { i++; show(); } else startLearnQuiz(); }
  function back() { if (i > 0) { i--; show(); } }
  keyHandler = e => {
    if (e.key === 'Enter' || e.key === 'ArrowRight') { e.preventDefault(); forward(); }
    else if (e.key === 'ArrowLeft') back();
    else if (e.key === ' ') { e.preventDefault(); speak(words[i].it); }
  };

  function startLearnQuiz() {
    words.forEach(w => { S.cards[w.id] = { box: 1, due: startOfDay(1), right: 0, wrong: 0, last: Date.now(), added: today() }; });
    save();
    // Erst erkennen (IT→DE), dann aktiv erinnern (DE→IT)
    const qs = shuffle(words.map(w => vq(w, 'it-de'))).concat(shuffle(words.map(w => vq(w, 'de-it'))));
    startQuiz({
      questions: qs, xpPer: 5, exitTo: '#/vocab',
      onFirst: (q, ok) => {
        const c = S.cards[q.word.id];
        if (ok) c.right++; else { c.wrong++; c.due = Date.now(); }
        save();
      },
      again: () => learnCategory(catId),
    });
  }
  show();
}

function nextDueText() {
  const dues = Object.entries(S.cards).filter(([id]) => WORD[id]).map(([, c]) => c.due);
  if (!dues.length) return 'Lerne zuerst ein paar neue Wörter.';
  const min = Math.min(...dues);
  const days = Math.round((min - startOfDay(0)) / DAY);
  const count = dues.filter(d => Math.round((d - startOfDay(0)) / DAY) === days).length;
  const when = days <= 1 ? 'morgen' : days === 2 ? 'übermorgen' : `in ${days} Tagen`;
  return `Nächste Wiederholung ${when} (${count} ${count === 1 ? 'Wort' : 'Wörter'}).`;
}

function startReview() {
  const due = dueCards().slice(0, 20);
  if (!due.length) {
    view.innerHTML = `<div class="result"><div class="big">🌿</div><h1>Alles wiederholt!</h1>
      <p class="muted">${nextDueText()}</p>
      <div class="stack">
        ${learnedCount() ? '<a class="btn primary block" href="#/practice/all">Trotzdem üben</a>' : ''}
        <a class="btn block" href="#/vocab">Neue Wörter lernen</a>
      </div></div>`;
    return;
  }
  startQuiz({
    questions: due.map(w => vq(w, modeFor(S.cards[w.id].box))),
    exitTo: '#/home', onFirst: (q, ok) => schedule(q.word, ok), again: startReview,
  });
}

function startPractice(catId) {
  const pool = VOCAB.filter(w => S.cards[w.id] && (catId === 'all' || w.cat === catId));
  if (!pool.length) return go('#/vocab');
  // Schwache Wörter und die gewählte Stufe kommen öfter dran, leichte ab und zu auch
  const weak = w => { const c = S.cards[w.id]; return (c.wrong + 1) / (c.right + 1) / c.box; };
  const words = weightedSample(pool, 12, w => (levelWeight(w.lvl) || 0.3) * (0.5 + weak(w)), w => w.lvl);
  startQuiz({
    questions: shuffle(words).map(w => vq(w, modeFor(Math.max(2, S.cards[w.id].box)))), xpPer: 5,
    exitTo: catId === 'all' ? '#/home' : '#/vocab',
    onFirst: (q, ok) => {
      const c = S.cards[q.word.id];
      if (ok) c.right++; else { c.wrong++; c.box = Math.max(1, c.box - 1); c.due = Math.min(c.due, startOfDay(1)); }
      save();
    },
    again: () => startPractice(catId),
  });
}

/* ---------- Grammatik ---------- */
function stars(p) { const n = p >= 90 ? 3 : p >= 70 ? 2 : p >= 40 ? 1 : 0; return '★'.repeat(n) + '☆'.repeat(3 - n); }

function viewGrammar() {
  const L = S.settings.level;
  view.innerHTML = `<h1>Grammatik</h1><p class="muted">Kurz erklärt, dann geübt. Sterne zeigen dein bestes Ergebnis.</p>
    ${levelPicker()}
    <div class="stack" style="margin-top:12px">
      <a class="action primary" href="#/mix"><span class="emoji">🎲</span><span class="txt"><b>Grammatik-Training</b>
        <span>12 gemischte Aufgaben – vor allem Stufe ${L}, dazu leichtere zur Wiederholung</span></span></a>
    </div>
    ${[1, 2, 3, 4, 5].map(k => {
      const ls = GRAMMAR.filter(l => l.level === k);
      if (!ls.length) return '';
      return `<h2>${lvlBadge(k)} Stufe ${k} · ${LEVELS[k].name} <span class="muted small">(${LEVELS[k].cefr})</span>${k === L ? ' <span class="tag">deine Stufe</span>' : ''}</h2>
        <div class="stack">${ls.map(l => {
          const r = S.lessons[l.id];
          return `<a class="action" href="#/lesson/${l.id}"><span class="emoji">${l.icon}</span>
            <span class="txt"><b>${esc(l.title)}</b><span>${esc(l.summary)}</span></span>
            ${r ? `<span class="stars">${stars(r.best)}</span>` : '<span class="tag">Neu</span>'}</a>`;
        }).join('')}</div>`;
    }).join('')}`;
  wireLevelPicker(viewGrammar);
}

function viewLesson(id) {
  const l = LESSON[id];
  if (!l) return go('#/grammar');
  const idx = GRAMMAR.indexOf(l);
  view.innerHTML = `<a class="back" href="#/grammar">← Grammatik</a>
    <h1>${l.icon} ${esc(l.title)}</h1>
    <p class="muted">${lvlBadge(l.level)} Stufe ${l.level} · ${LEVELS[l.level].name}</p>
    <div class="card lesson">${l.html}<p class="muted small">Tipp: Grüne Wörter antippen, um sie anzuhören.</p></div>
    <div class="stack" style="margin-top:16px">
      <a class="btn primary block" href="#/lessonquiz/${l.id}">Übungen starten (${Math.min(12, l.ex.length)} von ${l.ex.length})</a>
      ${GRAMMAR[idx + 1] ? `<a class="btn block" href="#/lesson/${GRAMMAR[idx + 1].id}">Nächste Lektion →</a>` : ''}
    </div>`;
  $$('.lesson i').forEach(el => el.onclick = () => speak(el.textContent));
}

function startLessonQuiz(id) {
  const l = LESSON[id];
  if (!l) return go('#/grammar');
  // Aus der Lektion 12 Aufgaben ziehen – gewichtet nach gewählter Stufe, aber alle Stufen der Lektion möglich
  const idx = weightedSample(l.ex.map((ex, i) => i), Math.min(12, l.ex.length), i => levelWeight(l.ex[i].lvl) || 0.4, i => l.ex[i].lvl);
  startQuiz({
    questions: shuffle(idx.map(i => grammarQuestion(l.ex[i], l.id, i))),
    exitTo: '#/grammar',
    onFinish: ({ correctFirst, total }) => {
      const pct = Math.round(correctFirst / total * 100);
      const prev = S.lessons[id];
      S.lessons[id] = { best: Math.max(pct, prev ? prev.best : 0), last: today() };
      save();
    },
    again: () => startLessonQuiz(id),
  });
}

function startGrammarMix() {
  // Alle Aufgaben aller Lektionen, gewichtet nach Stufe; bereits bearbeitete Lektionen etwas häufiger
  const all = GRAMMAR.flatMap(l => l.ex.map((ex, i) => ({ l, ex, i })));
  const chosen = weightedSample(all, 12, o => levelWeight(o.ex.lvl) * (S.lessons[o.l.id] ? 1.5 : 1), o => o.ex.lvl);
  startQuiz({
    questions: shuffle(chosen.map(o => ({ ...grammarQuestion(o.ex, o.l.id, o.i), sub: (o.ex.s || o.l.title) + ' · Stufe ' + o.ex.lvl }))),
    exitTo: '#/grammar', again: startGrammarMix,
  });
}

/* ---------- Spiele ---------- */
function gamePool() {
  // Gelernte Wörter, gewichtet nach Stufe; bei wenigen gelernten auch neue Wörter der eigenen Stufe
  const learned = VOCAB.filter(w => S.cards[w.id]);
  const lw = w => levelWeight(w.lvl) || 0.3;
  if (learned.length >= 12) return weightedSample(learned, 40, lw, w => w.lvl);
  return learned.concat(weightedSample(VOCAB.filter(w => !S.cards[w.id]), 30, w => levelWeight(w.lvl), w => w.lvl));
}

function viewGames() {
  const few = VOCAB.filter(w => S.cards[w.id]).length < 12;
  view.innerHTML = `<h1>Spiele</h1>
    <p class="muted">${few ? 'Du hast noch wenige Wörter gelernt – die Spiele nutzen deshalb auch neue Wörter deiner Stufe.' : 'Die Spiele nutzen deine gelernten Wörter, mit Schwerpunkt auf deiner Stufe.'}</p>
    ${levelPicker()}
    <div class="stack" style="margin-top:12px">
      <a class="action" href="#/match"><span class="emoji">🧩</span><span class="txt"><b>Paare finden</b>
        <span>Ordne 6 Wörter so schnell wie möglich zu${S.games.match ? ` · Bestzeit ${S.games.match.toFixed(1)} s` : ''}</span></span></a>
      <a class="action" href="#/blitz"><span class="emoji">⚡</span><span class="txt"><b>Blitz-Runde</b>
        <span>60 Sekunden: Stimmt die Übersetzung?${S.games.blitz ? ` · Rekord ${S.games.blitz} Punkte` : ''}</span></span></a>
    </div>`;
  wireLevelPicker(viewGames);
}

function gameResult(emoji, title, text, againFn) {
  document.body.classList.remove('in-quiz');
  keyHandler = e => { if (e.key === 'Enter') { e.preventDefault(); againFn(); } };
  view.innerHTML = `<div class="result"><div class="big">${emoji}</div><h1>${title}</h1><p class="muted">${text}</p>
    <div class="stack"><button class="btn primary block" id="again">Nochmal</button><a class="btn block" href="#/games">Zurück zu den Spielen</a></div></div>`;
  $('#again').onclick = againFn;
}

function startMatch() {
  const words = [];
  for (const w of shuffle(gamePool())) {
    if (words.length >= 6) break;
    if (!words.some(x => overlaps(x, w))) words.push(w);
  }
  const L = shuffle(words), R = shuffle(words);
  let selL = null, selR = null, done = 0, errors = 0;
  const t0 = Date.now();
  document.body.classList.add('in-quiz');
  view.innerHTML = `<div class="quiz">
    <div class="quiz-head"><button class="icon-btn" id="quit" aria-label="Beenden">✕</button>
      <div class="progress"><div id="mp" style="width:0%"></div></div><span class="timer" id="timer">0.0 s</span></div>
    <div class="quiz-body"><div class="q-sub">Finde die Paare – erst links, dann rechts tippen</div>
      <div class="match-grid">
        <div class="stack">${L.map(w => `<button class="tile" data-side="L" data-id="${esc(w.id)}">${esc(w.it)}</button>`).join('')}</div>
        <div class="stack">${R.map(w => `<button class="tile" data-side="R" data-id="${esc(w.id)}">${esc(w.de)}</button>`).join('')}</div>
      </div></div></div>`;
  const iv = setInterval(() => { const el = $('#timer'); if (el) el.textContent = ((Date.now() - t0) / 1000).toFixed(1) + ' s'; }, 100);
  cleanup = () => clearInterval(iv);
  $('#quit').onclick = () => go('#/games');

  $$('.tile[data-side]').forEach(b => b.onclick = () => {
    if (b.dataset.side === 'L') {
      if (selL) selL.classList.remove('sel');
      selL = b;
      if (S.settings.sound) speak(WORD[b.dataset.id].it);
    } else {
      if (selR) selR.classList.remove('sel');
      selR = b;
    }
    b.classList.add('sel');
    if (!selL || !selR) return;
    const a = selL, c = selR;
    selL = selR = null;
    a.classList.remove('sel'); c.classList.remove('sel');
    if (a.dataset.id === c.dataset.id) {
      a.classList.add('done'); c.classList.add('done');
      beep(true); done++;
      $('#mp').style.width = done / words.length * 100 + '%';
      if (done === words.length) finishMatch();
    } else {
      errors++; beep(false);
      [a, c].forEach(x => { x.classList.add('err'); setTimeout(() => x.classList.remove('err'), 400); });
    }
  });

  function finishMatch() {
    clearInterval(iv);
    const time = (Date.now() - t0) / 1000 + errors * 2;
    const best = S.games.match;
    const isBest = !best || time < best;
    if (isBest) S.games.match = time;
    addXP(errors === 0 ? 15 : 10);
    save();
    setTimeout(() => gameResult(isBest ? '🏆' : '🧩', isBest ? 'Neue Bestzeit!' : 'Geschafft!',
      `${time.toFixed(1)} Sekunden${errors ? ` (inkl. ${errors * 2} s Strafzeit für ${errors} ${errors === 1 ? 'Fehler' : 'Fehler'})` : ' – ohne Fehler!'}
      ${!isBest ? `<br>Bestzeit: ${best.toFixed(1)} s` : ''}`, startMatch), 400);
  }
}

function startBlitz() {
  const pool = gamePool();
  const DURATION = 60;
  let score = 0, mistakes = 0, truth = false, over = false;
  document.body.classList.add('in-quiz');
  view.innerHTML = `<div class="quiz">
    <div class="quiz-head"><button class="icon-btn" id="quit" aria-label="Beenden">✕</button>
      <div class="progress"><div id="bp" style="width:100%;transition:none"></div></div><span class="timer" id="bt">${DURATION} s</span></div>
    <div class="quiz-body"><div class="q-sub center" style="display:flex">Stimmt die Übersetzung?</div>
      <div class="card blitz-card" id="bc"><div class="it" id="bit"></div><div class="eq">=</div><div class="de" id="bde"></div></div>
      <div class="center score" style="display:flex">Punkte:&nbsp;<b id="bs">0</b></div></div>
    <div class="quiz-foot"><div class="row">
      <button class="btn danger" id="no" style="flex:1">✗ Falsch <kbd style="color:inherit;border-color:currentColor">←</kbd></button>
      <button class="btn primary" id="yes" style="flex:1">✓ Richtig <kbd style="color:inherit;border-color:currentColor">→</kbd></button>
    </div></div></div>`;

  function round() {
    const cur = pick(pool);
    truth = Math.random() < 0.5;
    let shown = cur;
    if (!truth) {
      const sameCat = VOCAB.filter(x => x.cat === cur.cat && !overlaps(x, cur));
      shown = pick(sameCat.length ? sameCat : VOCAB.filter(x => !overlaps(x, cur)));
    }
    $('#bit').textContent = cur.it;
    $('#bde').textContent = shown.de;
  }
  function answer(yes) {
    if (over) return;
    const ok = yes === truth;
    if (ok) score++; else mistakes++;
    beep(ok);
    $('#bs').textContent = score;
    const bc = $('#bc');
    bc.classList.remove('flash-ok', 'flash-bad'); void bc.offsetWidth;
    bc.classList.add(ok ? 'flash-ok' : 'flash-bad');
    round();
  }
  const t0 = Date.now();
  const iv = setInterval(() => {
    const left = DURATION * 1000 - (Date.now() - t0);
    const bt = $('#bt'), bp = $('#bp');
    if (bt) bt.textContent = Math.max(0, Math.ceil(left / 1000)) + ' s';
    if (bp) bp.style.width = Math.max(0, left / (DURATION * 10)) + '%';
    if (left <= 0) end();
  }, 100);
  cleanup = () => clearInterval(iv);
  $('#quit').onclick = () => go('#/games');
  $('#yes').onclick = () => answer(true);
  $('#no').onclick = () => answer(false);
  keyHandler = e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); answer(true); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); answer(false); }
  };
  round();

  function end() {
    if (over) return;
    over = true; clearInterval(iv); keyHandler = null;
    const isBest = score > (S.games.blitz || 0);
    const prevBest = S.games.blitz || 0;
    if (isBest) S.games.blitz = score;
    addXP(score * 2);
    save();
    gameResult(isBest ? '🏆' : '⚡', isBest ? 'Neuer Rekord!' : 'Zeit ist um!',
      `${score} Punkte · ${mistakes} Fehler · +${score * 2} XP${!isBest && prevBest ? `<br>Rekord: ${prevBest} Punkte` : ''}`, startBlitz);
  }
}

/* ---------- Textverständnis ---------- */
// Kleines Nachschlage-Wörterbuch aus allen Vokabeln (ohne Artikel)
const DICT = new Map();
VOCAB.forEach(w => {
  const k = stripArticle(norm(w.it));
  if (!DICT.has(k)) DICT.set(k, w.it + ' = ' + w.de);
});
function lookupWord(raw, glossary) {
  let t = norm(raw).replace(/^[«"“(]+|[»"”)]+$/g, '');
  if (!t) return null;
  const gl = new Map((glossary || []).map(([it, de]) => [stripArticle(norm(it)), it + ' = ' + de]));
  const cands = [t];
  if (t.includes("'")) cands.push(t.split("'").pop());           // l'acqua, dell'anno
  for (const c of cands.slice()) {                                  // einfache Endungs-Varianten
    if (/che$/.test(c)) cands.push(c.replace(/che$/, 'ca'));
    if (/ghe$/.test(c)) cands.push(c.replace(/ghe$/, 'ga'));
    if (/chi$/.test(c)) cands.push(c.replace(/chi$/, 'co'));
    if (/i$/.test(c)) cands.push(c.replace(/i$/, 'o'), c.replace(/i$/, 'e'));
    if (/e$/.test(c)) cands.push(c.replace(/e$/, 'a'), c.replace(/e$/, 'o'));
    if (/a$/.test(c)) cands.push(c.replace(/a$/, 'o'));
  }
  for (const c of cands) { if (gl.has(c)) return gl.get(c); if (DICT.has(c)) return DICT.get(c); }
  return null;
}

function viewReading() {
  const L = S.settings.level;
  const R = S.reading || {};
  view.innerHTML = `<h1>Textverständnis</h1>
    <p class="muted">Lies einen kurzen Text und beantworte die Fragen. Unbekannte Wörter kannst du antippen.</p>
    ${levelPicker()}
    <div class="stack" style="margin-top:12px">
      <a class="action primary" href="#/read/random"><span class="emoji">🎲</span><span class="txt"><b>Text auf meiner Stufe</b>
        <span>Zufällig, meist Stufe ${L}, manchmal leichter – ungelesene zuerst</span></span></a>
    </div>
    ${[1, 2, 3, 4, 5].map(k => {
      const ts = TEXTS.filter(t => t.level === k);
      if (!ts.length) return '';
      return `<h2>${lvlBadge(k)} Stufe ${k} · ${LEVELS[k].name}${k === L ? ' <span class="tag">deine Stufe</span>' : ''}</h2>
        <div class="stack">${ts.map(t => {
          const r = R[t.id];
          return `<a class="action" href="#/read/${t.id}"><span class="emoji">${/Originaltext/.test(t.source) ? '📰' : '📚'}</span>
            <span class="txt"><b>${esc(t.title)}</b><span>${esc(t.source)}</span></span>
            ${r ? `<span class="stars">${r.best === r.total ? '✓' : r.best + '/' + r.total}</span>` : '<span class="tag">Neu</span>'}</a>`;
        }).join('')}</div>`;
    }).join('')}`;
  wireLevelPicker(viewReading);
}

function readText(id) {
  let t = TEXT[id];
  if (id === 'random' || !t) {
    if (!TEXTS.length) return go('#/home');
    const R = S.reading || {};
    t = weightedSample(TEXTS, 1, x => levelWeight(x.level) * (R[x.id] ? 0.15 : 1), x => x.level)[0];
  }
  const answers = new Array(t.questions.length).fill(null);
  const qs = t.questions.map(q => ({ ...q, opts: shuffle(q.o) }));
  const words = s => esc(s).split(/(\s+)/).map(p => /\S/.test(p) ? `<span class="w">${p}</span>` : p).join('');
  const paras = t.text.trim().split(/\n\s*\n/).map(p => `<p>${words(p.replace(/\s*\n\s*/g, ' '))}</p>`).join('');

  view.innerHTML = `<a class="back" href="#/reading">← Alle Texte</a>
    <h1>${esc(t.title)}</h1>
    <p class="muted small">${lvlBadge(t.level)} Stufe ${t.level} · ${esc(t.source)}</p>
    <div class="card reading">
      <div class="row" style="justify-content:flex-end;margin-bottom:4px">
        <button class="btn small" id="readAloud">🔊 Vorlesen</button>
      </div>
      <div class="rtext">${paras}</div>
      ${t.glossary && t.glossary.length ? `<details><summary>Wörterhilfe (${t.glossary.length})</summary>
        ${t.glossary.map(([it, de]) => `<div class="wl-row gl"><b>${esc(it)}</b><span class="muted">${esc(de)}</span></div>`).join('')}</details>` : ''}
    </div>
    <div id="wordInfo" class="word-info" hidden></div>
    <h2>Hast du alles verstanden?</h2>
    <div class="stack" id="rq">${qs.map((q, i) => `<div class="card" data-q="${i}">
      <h3>${i + 1}. ${esc(q.q)}</h3>
      <div class="options" style="margin-top:10px">${q.opts.map((o, j) => `<button class="opt" data-j="${j}">${esc(o)}</button>`).join('')}</div>
      <div class="fb-note r-expl" hidden></div></div>`).join('')}</div>
    <div id="rdone"></div>`;

  // Vorlesen (nochmal tippen = stoppen)
  let speaking = false;
  $('#readAloud').onclick = () => {
    if (speaking) { speechSynthesis.cancel(); speaking = false; return; }
    speak(t.text.replace(/\s+/g, ' ')); speaking = true;
  };
  // Wort antippen → Übersetzung, falls bekannt
  $$('.rtext .w').forEach(el => el.onclick = () => {
    $$('.rtext .w.hl').forEach(x => x.classList.remove('hl'));
    el.classList.add('hl');
    const clean = el.textContent.replace(/[.,;:!?«»"“”()–]/g, '');
    const hit = lookupWord(clean, t.glossary);
    const info = $('#wordInfo');
    info.hidden = false;
    info.innerHTML = hit ? `🔎 ${esc(hit)}` : `🔎 <b>${esc(clean)}</b> – nicht im Wörterbuch (evtl. eine gebeugte Form)`;
    if (S.settings.sound) speak(clean);
  });

  $$('#rq [data-q]').forEach(card => {
    const i = +card.dataset.q, q = qs[i];
    $$('.opt', card).forEach(b => b.onclick = () => {
      if (answers[i] !== null) return;
      const chosen = q.opts[+b.dataset.j], ok = chosen === q.o[0];
      answers[i] = ok;
      $$('.opt', card).forEach((x, j) => {
        x.disabled = true;
        if (q.opts[j] === q.o[0]) x.classList.add('correct'); else if (x === b) x.classList.add('wrong');
      });
      beep(ok);
      if (ok) addXP(15);
      const ex = $('.r-expl', card);
      ex.hidden = false;
      ex.innerHTML = `<b style="color:var(${ok ? '--green' : '--red'})">${ok ? pick(PRAISE) : 'Leider falsch.'}</b> ${esc(q.e || '')}`;
      if (answers.every(a => a !== null)) finishReading();
    });
  });

  function finishReading() {
    const right = answers.filter(Boolean).length, total = answers.length;
    S.reading = S.reading || {};
    const prev = S.reading[t.id];
    S.reading[t.id] = { best: Math.max(right, prev ? prev.best : 0), total, last: today() };
    save();
    $('#rdone').innerHTML = `<div class="card center" style="margin-top:16px;display:block">
      <div style="font-size:40px">${right === total ? '🎉' : '📖'}</div>
      <h3>${right} von ${total} richtig</h3>
      <p class="muted small">${right === total ? 'Alles verstanden – complimenti!' : 'Lies den Text ruhig noch einmal und tippe unbekannte Wörter an.'}</p>
      <div class="stack" style="max-width:320px;margin:12px auto 0">
        <button class="btn primary block" id="nextText">Nächster Text</button>
        <a class="btn block" href="#/reading">Alle Texte</a>
      </div></div>`;
    $('#nextText').onclick = () => go('#/read/random');
    $('#rdone').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

/* ---------- Fortschritt & Einstellungen ---------- */
function viewStats() {
  const L = level(), lo = 50 * (L - 1) ** 2, hi = 50 * L ** 2;
  const cards = Object.entries(S.cards).filter(([id]) => WORD[id]).map(([, c]) => c);
  const boxes = [1, 2, 3, 4, 5].map(b => cards.filter(c => c.box === b).length);
  const maxBox = Math.max(1, ...boxes);
  const days = [...Array(7)].map((_, i) => dayOffset(i - 6));
  const xps = days.map(d => S.xpByDay[dayStr(d)] || 0);
  const maxXp = Math.max(S.settings.goal, ...xps);
  const wd = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const boxNames = ['Neu', 'Am Festigen', 'Gut', 'Sicher', 'Gemeistert'];
  const voice = itVoice ? `✓ ${esc(itVoice.name)}` : '✗ keine gefunden';
  const opt = (vals, cur, fmt = v => v) => vals.map(v => `<option value="${v}" ${v == cur ? 'selected' : ''}>${fmt(v)}</option>`).join('');

  view.innerHTML = `<h1>Fortschritt</h1>
    <div class="card" style="margin-top:12px">
      <div class="row"><b class="grow">⭐ Level ${L}</b><span class="muted small">${S.xp} / ${hi} XP</span></div>
      <div class="progress" style="margin-top:8px"><div style="width:${(S.xp - lo) / (hi - lo) * 100}%"></div></div>
    </div>
    <div class="tiles" style="margin-top:12px">
      <div class="stat"><b>🔥 ${currentStreak()}</b><span>Tage in Folge</span></div>
      <div class="stat"><b>📚 ${cards.length}</b><span>von ${VOCAB.length} Wörtern</span></div>
      <div class="stat"><b>🏅 ${boxes[3] + boxes[4]}</b><span>Wörter sicher</span></div>
      <div class="stat"><b>📖 ${Object.keys(S.lessons).filter(id => LESSON[id]).length}/${GRAMMAR.length}</b><span>Lektionen</span></div>
      <div class="stat"><b>📰 ${Object.keys(S.reading || {}).filter(id => TEXT[id]).length}/${TEXTS.length}</b><span>Texte gelesen</span></div>
      <div class="stat"><b>🎚️ ${S.settings.level}</b><span>Stufe: ${LEVELS[S.settings.level].name}</span></div>
    </div>

    <h2>Wörter je Schwierigkeitsstufe</h2>
    <div class="card">${[1, 2, 3, 4, 5].map(k => {
      const all = VOCAB.filter(w => w.lvl === k), got = all.filter(w => S.cards[w.id]).length;
      return `<div class="hbar"><span>${lvlBadge(k)} ${LEVELS[k].name}</span><div class="progress"><div style="width:${all.length ? got / all.length * 100 : 0}%"></div></div><b>${got}/${all.length}</b></div>`;
    }).join('')}</div>

    <h2>XP der letzten 7 Tage</h2>
    <div class="card"><div class="bars">${days.map((d, i) => `<div class="bar"><span>${xps[i] || ''}</span><i class="${i === 6 ? 'today' : ''}" style="height:${xps[i] / maxXp * 100}%"></i><span>${wd[d.getDay()]}</span></div>`).join('')}</div></div>

    <h2>Wie sicher sitzen deine Wörter?</h2>
    <div class="card">${boxes.map((n, i) => `<div class="hbar"><span>${boxNames[i]}</span><div class="progress"><div style="width:${n / maxBox * 100}%"></div></div><b>${n}</b></div>`).join('')}
      <p class="muted small" style="margin-bottom:0">Jedes richtig beantwortete Wort rückt eine Stufe auf und kommt seltener dran (1, 3, 7, 16, 35 Tage). Ein Fehler setzt es auf „Neu“ zurück.</p></div>

    <h2>Einstellungen</h2>
    <div class="card">
      <div class="field"><span>Schwierigkeitsstufe</span><select id="sLevel">${opt([1, 2, 3, 4, 5], S.settings.level, v => v + ' – ' + LEVELS[v].name + ' (' + LEVELS[v].cefr + ')')}</select></div>
      <div class="field"><span>Tagesziel</span><select id="sGoal">${opt([20, 50, 100, 150], S.settings.goal, v => v + ' XP')}</select></div>
      <div class="field"><span>Neue Wörter pro Runde</span><select id="sNew">${opt([5, 8, 12, 15], S.settings.newPerSession)}</select></div>
      <div class="field"><span>Ton & Aussprache</span><input type="checkbox" id="sSound" ${S.settings.sound ? 'checked' : ''}></div>
      <div class="field"><span>Sprechtempo</span><div class="row"><input type="range" id="sRate" min="0.6" max="1.2" step="0.1" value="${S.settings.rate}"><button class="speak sm" id="sTest" aria-label="Testen">🔊</button></div></div>
      <div class="field"><span>Italienische Stimme</span><span class="muted small" style="text-align:right">${voice}</span></div>
      ${itVoice ? '' : '<p class="muted small">Tipp: In Windows unter Einstellungen → Zeit und Sprache → Sprache „Italienisch“ hinzufügen (mit Sprachausgabe). In Edge/Chrome klingen die Stimmen meist am besten.</p>'}
    </div>

    <h2>Daten</h2>
    <div class="card stack">
      <p class="muted small" style="margin:0">Dein Fortschritt wird nur in diesem Browser gespeichert. Mit einer Sicherung kannst du ihn auf ein anderes Gerät übertragen.</p>
      <div class="row"><button class="btn small" id="exp">Sicherung herunterladen</button><label class="btn small">Sicherung laden<input type="file" id="imp" accept=".json,application/json" hidden></label></div>
      <button class="btn small danger" id="reset" style="align-self:flex-start">Fortschritt zurücksetzen</button>
    </div>`;

  $('#sLevel').onchange = e => { S.settings.level = +e.target.value; save(); viewStats(); };
  $('#sGoal').onchange = e => { S.settings.goal = +e.target.value; save(); updateTopbar(); };
  $('#sNew').onchange = e => { S.settings.newPerSession = +e.target.value; save(); };
  $('#sSound').onchange = e => { S.settings.sound = e.target.checked; save(); };
  $('#sRate').onchange = e => { S.settings.rate = +e.target.value; save(); };
  $('#sTest').onclick = () => speak('Ciao! Come stai? Benvenuto nel corso di italiano.');
  $('#exp').onclick = () => {
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `italiano-sicherung-${today()}.json`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $('#imp').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (!data || typeof data.cards !== 'object') throw new Error();
      localStorage.setItem(KEY, JSON.stringify(data));
      S = load(); updateTopbar(); toast('✓ Sicherung geladen'); route();
    } catch (err) { toast('Diese Datei ist keine gültige Sicherung.'); }
  };
  $('#reset').onclick = () => {
    if (!confirm('Wirklich den gesamten Fortschritt löschen? Das kann nicht rückgängig gemacht werden.')) return;
    S = defaultState(); save(); updateTopbar(); toast('Fortschritt zurückgesetzt'); route();
  };
}

/* ================= Router ================= */
const ROUTES = {
  home: viewHome, vocab: viewVocab, learn: learnCategory, review: startReview, practice: startPractice,
  grammar: viewGrammar, lesson: viewLesson, lessonquiz: startLessonQuiz, mix: startGrammarMix,
  games: viewGames, match: startMatch, blitz: startBlitz, stats: viewStats, reading: viewReading, read: readText,
};
const TAB_OF = { review: 'home', learn: 'vocab', practice: 'vocab', lesson: 'grammar', lessonquiz: 'grammar', mix: 'grammar', match: 'games', blitz: 'games', read: 'reading' };

function route() {
  cleanup(); cleanup = () => {};
  keyHandler = null;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  document.body.classList.remove('in-quiz');
  const [name, arg] = (location.hash.replace(/^#\/?/, '') || 'home').split('/');
  const fn = ROUTES[name] || viewHome;
  const tab = TAB_OF[name] || (ROUTES[name] ? name : 'home');
  $$('.tabbar a').forEach(a => a.classList.toggle('active', a.dataset.tab === tab));
  window.scrollTo(0, 0);
  fn(arg ? decodeURIComponent(arg) : undefined);
  updateTopbar();
}
window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
