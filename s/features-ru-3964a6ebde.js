class Page {
constructor() { this.ref = (el) => { if (this.off) { this.off(); this.off = null; } if (el) this.off = this.run(el); }; }
renderVals() { return { root: this.ref }; }
run(el) {
const $$ = (q, o = el) => [...o.querySelectorAll(q)], $ = (q, o = el) => o.querySelector(q);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, off = [], SHAPES = {"full": {"w": 390, "h": 228, "keys": [["й", 17.7, 39.0, 35.5], ["ц", 53.2, 39.0, 35.5], ["у", 88.6, 39.0, 35.5], ["к", 124.1, 39.0, 35.5], ["е", 159.5, 39.0, 35.5], ["н", 195.0, 39.0, 35.5], ["г", 230.5, 39.0, 35.5], ["ш", 265.9, 39.0, 35.5], ["щ", 301.4, 39.0, 35.5], ["з", 336.8, 39.0, 35.5], ["х", 372.3, 39.0, 35.5], ["ф", 17.7, 93.0, 35.5], ["ы", 53.2, 93.0, 35.5], ["в", 88.6, 93.0, 35.5], ["а", 124.1, 93.0, 35.5], ["п", 159.5, 93.0, 35.5], ["р", 195.0, 93.0, 35.5], ["о", 230.5, 93.0, 35.5], ["л", 265.9, 93.0, 35.5], ["д", 301.4, 93.0, 35.5], ["ж", 336.8, 93.0, 35.5], ["э", 372.3, 93.0, 35.5], ["Shift", 17.7, 147.0, 35.5], ["я", 53.2, 147.0, 35.5], ["ч", 88.6, 147.0, 35.5], ["с", 124.1, 147.0, 35.5], ["м", 159.5, 147.0, 35.5], ["и", 195.0, 147.0, 35.5], ["т", 230.5, 147.0, 35.5], ["ь", 265.9, 147.0, 35.5], ["б", 301.4, 147.0, 35.5], ["ю", 336.8, 147.0, 35.5], ["Backspace", 372.3, 147.0, 35.5], ["Symbols", 27.3, 201.0, 54.6], ["Emoji", 76.1, 201.0, 42.9], ["Space", 195.0, 201.0, 195.0], [".", 314.0, 201.0, 42.9], ["Enter", 362.7, 201.0, 54.6]]}, "low": {"w": 390, "h": 193.8, "keys": [["й", 17.7, 33.2, 35.5], ["ц", 53.2, 33.2, 35.5], ["у", 88.6, 33.2, 35.5], ["к", 124.1, 33.2, 35.5], ["е", 159.5, 33.2, 35.5], ["н", 195.0, 33.2, 35.5], ["г", 230.5, 33.2, 35.5], ["ш", 265.9, 33.2, 35.5], ["щ", 301.4, 33.2, 35.5], ["з", 336.8, 33.2, 35.5], ["х", 372.3, 33.2, 35.5], ["ф", 17.7, 79.1, 35.5], ["ы", 53.2, 79.1, 35.5], ["в", 88.6, 79.1, 35.5], ["а", 124.1, 79.1, 35.5], ["п", 159.5, 79.1, 35.5], ["р", 195.0, 79.1, 35.5], ["о", 230.5, 79.1, 35.5], ["л", 265.9, 79.1, 35.5], ["д", 301.4, 79.1, 35.5], ["ж", 336.8, 79.1, 35.5], ["э", 372.3, 79.1, 35.5], ["Shift", 17.7, 125.0, 35.5], ["я", 53.2, 125.0, 35.5], ["ч", 88.6, 125.0, 35.5], ["с", 124.1, 125.0, 35.5], ["м", 159.5, 125.0, 35.5], ["и", 195.0, 125.0, 35.5], ["т", 230.5, 125.0, 35.5], ["ь", 265.9, 125.0, 35.5], ["б", 301.4, 125.0, 35.5], ["ю", 336.8, 125.0, 35.5], ["Backspace", 372.3, 125.0, 35.5], ["Symbols", 27.3, 170.9, 54.6], ["Emoji", 76.1, 170.9, 42.9], ["Space", 195.0, 170.9, 195.0], [".", 314.0, 170.9, 42.9], ["Enter", 362.7, 170.9, 54.6]]}, "left": {"w": 390, "h": 228, "keys": [["й", 14.7, 39.0, 29.4], ["ц", 44.1, 39.0, 29.4], ["у", 73.6, 39.0, 29.4], ["к", 103.0, 39.0, 29.4], ["е", 132.4, 39.0, 29.4], ["н", 161.8, 39.0, 29.4], ["г", 191.3, 39.0, 29.4], ["ш", 220.7, 39.0, 29.4], ["щ", 250.1, 39.0, 29.4], ["з", 279.6, 39.0, 29.4], ["х", 309.0, 39.0, 29.4], ["ф", 14.7, 93.0, 29.4], ["ы", 44.1, 93.0, 29.4], ["в", 73.6, 93.0, 29.4], ["а", 103.0, 93.0, 29.4], ["п", 132.4, 93.0, 29.4], ["р", 161.8, 93.0, 29.4], ["о", 191.3, 93.0, 29.4], ["л", 220.7, 93.0, 29.4], ["д", 250.1, 93.0, 29.4], ["ж", 279.6, 93.0, 29.4], ["э", 309.0, 93.0, 29.4], ["Shift", 14.7, 147.0, 29.4], ["я", 44.1, 147.0, 29.4], ["ч", 73.6, 147.0, 29.4], ["с", 103.0, 147.0, 29.4], ["м", 132.4, 147.0, 29.4], ["и", 161.8, 147.0, 29.4], ["т", 191.3, 147.0, 29.4], ["ь", 220.7, 147.0, 29.4], ["б", 250.1, 147.0, 29.4], ["ю", 279.6, 147.0, 29.4], ["Backspace", 309.0, 147.0, 29.4], ["Symbols", 22.7, 201.0, 45.3], ["Emoji", 63.1, 201.0, 35.6], ["Space", 161.8, 201.0, 161.8], [".", 260.6, 201.0, 35.6], ["Enter", 301.0, 201.0, 45.3]]}, "right": {"w": 390, "h": 228, "keys": [["й", 81.0, 39.0, 29.4], ["ц", 110.4, 39.0, 29.4], ["у", 139.9, 39.0, 29.4], ["к", 169.3, 39.0, 29.4], ["е", 198.7, 39.0, 29.4], ["н", 228.2, 39.0, 29.4], ["г", 257.6, 39.0, 29.4], ["ш", 287.0, 39.0, 29.4], ["щ", 316.4, 39.0, 29.4], ["з", 345.9, 39.0, 29.4], ["х", 375.3, 39.0, 29.4], ["ф", 81.0, 93.0, 29.4], ["ы", 110.4, 93.0, 29.4], ["в", 139.9, 93.0, 29.4], ["а", 169.3, 93.0, 29.4], ["п", 198.7, 93.0, 29.4], ["р", 228.2, 93.0, 29.4], ["о", 257.6, 93.0, 29.4], ["л", 287.0, 93.0, 29.4], ["д", 316.4, 93.0, 29.4], ["ж", 345.9, 93.0, 29.4], ["э", 375.3, 93.0, 29.4], ["Shift", 81.0, 147.0, 29.4], ["я", 110.4, 147.0, 29.4], ["ч", 139.9, 147.0, 29.4], ["с", 169.3, 147.0, 29.4], ["м", 198.7, 147.0, 29.4], ["и", 228.2, 147.0, 29.4], ["т", 257.6, 147.0, 29.4], ["ь", 287.0, 147.0, 29.4], ["б", 316.4, 147.0, 29.4], ["ю", 345.9, 147.0, 29.4], ["Backspace", 375.3, 147.0, 29.4], ["Symbols", 89.0, 201.0, 45.3], ["Emoji", 129.4, 201.0, 35.6], ["Space", 228.2, 201.0, 161.8], [".", 326.9, 201.0, 35.6], ["Enter", 367.3, 201.0, 45.3]]}, "split": {"w": 660, "h": 200, "keys": [["й", 21.6, 34.2, 43.2], ["ц", 64.8, 34.2, 43.2], ["у", 108.0, 34.2, 43.2], ["к", 151.2, 34.2, 43.2], ["е", 194.4, 34.2, 43.2], ["н", 422.4, 34.2, 43.2], ["г", 465.6, 34.2, 43.2], ["ш", 508.8, 34.2, 43.2], ["щ", 552.0, 34.2, 43.2], ["з", 595.2, 34.2, 43.2], ["х", 638.4, 34.2, 43.2], ["ф", 21.6, 81.6, 43.2], ["ы", 64.8, 81.6, 43.2], ["в", 108.0, 81.6, 43.2], ["а", 151.2, 81.6, 43.2], ["п", 194.4, 81.6, 43.2], ["р", 422.4, 81.6, 43.2], ["о", 465.6, 81.6, 43.2], ["л", 508.8, 81.6, 43.2], ["д", 552.0, 81.6, 43.2], ["ж", 595.2, 81.6, 43.2], ["э", 638.4, 81.6, 43.2], ["Shift", 21.6, 128.9, 43.2], ["я", 64.8, 128.9, 43.2], ["ч", 108.0, 128.9, 43.2], ["с", 151.2, 128.9, 43.2], ["м", 194.4, 128.9, 43.2], ["и", 422.4, 128.9, 43.2], ["т", 465.6, 128.9, 43.2], ["ь", 508.8, 128.9, 43.2], ["б", 552.0, 128.9, 43.2], ["ю", 595.2, 128.9, 43.2], ["Backspace", 638.4, 128.9, 43.2], ["Symbols", 33.3, 176.3, 66.5], ["Emoji", 92.7, 176.3, 52.3], ["Space", 178.2, 176.3, 118.8], ["Space", 481.8, 176.3, 118.8], [".", 567.3, 176.3, 52.3], ["Enter", 626.7, 176.3, 66.5]]}, "next": {"w": 390, "h": 228, "keys": [["q", 19.5, 39.0, 39.0], ["w", 58.5, 39.0, 39.0], ["e", 97.5, 39.0, 39.0], ["r", 136.5, 39.0, 39.0], ["t", 175.5, 39.0, 39.0], ["y", 214.5, 39.0, 39.0], ["u", 253.5, 39.0, 39.0], ["i", 292.5, 39.0, 39.0], ["o", 331.5, 39.0, 39.0], ["p", 370.5, 39.0, 39.0], ["a", 21.7, 93.0, 43.3], ["s", 65.0, 93.0, 43.3], ["d", 108.3, 93.0, 43.3], ["f", 151.7, 93.0, 43.3], ["g", 195.0, 93.0, 43.3], ["h", 238.3, 93.0, 43.3], ["j", 281.7, 93.0, 43.3], ["k", 325.0, 93.0, 43.3], ["l", 368.3, 93.0, 43.3], ["Shift", 21.7, 147.0, 43.3], ["z", 65.0, 147.0, 43.3], ["x", 108.3, 147.0, 43.3], ["c", 151.7, 147.0, 43.3], ["v", 195.0, 147.0, 43.3], ["b", 238.3, 147.0, 43.3], ["n", 281.7, 147.0, 43.3], ["m", 325.0, 147.0, 43.3], ["Backspace", 368.3, 147.0, 43.3], ["Symbols", 27.3, 201.0, 54.6], ["Emoji", 76.1, 201.0, 42.9], ["Space", 195.0, 201.0, 195.0], [".", 314.0, 201.0, 42.9], ["Enter", 362.7, 201.0, 54.6]]}, "yaverty": {"w": 390, "h": 228, "keys": [["я", 16.3, 39.0, 32.5], ["в", 48.8, 39.0, 32.5], ["е", 81.3, 39.0, 32.5], ["р", 113.8, 39.0, 32.5], ["т", 146.3, 39.0, 32.5], ["ы", 178.8, 39.0, 32.5], ["у", 211.3, 39.0, 32.5], ["и", 243.8, 39.0, 32.5], ["о", 276.3, 39.0, 32.5], ["п", 308.8, 39.0, 32.5], ["ш", 341.3, 39.0, 32.5], ["щ", 373.8, 39.0, 32.5], ["а", 17.7, 93.0, 35.5], ["с", 53.2, 93.0, 35.5], ["д", 88.6, 93.0, 35.5], ["ф", 124.1, 93.0, 35.5], ["г", 159.5, 93.0, 35.5], ["х", 195.0, 93.0, 35.5], ["й", 230.5, 93.0, 35.5], ["к", 265.9, 93.0, 35.5], ["л", 301.4, 93.0, 35.5], ["ч", 336.8, 93.0, 35.5], ["э", 372.3, 93.0, 35.5], ["Shift", 19.5, 147.0, 39.0], ["з", 58.5, 147.0, 39.0], ["ь", 97.5, 147.0, 39.0], ["ц", 136.5, 147.0, 39.0], ["ж", 175.5, 147.0, 39.0], ["б", 214.5, 147.0, 39.0], ["н", 253.5, 147.0, 39.0], ["м", 292.5, 147.0, 39.0], ["ю", 331.5, 147.0, 39.0], ["Backspace", 370.5, 147.0, 39.0], ["Symbols", 27.3, 201.0, 54.6], ["Emoji", 76.1, 201.0, 42.9], ["Space", 195.0, 201.0, 195.0], [".", 314.0, 201.0, 42.9], ["Enter", 362.7, 201.0, 54.6]]}, "diktor": {"w": 390, "h": 228, "keys": [["ц", 19.5, 39.0, 39.0], ["ь", 58.5, 39.0, 39.0], ["я", 97.5, 39.0, 39.0], ["з", 136.5, 39.0, 39.0], ["в", 175.5, 39.0, 39.0], ["к", 214.5, 39.0, 39.0], ["д", 253.5, 39.0, 39.0], ["ч", 292.5, 39.0, 39.0], ["ш", 331.5, 39.0, 39.0], ["щ", 370.5, 39.0, 39.0], ["у", 17.7, 93.0, 35.5], ["и", 53.2, 93.0, 35.5], ["е", 88.6, 93.0, 35.5], ["о", 124.1, 93.0, 35.5], ["а", 159.5, 93.0, 35.5], ["л", 195.0, 93.0, 35.5], ["н", 230.5, 93.0, 35.5], ["т", 265.9, 93.0, 35.5], ["с", 301.4, 93.0, 35.5], ["р", 336.8, 93.0, 35.5], ["й", 372.3, 93.0, 35.5], ["Shift", 16.3, 147.0, 32.5], ["ф", 48.8, 147.0, 32.5], ["э", 81.3, 147.0, 32.5], ["х", 113.8, 147.0, 32.5], ["ы", 146.3, 147.0, 32.5], ["ю", 178.8, 147.0, 32.5], ["б", 211.3, 147.0, 32.5], ["м", 243.8, 147.0, 32.5], ["п", 276.3, 147.0, 32.5], ["г", 308.8, 147.0, 32.5], ["ж", 341.3, 147.0, 32.5], ["Backspace", 373.8, 147.0, 32.5], ["Symbols", 27.3, 201.0, 54.6], ["Emoji", 76.1, 201.0, 42.9], ["Space", 195.0, 201.0, 195.0], [".", 314.0, 201.0, 42.9], ["Enter", 362.7, 201.0, 54.6]]}}, WAYS = [{"path": [[70, 93], [250, 93]], "say": ["Уже", "Уже "]}, {"path": [[300, 93], [110, 93]], "say": ["Уже почти", "Уже "]}, {"path": [[300, 93], [90, 93]], "say": ["Уже почти дома", "Уже почти ", "Уже ", ""], "many": 1, "ms": 900}, {"path": [[195, 45], [195, 165]], "say": ["|дима", "|дома"]}, {"path": [[195, 165], [195, 45]], "say": ["|рол", "|рофл"]}, {"path": [[130, 201], [262, 201]], "say": ["Привет", "Привет"], "bar": ["Русский", "English"]}, {"path": [[240, 201], [150, 201]], "say": ["Скоро буду||", "Скоро бу||ду", "Скоро|| буду", "Ско||ро буду"], "many": 1, "ms": 1000, "stay": 0.2}, {"path": [[159.5, 39], [176, 39]], "say": ["Приш", "Пришё"], "hold": ["е", "ё"], "pick": 1, "ms": 700, "stay": 0.4}, {"path": [[150, 100], [150, 100]], "say": ["Дом ", "Дом 12"], "two": 1}], NAME = "Русский", TALK = {"typed": ["Буду", "Буду через", "Буду через пять", "Буду через пять минут"], "to": [["en", ["I'll be there", "I'll be there in", "I'll be there in five", "I'll be there in five minutes."]], ["es", ["Llego", "Llego en", "Llego en cinco", "Llego en cinco minutos."]], ["de", ["Ich bin", "Ich bin in", "Ich bin in fünf", "Ich bin in fünf Minuten da."]]]};
const wait = new Map();
/** One timer of a scene at a time: a new choice drops what the last one still had to do. */
const later = (who, ms, f) => { const l = wait.get(who) || []; l.push(setTimeout(f, calm ? 0 : ms)); wait.set(who, l); };
const drop = (who) => { (wait.get(who) || []).forEach(clearTimeout); wait.set(who, []); };

/** The keys go to their places in another shape or layout. */
const stand = (board, name) => {
  const s = SHAPES[name], keys = $$('.key', board), free = new Set(keys), bars = $$('.sp', board), spaces = s.keys.filter((k) => k[0] === 'Space');
  board.style.setProperty('--w', s.w); board.style.setProperty('--h', s.h);
  const st = board.dataset.wide && board.parentElement; if (st) board.style.setProperty('--fit', Math.min(1, st.clientWidth / (s.w * (st.clientHeight - (innerWidth > 700 ? 40 : 20)) / 228)));
  const late = [];
  for (const [what, x, y] of s.keys) { if (what === 'Space') continue; const k = keys.find((o) => free.has(o) && o.dataset.k === what); if (!k) { late.push([what, x, y]); continue; } free.delete(k); k.style.cssText = `--x:${x};--y:${y};opacity:1`; }
  for (const k of free) k.style.opacity = 0;
  bars.forEach((b, i) => { const p = spaces[Math.min(i, spaces.length - 1)]; b.style.cssText = `left:${p[1] - p[3] / 2 + 6}px;width:${p[3] - 12}px;top:${p[2]}px;opacity:${i < spaces.length ? 1 : 0}`; });
  const row = s.h / 228, x0 = Math.min(...s.keys.map((k) => k[1] - k[3] / 2)), x1 = Math.max(...s.keys.map((k) => k[1] + k[3] / 2));
  const band = $('.band', board); band.style.cssText = `top:${66 * row}px;height:${54 * row}px;left:${x0 < 2 ? 0 : x0}px;right:${s.w - x1 < 2 ? 0 : s.w - x1}px`;
};
$$('.board[data-shape]').forEach((b) => stand(b, b.dataset.shape));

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
const english = lineOf($('.english'), calm);
// ---- What each scene shows for its choice
const show = {
  mail(sec, i) { $$('.fix', sec).forEach((f) => f.classList.toggle('on', +f.dataset.i === i)); },
  map(sec, i) {
    const w = WAYS[i], said = $('.said', sec), finger = $('.finger', sec), trail = $('.trail path', sec), hold = $('.hold', sec), bar = $('.sp', sec);
    const put = (t) => { const [a, b, c] = t.split('|'); said.innerHTML = ''; said.append(a); if (b !== undefined) { const m = document.createElement('b'); m.textContent = b; said.append(m); } said.append(document.createElement('u')); if (c) said.append(c); };
    drop(sec); finger.getAnimations().forEach((a) => a.cancel()); trail.getAnimations().forEach((a) => a.cancel()); hold.classList.remove('on'); bar.textContent = w.bar ? w.bar[0] : NAME; put(w.say[0]); finger.classList.toggle('two', !!w.two); stand($('.board', sec), 'full'); bar.textContent = NAME;
    trail.setAttribute('d', 'M' + w.path.map((p) => p.join(' ')).join('L'));
    const [a, b] = [w.path[0], w.path[w.path.length - 1]], at = (p, s = 1) => `translate(${p[0]}px,${p[1]}px) scale(${s})`;
    const long = trail.getTotalLength(), ms = w.ms || 420;
    later(sec, 700, () => {
      finger.animate([{ opacity: 0, transform: at(a, 1.5) }, { opacity: 1, transform: at(a), offset: .12 }, { opacity: 1, transform: at(a), offset: .12 + (w.stay || 0) }, { opacity: 1, transform: at(b), offset: .75 }, { opacity: 1, transform: at(b), offset: .88 }, { opacity: 0, transform: at(b, 1.3) }], { duration: ms * 2.2, easing: 'linear' });
      if (long > 1) trail.animate([{ opacity: .5, strokeDasharray: `0 ${long + 20}` }, { opacity: .5, strokeDasharray: `0 ${long + 20}`, offset: .12 + (w.stay || 0) }, { opacity: .6, strokeDasharray: `${long} 20`, offset: .75 }, { opacity: 0, strokeDasharray: `${long} 20` }], { duration: ms * 2.6 });
    });
    w.say.slice(1).forEach((t, n, all) => later(sec, 700 + ms * (w.many ? .7 + n * 1.1 / all.length : 1.5), () => put(t)));
    if (w.bar) later(sec, 700 + ms * 1.4, () => { stand($('.board', sec), 'next'); bar.textContent = w.bar[1]; });
    if (w.hold) { later(sec, 700 + ms * .5, () => { hold.innerHTML = w.hold.map((c, n) => `<span${n === w.pick ? ' class="on"' : ''}>${c}</span>`).join(''); hold.style.left = b[0] + 'px'; hold.style.top = a[1] - 60 + 'px'; hold.classList.add('on'); }); later(sec, 700 + ms * 2.3, () => hold.classList.remove('on')); }
  },
  talk(sec, i) {
    const typed = $('.typed', sec), [lang, lines] = TALK.to[i % TALK.to.length], all = TALK.typed.map((t, n) => [t, lines[n]]); $('.english', sec).lang = lang;
    drop(sec);
    if (calm) { english.show(all[all.length - 1][1]); return; }
    english.clear(); typed.textContent = all[0][0]; english.show('', true);
    all.forEach(([ru, en], n) => { if (n) later(sec, 500 + n * 850, () => { typed.textContent = ru; }); later(sec, 620 + n * 850, () => english.show(en)); });
  },
  sizes(sec, i) { const b = $$('.pick,.seg button', sec)[i]; stand($('.board', sec), b.dataset.shape); $('.under', sec).textContent = b.dataset.say; },
  tongue(sec, i) { $$('.tongue span', sec).forEach((s) => s.style.setProperty('--n', i)); },
  lay(sec, i) { stand($('.board', sec), $$('.pick', sec)[i].dataset.shape); },
  touch(sec, i) { const edge = i ? 52 : 66.6; $$('.zoom i', sec).forEach((d) => d.classList.toggle('hit', parseFloat(d.style.left) > edge)); $('.zoom u', sec).style.left = edge + '%'; $('.zoom em', sec).textContent = $('.zoom', sec).dataset[i ? 'b' : 'a']; },
};
// ---- Each scene turns its choices over by itself while it is looked at, until somebody chooses
const scenes = $$('[data-scene]').map((sec) => {
  const buttons = $$('.pick,.seg button', sec), n = buttons.length || +sec.dataset.n, s = { sec, i: 0, n, own: false, seen: false, timer: 0 };
  s.to = (i) => { s.i = i; buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); const tell = $('.tell', sec); if (tell) tell.textContent = $('span', buttons[i]).textContent; show[sec.dataset.scene](sec, i); };
  s.run = () => { clearTimeout(s.timer); if (s.own || !s.seen || calm) return; s.timer = setTimeout(() => { s.to((s.i + 1) % n); s.run(); }, +sec.dataset.every); };
  buttons.forEach((b, i) => { const f = () => { s.own = true; clearTimeout(s.timer); s.to(i); }; b.addEventListener('click', f); off.push(() => b.removeEventListener('click', f)); });
  s.to(0);
  return s;
});
const eye = new IntersectionObserver((list) => list.forEach((e) => {
  if (e.target.tagName === 'VIDEO') { if (e.isIntersecting && !calm) e.target.play().catch(() => {}); else e.target.pause(); return; }
  const s = scenes.find((x) => x.sec === e.target), was = s.seen; s.seen = e.isIntersecting; if (s.seen && !was && !s.own) s.to(s.i); s.run();
}), { threshold: .3 });
scenes.forEach((s) => eye.observe(s.sec));
$$('video').forEach((v) => { v.muted = true; v.loop = true; v.playsInline = true; if (calm) v.currentTime = 1.7; eye.observe(v); });
// the letters over a film are drawn for 390 points
const fit = () => $$('.film .caps').forEach((c) => { c.style.transform = `scale(${c.parentElement.clientWidth / 390})`; });
const size = new ResizeObserver(fit); size.observe(el); fit();
// a link to a place on this page
const jump = (e) => { if (e.target.closest('[data-to]')) return; const a = e.target.closest('a[href^="#"]'), to = a && a.getAttribute('href').length > 1 && $(a.getAttribute('href')); if (!to) return; e.preventDefault(); to.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); };
el.addEventListener('click', jump);
return () => { off.forEach((f) => f()); eye.disconnect(); size.disconnect(); el.removeEventListener('click', jump); scenes.forEach((s) => clearTimeout(s.timer)); wait.forEach((l) => l.forEach(clearTimeout)); };
}
}
new Page().ref(document.querySelector('.site'));
