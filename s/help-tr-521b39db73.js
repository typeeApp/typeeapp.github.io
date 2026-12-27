class Page {
constructor() { this.ref = (el) => { if (this.off) { this.off(); this.off = null; } if (el) this.off = this.run(el); }; }
renderVals() { return { root: this.ref }; }
run(el) {
const $$ = (q, o = el) => [...o.querySelectorAll(q)], $ = (q, o = el) => o.querySelector(q);
const index = $('.index'), arts = $$('.art'), find = $('.find input'), none = $('.none');
const plain = (s) => s.toLocaleLowerCase(document.documentElement.lang || 'ru').replace(/ё/g, 'е');
let os = /iPhone|iPad|Mac/.test(navigator.userAgent) ? 'ios' : 'android', open = '';
/** Only what this phone has: the lists, the steps, «дальше». */
const list = () => {
  const words = plain(find.value).split(/\s+/).filter(Boolean); let any = false;
  $$('.group').forEach((g) => { let some = false; $$('li', g).forEach((li) => { const fits = (!li.dataset.os || li.dataset.os === os) && words.every((w) => { const t = plain(li.dataset.words); return w.length < 2 ? t.split(/[^\p{L}0-9]+/u).includes(w) : t.includes(w.length > 4 ? w.slice(0, -1) : w); }); li.hidden = !fits; some = some || fits; }); g.hidden = !some; any = any || some; });
  none.hidden = any;
};
const phone = (to) => { os = to; $$('.os button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.os === os))); $$('.art ol[data-os]').forEach((x) => { x.hidden = x.dataset.os !== os; }); list(); if (open) show(open, false); };
const show = (id, up = true) => { const a = arts.find((x) => x.id === id); open = a ? id : ''; if (a && a.dataset.for && a.dataset.for !== os) { phone(a.dataset.for); return; }
  if (a) { const n = arts.slice(arts.indexOf(a) + 1).find((x) => !x.dataset.for || x.dataset.for === os), to = $('.next', a); to.hidden = !n; if (n) { const l = $('a', to), t = n.dataset.name; l.href = '#' + n.id; l.dataset.open = n.id; l.textContent = "Sırada:" + ' ' + (/^[A-ZА-ЯЁÇĞİÖŞÜ][A-Z]/.test(t) || document.documentElement.lang === 'en' ? t : t[0].toLocaleLowerCase(document.documentElement.lang) + t.slice(1)); } }
   index.hidden = !!a; arts.forEach((x) => { x.hidden = x !== a; }); if (up) scrollTo({ top: 0, behavior: 'instant' }); };
const click = (e) => {
  const o = e.target.closest('.os button'); if (o) { phone(o.dataset.os); return; }
  const a = e.target.closest('[data-open]'); if (!a) return; e.preventDefault(); show(a.dataset.open);
  try { history.pushState(null, '', a.dataset.open ? '#' + a.dataset.open : location.pathname); } catch { /* the canvas has no address of its own */ }
};
const back = () => show(location.hash.slice(1));
el.addEventListener('click', click); find.addEventListener('input', list); addEventListener('popstate', back);
phone(os); show(location.hash.slice(1) || "", !!location.hash);
return () => { el.removeEventListener('click', click); find.removeEventListener('input', list); removeEventListener('popstate', back); };
}
}
new Page().ref(document.querySelector('.site'));
