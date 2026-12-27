class Page {
constructor() { this.ref = (el) => { if (this.off) { this.off(); this.off = null; } if (el) this.off = this.run(el, 0 || +location.hash.slice(1) || 0); }; }
renderVals() { return { root: this.ref }; }
/** A page of screens: the stage stands, the scroll turns the scenes. `turn(scene, before)`, `frame(time, place)`. */
pages(el, start, turn, frame) {
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let on = -1, raf = 0, seen = true;
const place = () => el.scrollTop / Math.max(1, el.clientHeight);
const look = () => { const s = Math.round(place()); if (s !== on) { const was = on; on = s; el.querySelectorAll('[data-s]').forEach((x) => { const me = +x.dataset.s === s; x.style.opacity = me ? 1 : 0; x.style.visibility = me ? 'visible' : 'hidden'; }); turn(s, was); } if (calm.matches && frame) frame(0, place()); };

// ---- One movement, one screen: the browser's own scroll is off, it either crept or flew past
const N = el.querySelectorAll('[data-s]').length, keep = (s) => Math.max(0, Math.min(N - 1, s));
let goal = start, move = 0, since = -1e9;
const go = (s, ms = 620) => {
s = keep(s); goal = s; since = performance.now(); cancelAnimationFrame(move);
el.querySelectorAll('.pages button').forEach((b, i) => { if (i === s) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
const from = el.scrollTop, way = s * el.clientHeight - from; if (calm.matches || !ms) { el.scrollTop = from + way; return; }
const step = (t) => { const x = Math.max(0, Math.min(1, (t - since) / ms)); el.scrollTop = from + way * (x < 0.5 ? 4 * x * x * x : 1 - (2 - 2 * x) ** 3 / 2); if (x < 1) move = requestAnimationFrame(step); }; move = requestAnimationFrame(step);
};
// A wheel or a touchpad. A gesture is a run of events without a pause; what flies on by inertia after the turn is not a new one.
let last = -1e9, sum = 0, spent = false, trail = 0, first = 0, even = true;
const wheel = (e) => {
if (e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
const d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? el.clientHeight : 1), a = Math.abs(d), t = performance.now(), to = Math.sign(d);
if (keep(goal + to) === goal && t - since > 900) return;
e.preventDefault();
const fresh = t - last > 160 || sum * d < 0; if (fresh) { sum = 0; first = a; even = true; if (t - since > 450) spent = false; }
if (a !== first) even = false;
if (spent && (even ? a >= 40 && t - since > 900 : t - since > 500 && a > trail * 1.8 + 10)) { spent = false; sum = 0; }
trail = fresh ? a : trail * 0.7 + a * 0.3; last = t; sum += d;
if (!spent && Math.abs(sum) >= 30) { spent = true; go(goal + to); }
};
// A finger leads the page, and it settles on the next screen or goes back.
let touch = null;
const point = (e) => { const p = e.touches[0]; return [p.clientX, p.clientY, e.timeStamp]; };
const grab = (e) => { if (e.touches.length > 1 || (turn.own && turn.own(e.target))) { touch = null; return; } const [x, y, t] = point(e); touch = { x, y, way: [[y, t]], dy: 0, top: el.scrollTop, on: false }; };
const drag = (e) => {
if (!touch || e.touches.length > 1) return; const [x, y, t] = point(e), dx = x - touch.x, dy = y - touch.y; touch.way.push([y, t]);
if (!touch.on) { if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8) { touch = null; return; } if (Math.abs(dy) < 8) return; touch.on = true; cancelAnimationFrame(move); }
if (e.cancelable) e.preventDefault(); touch.dy = dy; if (!calm.matches) el.scrollTop = Math.max(keep(goal - 1) * el.clientHeight, Math.min(keep(goal + 1) * el.clientHeight, touch.top - dy));
};
const drop = (e) => { if (!touch) return; const { on: led, dy, way } = touch; touch = null; if (!led) return;
// The speed of the last tenth of a second: a short flick turns the page, a finger that changed its mind does not.
const end = way[way.length - 1], from = way.find(([, t]) => end[1] - t <= 100), v = e.timeStamp - end[1] > 120 ? 0 : (end[0] - from[0]) / Math.max(8, end[1] - from[1]);
const flick = Math.abs(v) > 0.25 && Math.abs(dy) > 20, far = Math.abs(dy) > el.clientHeight * 0.14; go(goal + (flick ? (v * dy > 0 ? -Math.sign(dy) : 0) : far ? -Math.sign(dy) : 0), 420); };
const keys = (e) => { if (e.ctrlKey || e.metaKey || e.altKey || !seen || e.target.closest('input,textarea')) return; const s = { ArrowDown: goal + 1, PageDown: goal + 1, ArrowUp: goal - 1, PageUp: goal - 1, Home: 0, End: N - 1 }[e.key]; if (s === undefined) return; e.preventDefault(); if (keep(s) !== goal) go(s); };
const jump = (e) => { const b = e.target.closest('[data-go]'); if (b) { e.preventDefault(); const m = b.closest('details'); if (m) m.open = false; go(b.dataset.go === '+' ? goal + 1 : +b.dataset.go); } };
const doc = el.ownerDocument, hear = [[el, 'wheel', wheel, { passive: false }], [el, 'touchstart', grab, { passive: true }], [el, 'touchmove', drag, { passive: false }], [el, 'touchend', drop], [el, 'touchcancel', drop], [doc, 'keydown', keys], [el, 'click', jump]];
hear.forEach(([o, n, f, how]) => o.addEventListener(n, f, how));

const tick = (t) => { raf = requestAnimationFrame(tick); if (seen && !calm.matches && !document.hidden) frame(t, place()); };
const eye = new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; }); eye.observe(el);
el.style.setProperty('--slow', '0');
go(start, 0); look();
const wake = setTimeout(() => el.style.removeProperty('--slow'), 120);
el.addEventListener('scroll', look, { passive: true });
const size = new ResizeObserver(() => { const s = goal; if (turn.size) turn.size(); go(s, 0); turn(s, s); if (frame) frame(0, s); }); size.observe(el);
if (frame) raf = requestAnimationFrame(tick);
return () => { cancelAnimationFrame(raf); cancelAnimationFrame(move); hear.forEach(([o, n, f, how]) => o.removeEventListener(n, f, how)); clearTimeout(wake); eye.disconnect(); size.disconnect(); el.removeEventListener('scroll', look); };
}
run(el, start) {
const $ = (q) => el.querySelector(q), $$ = (q) => [...el.querySelectorAll(q)], KEYS = [{"c": "q", "a": "", "x": 16.3, "y": 39.0, "w": 32.5}, {"c": "w", "a": "", "x": 48.8, "y": 39.0, "w": 32.5}, {"c": "e", "a": "", "x": 81.3, "y": 39.0, "w": 32.5}, {"c": "r", "a": "", "x": 113.8, "y": 39.0, "w": 32.5}, {"c": "t", "a": "", "x": 146.3, "y": 39.0, "w": 32.5}, {"c": "y", "a": "", "x": 178.8, "y": 39.0, "w": 32.5}, {"c": "u", "a": "", "x": 211.3, "y": 39.0, "w": 32.5}, {"c": "ı", "a": "", "x": 243.8, "y": 39.0, "w": 32.5}, {"c": "o", "a": "", "x": 276.3, "y": 39.0, "w": 32.5}, {"c": "p", "a": "", "x": 308.8, "y": 39.0, "w": 32.5}, {"c": "ğ", "a": "", "x": 341.3, "y": 39.0, "w": 32.5}, {"c": "ü", "a": "", "x": 373.8, "y": 39.0, "w": 32.5}, {"c": "a", "a": "", "x": 17.7, "y": 93.0, "w": 35.5}, {"c": "s", "a": "", "x": 53.2, "y": 93.0, "w": 35.5}, {"c": "d", "a": "", "x": 88.6, "y": 93.0, "w": 35.5}, {"c": "f", "a": "", "x": 124.1, "y": 93.0, "w": 35.5}, {"c": "g", "a": "", "x": 159.5, "y": 93.0, "w": 35.5}, {"c": "h", "a": "", "x": 195.0, "y": 93.0, "w": 35.5}, {"c": "j", "a": "", "x": 230.5, "y": 93.0, "w": 35.5}, {"c": "k", "a": "", "x": 265.9, "y": 93.0, "w": 35.5}, {"c": "l", "a": "", "x": 301.4, "y": 93.0, "w": 35.5}, {"c": "ş", "a": "", "x": 336.8, "y": 93.0, "w": 35.5}, {"c": "i", "a": "", "x": 372.3, "y": 93.0, "w": 35.5}, {"c": "", "a": "Shift", "x": 17.7, "y": 147.0, "w": 35.5}, {"c": "z", "a": "", "x": 53.2, "y": 147.0, "w": 35.5}, {"c": "x", "a": "", "x": 88.6, "y": 147.0, "w": 35.5}, {"c": "c", "a": "", "x": 124.1, "y": 147.0, "w": 35.5}, {"c": "v", "a": "", "x": 159.5, "y": 147.0, "w": 35.5}, {"c": "b", "a": "", "x": 195.0, "y": 147.0, "w": 35.5}, {"c": "n", "a": "", "x": 230.5, "y": 147.0, "w": 35.5}, {"c": "m", "a": "", "x": 265.9, "y": 147.0, "w": 35.5}, {"c": "ö", "a": "", "x": 301.4, "y": 147.0, "w": 35.5}, {"c": "ç", "a": "", "x": 336.8, "y": 147.0, "w": 35.5}, {"c": "", "a": "Backspace", "x": 372.3, "y": 147.0, "w": 35.5}, {"c": "", "a": "Symbols", "x": 27.3, "y": 201.0, "w": 54.6}, {"c": "", "a": "Emoji", "x": 76.1, "y": 201.0, "w": 42.9}, {"c": "", "a": "Space", "x": 195.0, "y": 201.0, "w": 195.0}, {"c": ".", "a": "", "x": 314.0, "y": 201.0, "w": 42.9}, {"c": "", "a": "Enter", "x": 362.7, "y": 201.0, "w": 54.6}], FILMS = [{"ink": "#4a3522", "night": false, "still": 6.0, "keys": [[0.6, "k"], [0.9, "e"], [1.2, "d"], [1.5, "i"], [2.0, "Space"]]}, {"ink": "#121214", "night": false, "still": 3.2, "keys": [[0.6, "k"], [1.0, "u"], [1.4, "r"], [1.8, "t"], [2.4, "Space"]]}, {"ink": "#22310f", "night": false, "still": 2.0, "keys": [[1.1, "e"], [1.35, "v"], [1.6, "e"], [1.85, "t"], [2.2, "Space"]]}, {"ink": "#fff3e2", "night": true, "still": 0.3, "keys": [[0.6, "n"], [0.9, "a"], [1.2, "m"], [1.7, "Space"]]}, {"ink": "#ffffff", "night": true, "still": 0.3, "keys": [[0.6, "g"], [1.0, "e"], [1.4, "l"], [2.4, "Space"]]}], SAY = {"name": "Türkçe", "phrases": {"yols çıltım ": 1, "param yol ": 1, "ejmek akdım ": -1, "bana bal ": 1, "selsm nadılsın ": 1, "sıcak çat ": -1}, "fix": {"yols": "yola", "çıltım": "çıktım", "yol": "yok", "ejmek": "ekmek", "akdım": "aldım", "bal": "bak", "selsm": "selam", "nadılsın": "nasılsın", "çat": "çay", "teşekürler": "teşekkürler"}, "weighed": ["yol", "bal", "çat"], "swipes": ["çok", "teşekürler ", "neyse"], "friend": "Emre", "asks": "Neredesin ya?", "again": "Hâlâ evdesin, di mi?", "message": "beş dakikaya oradayım ", "lines": [["en", ["", "Five", "In five minutes", "I'll be there in five minutes."]], ["de", ["", "Fünf", "In fünf Minuten", "In fünf Minuten bin ich da."]], ["es", ["", "Cinco", "En cinco minutos", "En cinco minutos estoy ahí."]]], "known": "“{}” artık sözlükte", "forgotten": "“{}” sözlükten çıkarıldı", "lang": "tr"};
const kb = $('.kb'), plate = $('.plate'), say = $('.say'), box = $('.say>div'), caret = $('.say u'), words = $('.words'), tip = $('.tip'), pop = $('.pop'), dots = $('.dots'), ask = $('.ask span');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HAND = 0, OWN = 1, WAYS = 2, TALK = 3, HEROES = 4, NIGHT = 5;
let scene = 0, k = 1, phone = false, W = 0, H = 0, turnNo = 0, touched = 0, seen = true;

// ---- What is typed: every word is prepared, with its slips and what it becomes. No spelling is worked out here.
const FIX = SAY.fix;
// On the first screen the slips go one way only: to the right with the right hand, to the left with the left.
const SIDE = SAY.phrases;
// Every second phrase: both are words, and the word before decides. Each is typed through the engine itself up to the space, with the touch just over the border, in the wrong key.
const WEIGHED = SAY.weighed, weighs = (t) => WEIGHED.some((w) => t.includes(w));
const TEXTS = [Object.keys(SIDE), null, [SAY.swipes[1], `${SAY.swipes[0]} ${SAY.swipes[1]}`], [SAY.message], null, null];
// ---- The translation's line, as the app moves it (TranslationStrip.kt, TranslationLine.swift: the same times, curves and colours).
// Of its three effects the one with the light. The words that stay glide together, the new ones rise from below and are lit for a while, the gone ones leave upward.
const lineOf = (box, still) => {
let words = [], width = 0, was = '';
const RISE = 'cubic-bezier(.2,.9,.25,1.15)', MOVE = 'cubic-bezier(.22,1,.36,1)', LEAVE = 'cubic-bezier(.5,0,.9,.4)', DOTS = '\u0001';
box.classList.add('trans'); box.textContent = '';
const place = (w, x, glide) => { if (!still && glide && w.x !== undefined && Math.abs(w.x - x) > 0.5) { const now = new DOMMatrixReadOnly(getComputedStyle(w.e).transform).m41; w.e.animate([{ transform: `translateX(${now}px)` }, { transform: `translateX(${x}px)` }], { duration: 460, easing: MOVE }); } w.x = x; w.e.style.transform = `translateX(${x}px)`; };
const lay = (glide) => {
const size = parseFloat(getComputedStyle(box).fontSize), gap = size * 0.2475, side = Math.min(40 * size / 16, box.clientWidth * 0.06); width = box.clientWidth;
words.forEach((w) => { w.w = w.e.offsetWidth; }); const total = words.reduce((a, w) => a + w.w, 0) + gap * Math.max(0, words.length - 1), room = width - 2 * side;
let x = total <= room ? side + (room - total) / 2 : side + room - total; for (const w of words) { place(w, x, glide); x += w.w + gap; }
};
const show = (text, busy = false) => {
const next = text.split(' ').filter(Boolean); if (!next.length && busy) next.push(DOTS); const key = next.join(' '); if (key === was) { if (width !== box.clientWidth) lay(false); return; } was = key;
const old = words, n = old.length, m = next.length, c = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0)), kept = {};
for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) c[i][j] = old[i].t === next[j] ? c[i + 1][j + 1] + 1 : Math.max(c[i + 1][j], c[i][j + 1]);
const up = box.clientHeight * 0.8; let i = 0, j = 0, gone = 0, born = 0;
const leave = (w) => { if (still) return w.e.remove(); w.e.firstChild.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(${-up}px)`, opacity: 0 }], { duration: 300, delay: 30 * gone++, easing: LEAVE, fill: 'both' }).onfinish = () => w.e.remove(); };
while (i < n) { if (j < m && old[i].t === next[j]) kept[j++] = old[i++]; else if (j >= m || c[i + 1][j] >= c[i][j + 1]) leave(old[i++]); else j++; }
const wait = Object.keys(kept).length ? 120 : 0, fresh = [];
words = next.map((t, at) => { if (kept[at]) return kept[at]; const e = document.createElement('span'), b = document.createElement('b'); if (t === DOTS) { b.className = 'wait'; b.innerHTML = '<i></i><i></i><i></i>'; } else b.textContent = t; e.append(b); box.append(e); const w = { t, e }; fresh.push([w, wait + 55 * Math.min(8, born++)]); return w; });
lay(true);
if (!still) for (const [w, delay] of fresh) { const b = w.e.firstChild; b.style.setProperty('--d', `${delay}ms`); if (w.t !== DOTS) b.classList.add('new'); b.animate([{ transform: `translateY(${up}px)` }, { transform: 'none' }], { duration: 460, delay, easing: RISE, fill: 'backwards' }); b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 288, delay, fill: 'backwards' }); }
};
if (document.fonts) document.fonts.ready.then(() => lay(false));
return { show, clear: () => { was = ''; words = []; box.textContent = ''; } };
};
const line = lineOf($('.line div'), calm);
let LINES = SAY.lines[0][1], tongueNo = 0; // the languages take turns: which one, the writer chooses
let text = '', pos = 0, turnText = 0, sent = false;
const load = (t) => { text = t; pos = 0; if (SIDE[t]) hand = SIDE[t]; };
/** The next prepared letter; when the phrase is over, the next phrase. */
const next = () => { if (pos >= text.length) { act.clear(); load(TEXTS[scene][turnText++ % TEXTS[scene].length]); } if (text[pos] === ' ' && !cur) { pos++; return next(); } return text[pos++]; };
/** The word that is being typed, to its end. */
const whole = () => { if (text[pos - 1] === ' ') return; while (pos < text.length && text[pos] !== ' ') cur += text[pos++]; };
let done = [], cur = '';
const big = (c) => c.toLocaleUpperCase(SAY.lang), up1 = (w) => big(w.charAt(0)) + w.slice(1);
/** The letters that were put right. */
const mended = (raw, w) => {
const n = raw.length, m = w.length, d = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = raw[i] === w[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
const out = []; let i = 0, j = 0;
while (j < m) { if (i < n && raw[i] === w[j]) { out.push([w[j], 0]); i++; j++; } else if (i < n && d[i + 1][j] >= d[i][j + 1]) i++; else { out.push([w[j], 1]); j++; } }
return out;
};
const show = () => {
// the message is sent: its translation leaves with it
if (scene === TALK) line.show(sent ? '' : LINES[Math.min(LINES.length - 1, done.length)], !sent && !!cur);
const room = phone && scene !== TALK ? 17 : 26; let from = 0, len = cur.length;
for (let i = done.length - 1; i >= 0; i--) { len += done[i].w.length + 1; if (len > room) { from = i + 1; break; } }
let html = from ? '… ' : '';
done.slice(from).forEach((x, n) => { const first = from + n === 0, marks = x.miss && !x.i ? [...x.raw].map((c, i) => [c, c !== x.o[1][i]]) : mended(x.raw, x.w); html += marks.map(([c, on], i) => { const t = first && i === 0 ? big(c) : c; return on ? `<b${x.miss && !x.i ? ' class="miss"' : ''}>${t}</b>` : t; }).join('') + ' '; });
const w = text.slice(pos - cur.length).split(' ')[0], right = scene === HAND && !fitted && FIX[w];
html += [...cur].map((c, i) => { const t = !done.length && i === 0 ? big(c) : c; return right && right[i] !== c ? `<b class="miss">${t}</b>` : t; }).join('');
words.innerHTML = html.replace(/ $/, scene === HAND && pos >= text.length ? '' : '&nbsp;');
// The bubble grows with the words instead of jumping letter by letter.
box.style.width = `${words.offsetWidth + caret.offsetWidth + 5 + 2 * parseFloat(getComputedStyle(box).paddingLeft)}px`;
};
/** A word is over. By itself the keyboard puts it right; where the swipes are shown, it waits for one. */
const commit = () => { if (!cur) return; whole(); const o = FIX[cur] ? [cur, FIX[cur]] : [cur], i = scene === WAYS || scene === HAND && !fitted ? 0 : o.length - 1; done.push({ raw: cur, w: o[i], o, i, miss: scene === HAND && o.length > 1 }); cur = ''; };
/** What a swipe up says about a word that already stands as it was typed. */
const note = (t) => { const n = $('.note'); n.textContent = t; n.classList.remove('go'); void n.offsetWidth; n.classList.add('go'); };
const act = {
letter: (c) => { cur += c; show(); },
space: () => { commit(); show(); },
rub: () => { if (sent) return act.clear(); if (cur) { cur = cur.slice(0, -1); pos--; } show(); },
clear: () => { clearTimeout(kb.w); clearTimeout(kb.v); say.classList.remove('fork', 'lit', 'won'); done = []; cur = ''; sent = false; dots.textContent = ''; slips = []; zones.forEach((z) => z.e.classList.remove('hit', 'miss', 'grow')); move(); say.classList.remove('sent'); el.classList.remove('back'); ask.textContent = SAY.asks; show(); },
// As in the app: down is the next variant, up goes back to what was typed, and on that it learns the word or forgets it.
down: () => { commit(); const x = done[done.length - 1]; if (x && x.i < x.o.length - 1) x.w = x.o[++x.i]; show(); },
up: () => { commit(); const x = done[done.length - 1]; if (!x) return; if (x.i > 0) x.w = x.o[--x.i]; else { x.known = !x.known; note((x.known ? SAY.known : SAY.forgotten).replace('{}', x.w)); } show(); },
left: () => { if (cur) { whole(); cur = ''; } else done.pop(); show(); },
};
act.right = act.space;

// ---- Where the finger lands: a little to the side and lower, always in the same way (as `adapt.rs` learns it, row by row)
const AWAY = [8, 9.5, 10.5], LOWER = [6, 7.5, 9], TOP = 12; let hand = 1, fitted = false;
let slip = 5; const some = () => ((slip = (slip * 16807) % 2147483647) / 2147483647 - 0.5) * 7;
const rowOf = (q) => Math.min(2, Math.max(0, Math.floor((q.y - TOP) / 54)));
const meant = () => { const from = text.lastIndexOf(' ', pos - 2) + 1, at = pos - 1 - from, w = text.slice(from).split(' ')[0]; return (FIX[w] || w)[at]; };
/** Off the key `q`, towards the letter that was meant. */
const aim = (q) => { if (scene !== HAND) return [0, 0]; if (!q.c) return [hand * 22.5 + some(), some()]; const m = key(meant()) || q, r = rowOf(m); return [m === q ? hand * AWAY[r] + some() : m.x + hand * (m.w / 2 + 2.5) - q.x, LOWER[r] + some()]; };
const dot = (x, y, miss) => { const i = document.createElement('i'); i.style.left = `${x}px`; i.style.top = `${y}px`; if (miss) i.className = 'miss'; dots.append(i); while (dots.childElementCount > 18) dots.firstElementChild.remove(); };

// ---- The zones of the letters. Every key stands where it stood; only the border inside a pair moves:
// the letter that was meant grows towards the slip, and the neighbour gives it that much of its own.
const zones = KEYS.filter((q) => q.c && q.c !== '.').map((q) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); $('.zones').append(e); return { q, e, r: rowOf(q), l: q.x - q.w / 2 }; });
const GIVE = 8; let slips = [];
const sides = (z) => {
const a = [z.l + 1.5, TOP + z.r * 54 + 1.5, z.l + z.q.w - 1.5, TOP + (z.r + 1) * 54 - 1.5, 6];
if (fitted) for (const [m, q] of slips) { const right = q.x > m.x; if (z.q === m) a[right ? 2 : 0] += right ? GIVE : -GIVE; if (z.q === q) a[right ? 0 : 2] += right ? GIVE : -GIVE; }
return a;
};
const lay = (z) => { const [l, t, r, b, c] = z.at; for (const [k, v] of [['x', l], ['y', t], ['width', r - l], ['height', b - t], ['rx', c]]) z.e.setAttribute(k, v.toFixed(2)); };
/** Moves the borders to where they belong now, one pair after another. */
const move = (soft = true) => { const now = performance.now(); for (const z of zones) { const to = sides(z); if (z.to && to.every((v, i) => v === z.to[i])) continue; z.to = to; z.from = z.at || to; if (!soft || calm || !z.at) { z.at = to; z.t = 0; lay(z); } else z.t = now + Math.max(0, slips.findIndex((p) => p.includes(z.q))) * 380; } };
/** The last word stands as two, and the word before it is joined to both: the thicker the line, the likelier the word. */
const fork = (x) => {
say.classList.remove('mend'); say.classList.add('fork');
const before = up1(done.slice(0, -1).map((d) => d.w).join(' ')).split(' '), last = before.pop();
words.innerHTML = `${before.length ? `<s>${before.join(' ')}&nbsp;</s>` : ''}<em>${last}</em><svg viewBox="0 0 44 64" aria-hidden="true"><path d="M4 32C22 32 20 16 40 16"></path><path d="M4 32C22 32 20 48 40 48"></path><path class="run" d="M4 32C22 32 20 16 40 16"></path></svg><span><b>${x.o[1]}</b><i>${x.o[0]}</i></span>`;
box.style.width = `${words.offsetWidth + 2 * parseFloat(getComputedStyle(box).paddingLeft)}px`;
};
/** The usual keyboard or ours, under the same touches. */
const fit = (on, soft = true) => {
const forked = say.classList.contains('fork');
if (on && forked) return;
fitted = on; $('.pick').classList.toggle('two', on); $$('.pick button').forEach((b, i) => b.setAttribute('aria-pressed', !!i === on));
clearTimeout(kb.w); clearTimeout(kb.v); say.classList.remove('fork', 'lit', 'won');
const x = done[done.length - 1], weigh = on && soft && !calm && x && !x.i && WEIGHED.includes(x.raw), go = () => { move(soft); kb.classList.toggle('fit', on); };
const mend = () => done.forEach((x) => { x.i = on ? x.o.length - 1 : 0; x.w = x.o[x.i]; });
if (weigh) {
// the fork at once, then the word before is lit, then the choice; so it stays until the next phrase
const then = (ms, f) => { kb.v = setTimeout(f, ms); };
fork(x);
then(750, () => { say.classList.add('lit'); then(750, () => { say.classList.add('won'); then(380, () => { mend(); go(); }); }); });
return;
}
go();
kb.w = setTimeout(() => { if (scene !== HAND) return; mend(); say.classList.toggle('mend', on); show(); }, calm || !soft || forked ? 0 : 620);
};
const flow = (t) => { for (const z of zones) { if (!z.t || t < z.t) continue; const u = Math.min(1, (t - z.t) / 800), e = u < 0.5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2; z.at = z.to.map((v, i) => z.from[i] + (v - z.from[i]) * e); if (u === 1) z.t = 0; lay(z); } };
/** The finger came into `q`, and meant `m`. */
const zone = (q, m) => {
const of = (k) => zones.find((x) => x.q === k)?.e.classList; of(q)?.add(q === m ? 'hit' : 'miss');
if (q !== m) { of(m)?.add('grow'); if (!slips.some((p) => p[0] === m && p[1] === q)) slips.push([m, q]); move(); }
const now = of(fitted ? m : q); now?.add('on'); setTimeout(() => now?.remove('on'), 200);
};

// ---- The keyboard under a finger
const WAY = { down: [0, 1], up: [0, -1], left: [-1, 0], right: [1, 0] };
const key = (c) => KEYS.find((x) => x.c === c || x.a === c);
const lit = (s) => { s.classList.add('on'); setTimeout(() => s.classList.remove('on'), 130); };
const press = (at, x = at.x, y = at.y) => {
if (scene === HAND && at.c) { const m = key(meant()) || at; dot(x, y, m !== at); zone(at, m); }
if (at.c && at.c !== '.' && scene === HAND) act.letter(at.c);
else if (at.c && at.c !== '.') { pop.textContent = at.c; pop.style.left = `${Math.min(368, Math.max(22, at.x))}px`; pop.style.top = `${at.y}px`; pop.classList.add('on'); clearTimeout(pop.t); pop.t = setTimeout(() => pop.classList.remove('on'), 130); if (TEXTS[scene]) act.letter(at.c); }
else if (at.a === 'Space') { lit($('.space')); act.space(); }
};
const swipe = (way, x = 195, y = 95) => {
if (TEXTS[scene]) act[way](); blow(way);
const g = $('.gust'); g.className = 'gust'; g.style.left = `${x}px`; g.style.top = `${y}px`; void g.offsetWidth; g.className = `gust go ${way}`;
const l = $('.light'); l.className = 'light'; void l.offsetWidth; l.className = `light go ${way}`;
$$('.way').forEach((w) => w.classList.toggle('on', w.dataset.w === way)); clearTimeout(kb.t); kb.t = setTimeout(() => $$('.way').forEach((w) => w.classList.remove('on')), 1300);
};
const point = (e) => { const r = plate.getBoundingClientRect(); return [(e.clientX - r.left) * 390 / r.width, (e.clientY - r.top) * 228 / r.height]; };
let from = null;
const mine = () => { if (!touched) { act.clear(); load(''); turnText = 0; } touched = performance.now(); turnNo++; tip.style.opacity = 0; clearTimeout(el.back); el.back = setTimeout(() => { touched = 0; play(); }, 7000); };
const down = (e) => { if (scene !== OWN) mine(); from = point(e); try { kb.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); el.focus({ preventScroll: true }); };
/** Any key types the next prepared letter: a show, not a keyboard. */
const step = () => { const c = next(), q = key(c === ' ' ? 'Space' : c), o = aim(q); finger(q.x + o[0], q.y + o[1]); tip.classList.add('hit'); clearTimeout(tip.t); tip.t = setTimeout(() => { tip.classList.remove('hit'); finger(q.x + o[0], q.y + o[1], false); }, 260); press(q, q.x + o[0], q.y + o[1]); };
const any = () => { if (TEXTS[scene]) step(); else if (scene === OWN) burst(); else if (scene === HEROES) nudge(); };
const lift = (e) => {
if (!from) return; const [x, y] = point(e), dx = x - from[0], dy = y - from[1], a = from; from = null;
if (scene !== WAYS && e.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) return;
if (Math.hypot(dx, dy) > 26) return swipe(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up', a[0], a[1]);
any();
};
const type = (e) => {
if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('a,button,summary')) return;
if (e.key === 'Tab' || e.key.length > 1 && e.key !== 'Backspace' || scene === NIGHT) return;
e.preventDefault(); if (TEXTS[scene]) mine(); if (e.key === 'Backspace' && TEXTS[scene]) act.rub(); else any();
};
kb.addEventListener('pointerdown', down); kb.addEventListener('pointerup', lift); kb.addEventListener('pointercancel', () => { from = null; }); el.addEventListener('keydown', type);

// ---- Words of one's own fly out of the keyboard
const own = $$('.own b'); let flown = 0;
const fly = () => { if (flown >= own.length) return false; own[flown++].classList.add('on'); lit($('.space')); kb.classList.remove('kick'); void kb.offsetWidth; kb.classList.add('kick'); return true; };
const land = () => { flown = 0; own.forEach((b) => b.classList.remove('on')); };
const burst = () => { if (!fly()) { land(); setTimeout(fly, 200); } };

// ---- It shows everything by itself until it is touched
const wait = (ms, me) => new Promise((ok) => setTimeout(() => me === turnNo && ok(), ms));
// The finger is a spring: it speeds up and slows down by itself, and nothing on its way jumps.
const F = { x: 195, y: 210, tx: 195, ty: 210, vx: 0, vy: 0, on: false };
const finger = (x, y, on = true, jump = false) => {
if (jump || on && !F.on) { F.x = x; F.y = y; F.vx = F.vy = 0; }
F.tx = x; F.ty = y; F.on = on; tip.style.opacity = on ? 1 : 0;
};
const reach = (ms) => {
for (let left = ms; left > 0; left -= 4) { const d = Math.min(4, left), w = 0.036; F.vx += (w * w * (F.tx - F.x) - 2 * w * F.vx) * d; F.vy += (w * w * (F.ty - F.y) - 2 * w * F.vy) * d; F.x += F.vx * d; F.y += F.vy * d; }
tip.style.transform = `translate(${F.x}px, ${F.y}px)`;
};
const tap = async (c, me, ms = 150) => { const q = key(c), o = aim(q); finger(q.x + o[0], q.y + o[1]); await wait(ms * 0.62, me); tip.classList.add('hit'); press(q, q.x + o[0], q.y + o[1]); await wait(ms * 0.38, me); tip.classList.remove('hit'); };
const write = async (t, me, ms = 150) => { load(t); while (pos < text.length) { const c = next(); await tap(c === ' ' ? 'Space' : c, me, ms); } };
const slide = async (way, me) => { const [a, b] = WAY[way]; finger(195 - a * 70, 95 - b * 45, true, true); await wait(260, me); tip.classList.add('hit'); finger(195 + a * 70, 95 + b * 45); await wait(110, me); swipe(way, 195, 95); await wait(260, me); tip.classList.remove('hit'); finger(195 + a * 70, 95 + b * 45, false); };
// On a phone: that there is more below, once the screen has shown what it does.
const further = () => el.classList.add('hint');
const SHOWS = [
async (me) => { for (;;) for (const t of TEXTS[0]) { act.clear(); fit(false); hand = SIDE[t]; await wait(800, me); await write(t, me, 270); finger(195, 210, false); await wait(weighs(t) ? 1500 : 800, me); fit(true); await wait(weighs(t) ? 3400 : 2200, me); further(); await wait(weighs(t) ? 2600 : 2000, me); } },
async (me) => { for (;;) { land(); await wait(650, me); while (fly()) await wait(flown === 1 ? 520 : 230, me); await wait(1300, me); further(); await wait(2900, me); } },
async (me) => { for (;;) { act.clear(); await wait(500, me); await write(SAY.swipes[0], me, 160); await slide('right', me); await wait(900, me); await write(SAY.swipes[1], me, 165); await wait(500, me); await slide('down', me); await wait(1500, me); await slide('up', me); await wait(1500, me); await slide('down', me); await wait(1300, me); await write(SAY.swipes[2], me, 170); await wait(300, me); await slide('left', me); await wait(700, me); further(); await wait(1500, me); } },
async (me) => { for (;;) { [$('.line div').lang, LINES] = SAY.lines[tongueNo++ % SAY.lines.length]; act.clear(); await wait(900, me); await write(TEXTS[TALK][0], me, 200); finger(195, 210, false); await wait(2400, me); sent = true; say.classList.add('sent'); show(); await wait(1500, me); ask.textContent = SAY.again; el.classList.add('back'); ask.parentNode.animate([{ opacity: 0, transform: 'scale(.8)' }, { opacity: 0, transform: 'scale(.8)', offset: 0.6, easing: 'cubic-bezier(.3,1.6,.4,1)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 900 }); await wait(1400, me); further(); await wait(2600, me); } },
async (me) => { await wait(1900, me); parade(0); },
];
const END = [TEXTS[0][0], '', `${FIX[SAY.swipes[1].trim()]} `, SAY.message];
const play = () => { const me = ++turnNo; tip.classList.remove('hit'); finger(195, 210, false); dots.textContent = ''; line.clear();
if (calm) { act.clear(); land(); if (scene === OWN) own.forEach((b) => b.classList.add('on')); if (scene === HAND) { fit(true); load(END[0]); while (pos < text.length) { const c = next(), q = key(c === ' ' ? 'Space' : c), o = aim(q); press(q, q.x + o[0], q.y + o[1]); } pop.classList.remove('on'); } else for (const c of END[scene] || '') c === ' ' ? act.space() : act.letter(c); if (scene === HEROES) parade(0); return; }
if (SHOWS[scene]) SHOWS[scene](me); else act.clear(); };

// ---- The heroes: each has the screen to itself, one pushes the other out
const panels = $$('.hero'), films = $$('.hero video'), chips = $$('.chip'), head = $('.top'); let now = -1, told = 0;
films.forEach((v, i) => { v.muted = true; v.addEventListener('ended', () => { if (scene === HEROES && i === now) further(), parade((i + 1) % films.length); }); });
const parade = (n) => {
const was = now; now = n; told = 0; el.dataset.hero = n < 0 ? '' : '1';
panels.forEach((p, i) => { if (i !== n && i !== was) { p.style.transition = 'none'; p.className = 'hero'; void p.offsetWidth; p.style.transition = ''; } p.classList.toggle('on', i === n); p.classList.toggle('off', i === was && i !== n); });
films.forEach((v, i) => { if (i === n) { v.preload = 'auto'; v.currentTime = calm ? FILMS[i].still : 0; if (!calm && seen) v.play().catch(() => {}); } else setTimeout(() => i !== now && v.pause(), 700); });
if (films[n + 1]) films[n + 1].preload = 'auto';
chips.forEach((c, i) => { c.classList.toggle('on', i === n); c.setAttribute('aria-pressed', i === n); });
const ink = n < 0 ? '#ffffff' : FILMS[n].ink; head.style.color = ink; el.style.setProperty('--on', ink); head.classList.toggle('dark', n >= 0 && !FILMS[n].night);
};
/** A key: the film goes to the moment of its next letter. */
const nudge = () => { if (now < 0) return parade(0); const v = films[now], K = FILMS[now].keys, at = K.find(([s]) => s > v.currentTime + 0.05) || K[0]; told = K.indexOf(at); v.currentTime = Math.max(0, at[0] - 0.03); v.play().catch(() => {}); };
const watch = () => { if (now < 0) return; const v = films[now], K = FILMS[now].keys; chips[now].style.setProperty('--p', `${v.duration ? 100 * v.currentTime / v.duration : 0}%`); while (told < K.length && K[told][0] <= v.currentTime) { const q = key(K[told++][1]), t = panels[now].querySelector('.touch'); t.style.left = `${q.x}px`; t.style.top = `${q.y}px`; t.classList.remove('go'); void t.offsetWidth; t.classList.add('go'); } };
fit(false, false); $$('.pick button').forEach((b, i) => b.addEventListener('click', () => { if (!touched && pos < text.length) finger(195, 210, false); turnNo++; touched = performance.now(); clearTimeout(el.back); el.back = setTimeout(() => { touched = 0; play(); }, 7000); fit(!!i); }));
chips.forEach((c, i) => c.addEventListener('click', () => { turnNo++; parade(i); }));
panels.forEach((p) => p.addEventListener('click', nudge));
const eye = new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; if (now >= 0 && !calm) seen ? films[now].play().catch(() => {}) : films[now].pause(); }); eye.observe(el);

// ---- The sky: a day from the first screen to the last
const cv = $('canvas'), g = cv.getContext('2d'), skies = $$('.sky'), sun = $('.sun'), moon = $('.moon');
let seed = 23, wind = [0, 0], last = 0, dots8 = 1; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const clouds = [[0.06, 0.24, 1.2], [0.9, 0.16, 1.1], [0.93, 0.7, 1.5], [0.03, 0.8, 1.25], [0.2, 0.52, 0.62], [0.72, 0.46, 0.55], [0.5, 0.06, 0.5]].map(([x, y, z]) => ({ x, y, z }));
const stars = Array.from({ length: 90 }, () => [rnd(), rnd() * 0.75, 0.5 + rnd() * 1.1, rnd() * 6]); let gusts = [];
const blow = (way) => { const [a, b] = WAY[way]; wind = [a * 26, b * 15]; gusts = gusts.slice(-6); for (let i = 0; i < (phone ? 7 : 13); i++) gusts.push({ x: rnd(), y: rnd(), a, b, t: -i * 34, z: 0.5 + rnd() }); };
const bar = (x, y, w, h) => { g.beginPath(); g.roundRect(x, y, w, h, Math.min(w, h) / 2); g.fill(); };
const SUN = [[0.85, 0.42], [0.87, 0.5], [0.87, 0.58], [0.86, 0.66], [0.84, 0.8], [0.8, 1.25]];
const frame = (t, p) => {
const dt = Math.min(50, t - last || 16) / 16; last = t; reach(dt * 16); flow(performance.now());
skies.forEach((x, i) => { x.style.opacity = i > p + 1 ? 0 : i <= p ? 1 : 1 - (i - p); });
const i = Math.min(4, Math.floor(p)), f = Math.min(1, p - i), mid = (n) => SUN[i][n] + (SUN[i + 1][n] - SUN[i][n]) * f;
sun.style.transform = `translate(${W * mid(0)}px, ${H * (phone ? 0.42 + (mid(1) - 0.42) * 0.9 : mid(1))}px)`; const night = Math.max(0, p - 4); moon.style.opacity = night; moon.style.transform = `translateY(${(1 - night) * 80}px)`;
g.setTransform(dots8, 0, 0, dots8, 0, 0); g.clearRect(0, 0, W, H);
if (night) { for (const [x, y, r, a] of stars) { g.fillStyle = `rgba(255,255,255,${night * (0.45 + 0.4 * Math.sin(t / 900 + a))})`; g.beginPath(); g.arc(x * W, y * H, r, 0, 7); g.fill(); } }
wind[0] *= 0.95 ** dt; wind[1] *= 0.95 ** dt;
const u = phone ? 0.62 : 1, white = 0.2 - night * 0.13; g.fillStyle = `rgba(255,255,255,${white})`;
for (const c of clouds) {
c.x += (0.16 + wind[0]) * c.z * dt / Math.max(W, 700); c.y += wind[1] * c.z * dt * 0.4 / H; const m = 0.2; if (c.x > 1 + m) c.x -= 1 + 2 * m; if (c.x < -m) c.x += 1 + 2 * m;
let y = (c.y - p * 0.16 * c.z) % 1.3; if (y < -0.15) y += 1.3; const s = c.z * u * 150, x = c.x * W - s / 2, h = s * 0.115, e = wind[0] * 3; y *= H;
// on a phone the clouds pass behind the header and the words: there they are fainter
if (phone) g.fillStyle = `rgba(255,255,255,${white * Math.max(0.25, Math.min(1, (y - 170) / 80))})`;
bar(x + s * 0.27 - e * 0.4, y, s * 0.52, h); bar(x + e * 0.4, y + h * 1.42, s, h); bar(x + s * 0.09 - e * 0.2, y + h * 2.84, s * 0.86, h);
}
gusts = gusts.filter((q) => q.t < 900);
for (const q of gusts) { q.t += dt * 16; if (q.t < 0) continue; const v = q.t / 900, go = v * v * (3 - 2 * v), L = 210 * q.z * u * Math.sin(Math.PI * Math.min(1, v * 1.1)), th = 7 * q.z * u; g.fillStyle = `rgba(255,255,255,${(phone ? 0.17 : 0.32) * (1 - v)})`;
for (let n = 0; n < 3; n++) { const len = Math.max(th, L * [0.5, 1, 0.72][n]), side = (n - 1) * th * 2.5, d = (go - 0.5) * 520 * q.z * u; q.a ? bar(q.x * W + q.a * d - len / 2, q.y * H + side, len, th) : bar(q.x * W + side, q.y * H + q.b * d - len / 2, th, len); } }
watch();
};
const size = () => { W = el.clientWidth; H = el.clientHeight; phone = W < 700; dots8 = Math.min(2, devicePixelRatio || 1); cv.width = W * dots8; cv.height = H * dots8; k = phone ? W / 390 : Math.min(720 / 390, W * 0.56 / 390, H * 0.45 / 228); el.style.setProperty('--k', k); el.style.setProperty('--kh', `${228 * k}px`);
const z = phone ? 1.14 : 1.34, big = phone ? k / z : Math.min(H * 0.53 / 228, (H - 300) / 228, W * 0.9 / 390) / z; el.style.setProperty('--z', z); el.style.setProperty('--b', big); el.style.setProperty('--bh', `${228 * big * z}px`); };
const turn = (s, was) => { if (s === was && turnNo) return; scene = s; el.dataset.at = s; el.classList.remove('hint'); if (calm && s !== NIGHT) further(); touched = 0; clearTimeout(el.back); turnText = 0; load(''); land();
if (s === HEROES) films[0].preload = 'auto'; else if (now >= 0) parade(-1); $('.bar').textContent = s === NIGHT ? 'Typee' : SAY.name; play(); };
turn.size = size; size();
// Over the keyboard a finger turns the page too, but not where the swipes themselves are shown.
turn.own = (at) => scene === WAYS && kb.contains(at);
const off = this.pages(el, start, turn, frame);
return () => { turnNo++; off(); eye.disconnect(); clearTimeout(el.back); films.forEach((v) => v.pause()); el.removeEventListener('keydown', type); };
}
}
new Page().ref(document.querySelector('.site'));
