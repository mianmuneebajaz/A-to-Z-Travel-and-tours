// Shared mockup behaviour: icon sprite, currency switch, tabs, quote modal.

const SPRITE = `
<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
  <symbol id="i-wa" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></symbol>
  <symbol id="i-plane" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M10.5 13.5 3 11l1.5-1.5 8 .5 4-4.5c1-1 2.6-1.3 3.2-.7.6.6.3 2.2-.7 3.2l-4.5 4 .5 8L13.5 21 11 13.5l-3 3V19l-1.5 1.5-1-3.5-3.5-1L3.5 14.5H6l3-3"/></symbol>
  <symbol id="i-bed" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M3 18V6m0 8h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 12a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"/></symbol>
  <symbol id="i-car" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M4 16v3h3v-2h10v2h3v-3l-1-5-2-4H7L5 11l-1 5Zm1-5h14M7.5 14h1m7 0h1"/></symbol>
  <symbol id="i-shield" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Zm-3.5 9 2.5 2.5 4.5-5"/></symbol>
  <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M12 7v5l3 2"/></symbol>
  <symbol id="i-sliders" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M4 7h10m4 0h2M4 17h4m4 0h8M16 5v4M10 15v4"/></symbol>
  <symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path fill="none" stroke="currentColor" stroke-width="1.6" d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z"/></symbol>
  <symbol id="i-download" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/></symbol>
  <symbol id="i-star" viewBox="0 0 24 24"><path fill="currentColor" d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/></symbol>
  <symbol id="i-play" viewBox="0 0 24 24"><path fill="currentColor" d="M8 5v14l11-7L8 5Z"/></symbol>
  <symbol id="i-file" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M6 3h8l4 4v14H6V3Zm8 0v4h4M9 12h6m-6 4h6"/></symbol>
  <symbol id="i-swap" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="M7 4 4 7l3 3M4 7h13m0 13 3-3-3-3m3 3H7"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></symbol>
  <symbol id="i-earth" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path fill="none" stroke="currentColor" stroke-width="1.6" d="M5.5 7.5c2 .5 3 2 2.5 3.5s1 2.5 2.5 2.5 1.5 2 1 3.5M14 3.5c-.5 1.5.5 2.5 2 3s1.5 2.5 3 2.5"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="m16 16 4 4"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-5-5 5 5-5 5"/></symbol>
  <symbol id="i-chev" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="m7 10 5 5 5-5"/></symbol>
  <symbol id="i-kaaba" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M5 8.5 12 5l7 3.5v9L12 21l-7-3.5v-9Zm0 0L12 12l7-3.5M12 12v9M5 11.5l7 3.5 7-3.5"/></symbol>
  <symbol id="i-mountain" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="m2.5 19 6.5-11 4 6.5 2.5-3.5 6 8h-19Zm6.5-11 1.8 3"/></symbol>
  <symbol id="i-heart" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z"/></symbol>
  <symbol id="i-fb" viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4a21 21 0 0 0-2.4-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z"/></symbol>
  <symbol id="i-ig" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/></symbol>
  <symbol id="i-yt" viewBox="0 0 24 24"><path fill="currentColor" d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z"/></symbol>
  <symbol id="i-in" viewBox="0 0 24 24"><path fill="currentColor" d="M6.9 8.8H3.8V20h3.1V8.8ZM5.4 3.8a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM20.2 13.5c0-3-1.6-4.9-4.2-4.9-1.4 0-2.4.8-2.8 1.5V8.8h-3V20h3.1v-5.6c0-1.5.6-2.6 2-2.6s1.8 1.2 1.8 2.7V20h3.1v-6.5Z"/></symbol>
</svg>`;
document.body.insertAdjacentHTML('afterbegin', SPRITE);

// Sample rates for the mockup only. Production pulls live rates daily.
const RATES = { PKR: 1, GBP: 1 / 376, USD: 1 / 282, EUR: 1 / 330, SAR: 1 / 75.2, AED: 1 / 76.8 };
const SYMBOL = { PKR: 'PKR ', GBP: '£', USD: '$', EUR: '€', SAR: 'SAR ', AED: 'AED ' };

let currentCur = 'PKR';
function renderPrices(cur = currentCur) {
  currentCur = cur;
  document.querySelectorAll('[data-pkr]').forEach(el => {
    const v = Number(el.dataset.pkr) * RATES[cur];
    const rounded = cur === 'PKR' ? Math.round(v / 1000) * 1000 : Math.round(v);
    el.textContent = SYMBOL[cur] + rounded.toLocaleString('en-GB');
  });
  document.querySelectorAll('.pkr-note').forEach(el => { el.hidden = cur === 'PKR'; });
}
document.querySelectorAll('[data-currency]').forEach(sel => {
  sel.addEventListener('change', e => {
    document.querySelectorAll('[data-currency]').forEach(s => { s.value = e.target.value; });
    renderPrices(e.target.value);
  });
});
renderPrices('PKR');

// Generic tabs: [data-tabs] container with .tab[data-target] buttons and panels with matching id.
// A sliding pill follows the selected tab so the change reads as one movement.
document.querySelectorAll('[data-tabs]').forEach(group => {
  const tabs = [...group.querySelectorAll('.tab')];
  const ink = document.createElement('span');
  ink.className = 'tab-ink';
  group.prepend(ink);
  const place = (animate = true) => {
    const sel = tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0];
    if (!sel || !sel.offsetWidth) return;
    ink.style.transition = animate ? '' : 'none';
    ink.style.width = sel.offsetWidth + 'px';
    ink.style.transform = `translateX(${sel.offsetLeft - 4}px)`;
  };
  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => {
      t.setAttribute('aria-selected', t === tab);
      const p = document.getElementById(t.dataset.target);
      if (p) { p.hidden = t !== tab; if (t === tab) { p.classList.remove('panel-in'); void p.offsetWidth; p.classList.add('panel-in'); } }
    });
    place();
    group.dispatchEvent(new CustomEvent('tabchange', { detail: tab }));
  }));
  group.classList.add('has-ink');
  requestAnimationFrame(() => place(false));
  addEventListener('resize', () => place(false));
  document.fonts?.ready.then(() => place(false));
});

// Umrah tier tabs re-price and re-title the cards, then replay the card entrance
const TIER_FACTOR = { 'Economy': .62, 'Economy Plus': .72, '3 Star': .84, '4 Star': 1, '5 Star': 1.38 };
const tierTabs = document.querySelector('#umrah [data-tabs]');
if (tierTabs) {
  const grid = document.querySelector('#umrah .pkg-grid');
  grid.querySelectorAll('[data-pkr]').forEach(el => { el.dataset.base = el.dataset.pkr; });
  tierTabs.addEventListener('tabchange', e => {
    const tier = e.detail.textContent.trim();
    grid.querySelectorAll('.pkg').forEach(card => {
      const h = card.querySelector('h3 a') || card.querySelector('h3');
      h.textContent = h.textContent.replace(/(Economy Plus|Economy|\d Star)$/, tier);
      const q = card.querySelector('[data-quote]');
      if (q) q.dataset.quote = h.textContent;
      card.querySelectorAll('a[data-pkg]').forEach(a => {
        const base = a.hasAttribute('data-brochure') ? 'brochure.html' : 'package.html';
        a.href = `${base}?id=${a.dataset.pkg}` + (tier === '4 Star' ? '' : `&tier=${encodeURIComponent(tier)}`);
      });
      card.querySelectorAll('[data-pkr]').forEach(el => { el.dataset.pkr = Math.round(el.dataset.base * TIER_FACTOR[tier] / 1000) * 1000; });
    });
    renderPrices();
    grid.classList.remove('in'); void grid.offsetWidth; grid.classList.add('in');
  });
}

// Quote modal
const modal = document.getElementById('quote-modal');
if (modal) {
  const subject = modal.querySelector('[data-subject]');
  const form = modal.querySelector('form');
  const done = modal.querySelector('.sent');
  document.querySelectorAll('[data-quote]').forEach(btn => btn.addEventListener('click', e => {
    e.preventDefault();
    subject.textContent = btn.dataset.quote || 'Custom trip';
    form.hidden = false; done.hidden = true;
    modal.classList.add('open');
  }));
  const close = () => {
    modal.classList.add('closing');
    setTimeout(() => modal.classList.remove('open', 'closing'), 180);
  };
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.close')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
  form.addEventListener('submit', e => { e.preventDefault(); form.hidden = true; done.hidden = false; });
}

// Highlight the nav link for the section in view
const links = [...document.querySelectorAll('.nav a[href^="#"]')];
if (links.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(l => { const s = document.querySelector(l.getAttribute('href')); if (s) io.observe(s); });
}

// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
if (menuBtn && nav) {
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); } });
}

// WhatsApp buttons on package cards open a chat with the package name filled in
const WA_NUMBER = '923174504353';
document.querySelectorAll('.icon-btn.wa').forEach(btn => btn.addEventListener('click', () => {
  const title = btn.closest('article')?.querySelector('h3')?.textContent || 'a package';
  const text = `Assalam-o-Alaikum, I am interested in ${title}`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
}));

const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Showcase: crossfading background photos with a slow push-in.
// Slides carry data-bg (loaded just in time) and optional caption data.
function initShowcase(root) {
  const slides = [...root.querySelectorAll('.slide')];
  if (!slides.length) return;
  const cap = root.dataset.caption ? document.querySelector(root.dataset.caption) : null;
  const dots = cap ? [...cap.querySelectorAll('.sc-dots button')] : [];
  const dur = Number(root.dataset.interval) || 6500;
  root.style.setProperty('--dur', dur + 'ms');
  if (cap) cap.style.setProperty('--dur', dur + 'ms');
  let i = -1, timer = null, visible = true, held = false;

  const load = s => { if (s && s.dataset.bg) { s.style.backgroundImage = `url('${s.dataset.bg}')`; delete s.dataset.bg; } };
  const schedule = () => {
    clearTimeout(timer);
    const paused = REDUCE || !visible || document.hidden || held;
    if (cap) cap.classList.toggle('paused', paused);
    if (!paused) timer = setTimeout(() => show(i + 1), dur);
  };
  function show(n) {
    const next = (n + slides.length) % slides.length;
    if (next === i) return schedule();
    const prev = slides[i];
    i = next;
    load(slides[i]); load(slides[(i + 1) % slides.length]);
    if (prev) { prev.classList.remove('on'); prev.classList.add('leaving'); setTimeout(() => prev.classList.remove('leaving'), 1600); }
    slides[i].classList.add('on');
    dots.forEach((d, k) => { d.setAttribute('aria-current', k === i); d.classList.remove('run'); });
    if (dots[i]) { void dots[i].offsetWidth; dots[i].classList.add('run'); }
    if (cap) {
      const s = slides[i].dataset;
      const set = (sel, v) => { const el = cap.querySelector(sel); if (el && v != null) el.textContent = v; };
      set('.sc-place', s.place); set('.sc-label', s.label);
      const link = cap.querySelector('.sc-link'); if (link && s.href) link.href = s.href;
      const p = cap.querySelector('.sc-text [data-pkr]');
      if (p) { p.hidden = !s.price; if (s.price) { p.dataset.pkr = s.price; renderPrices(); } }
      const t = cap.querySelector('.sc-text');
      if (t) { t.classList.remove('sc-anim'); void t.offsetWidth; t.classList.add('sc-anim'); }
    }
    root.dispatchEvent(new CustomEvent('slide', { detail: i }));
    schedule();
  }
  dots.forEach((d, k) => d.addEventListener('click', () => show(k)));
  if ('IntersectionObserver' in window) new IntersectionObserver(e => { visible = e[0].isIntersecting; schedule(); }).observe(root);
  document.addEventListener('visibilitychange', schedule);
  root._show = show;
  root._hold = v => { held = v; schedule(); };
  show(0);
}
document.querySelectorAll('[data-showcase]').forEach(initShowcase);

// Pakistan departures: pointing at a tour brings its photo into the feature card
const depShow = document.querySelector('#pakistan [data-showcase]');
if (depShow) {
  document.querySelectorAll('#pakistan .dep').forEach((row, k) => {
    const go = () => { depShow._show(k); depShow._hold(true); row.classList.add('lit'); };
    const leave = () => { depShow._hold(false); row.classList.remove('lit'); };
    row.addEventListener('mouseenter', go); row.addEventListener('focusin', go);
    row.addEventListener('mouseleave', leave); row.addEventListener('focusout', leave);
  });
  depShow.addEventListener('slide', e => {
    document.querySelectorAll('#pakistan .dep').forEach((r, k) => r.classList.toggle('current', k === e.detail));
  });
}

// Lists that arrive as lists: stagger their items once when they scroll into view
document.documentElement.classList.add('js');
const lists = document.querySelectorAll('[data-reveal]');
if (lists.length && 'IntersectionObserver' in window) {
  lists.forEach(l => [...l.children].forEach((c, k) => c.style.setProperty('--i', Math.min(k, 5))));
  const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  lists.forEach(l => ro.observe(l));
} else lists.forEach(l => l.classList.add('in'));

// Header picks up a shadow once the page scrolls under it
const header = document.querySelector('.header');
if (header) {
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
}

// Toast for actions that the live site will complete
const toastEl = document.createElement('div');
toastEl.className = 'toast'; toastEl.setAttribute('role', 'status');
document.body.appendChild(toastEl);
let toastTimer;
function toast(msg) {
  toastEl.innerHTML = `<svg><use href="#i-check"/></svg><span></span>`;
  toastEl.querySelector('span').textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
}
document.querySelectorAll('[data-toast]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); toast(b.dataset.toast); }));

// Open the quote modal from code with a subject
function openQuote(subject) {
  const btn = document.createElement('button'); btn.dataset.quote = subject; btn.hidden = true;
  document.body.appendChild(btn);
  const m = document.getElementById('quote-modal');
  if (m) { m.querySelector('[data-subject]').textContent = subject; m.querySelector('form').hidden = false; m.querySelector('.sent').hidden = true; m.classList.add('open'); }
  btn.remove();
}
const fmtDate = v => v ? new Date(v + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '';

// Flight planner: swap, trip type, search
const fFrom = document.getElementById('f-from'), fTo = document.getElementById('f-to');
const swapBtn = document.querySelector('.swap');
if (swapBtn && fFrom && fTo) swapBtn.addEventListener('click', () => {
  [fFrom.value, fTo.value] = [fTo.value, fFrom.value];
  swapBtn.classList.toggle('turn');
});
const fRet = document.getElementById('f-ret');
document.querySelectorAll('input[name="tt"]').forEach((r, k) => r.addEventListener('change', () => {
  if (fRet) { fRet.disabled = k === 1; fRet.closest('.field').style.opacity = k === 1 ? .45 : 1; }
}));
const planner = document.querySelector('.planner');
if (planner) {
  planner.querySelector('#p-flights .btn').addEventListener('click', () => {
    const dep = fmtDate(document.getElementById('f-dep').value), ret = fRet && !fRet.disabled ? ' to ' + fmtDate(fRet.value) : '';
    openQuote(`Flights ${fFrom.value} to ${fTo.value}, ${dep}${ret}`);
  });
  planner.querySelector('#p-pkg .btn').addEventListener('click', () => {
    const v = planner.querySelector('#p-pkg select').value;
    const map = { 'Umrah': '#umrah', 'Hajj': '#hajj', 'Pakistan tour': '#pakistan', 'International holiday': '#international', 'Couple package': '#couples' };
    document.querySelector(map[v])?.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth' });
  });
  planner.querySelector('#p-hotels .btn').addEventListener('click', () => {
    openQuote(`Hotel in ${planner.querySelector('#p-hotels select').value}`);
  });
}

// Hero search jumps to the matching section
const heroSearch = document.querySelector('.hero-search');
if (heroSearch) heroSearch.addEventListener('submit', e => {
  e.preventDefault();
  const q = heroSearch.querySelector('input').value.toLowerCase();
  const routes = [[/umrah|makkah|mecca|madinah|ramadan/, '#umrah'], [/hajj/, '#hajj'], [/hunza|skardu|swat|kalam|fairy|naran|pakistan|neelum/, '#pakistan'],
    [/maldives|sri lanka|honeymoon|couple|bali/, '#couples'], [/dubai|turkey|türkiye|istanbul|baku|thailand|malaysia|europe/, '#international'], [/visa/, '#visa'], [/flight|ticket/, '#book']];
  const hit = routes.find(([re]) => re.test(q));
  if (hit) document.querySelector(hit[1]).scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth' });
  else openQuote(q ? `Trip: ${q}` : 'Custom trip');
});

// International region filter
const intlTabs = document.querySelector('#international [data-tabs]');
if (intlTabs) intlTabs.addEventListener('tabchange', e => {
  const r = e.detail.textContent.trim();
  document.querySelectorAll('#international .dest').forEach(d => {
    const show = r === 'All' || (d.dataset.region || '').includes(r);
    d.style.transition = 'opacity .3s, filter .3s';
    d.style.opacity = show ? 1 : .25; d.style.filter = show ? '' : 'grayscale(1)';
  });
});

// Visa centre: switch country
const VISA = {
  'United Kingdom': { t: 'United Kingdom, standard visitor visa', m: [['3 to 4 weeks', 'Processing time'], ['£127', 'Visa fee, 6 months'], ['VFS Global', 'Islamabad, Lahore, Karachi']], d: ['Passport valid for the whole stay, plus old passports', 'Bank statements for the last 6 months, stamped by the bank', 'Employment letter or business registration and tax returns', 'Hotel booking and return flight reservation', 'Family registration certificate (FRC) from NADRA', 'Invitation letter and sponsor documents, if visiting family'] },
  'Schengen (Europe)': { t: 'Schengen short stay visa, type C', m: [['15 to 45 days', 'Processing time'], ['€90', 'Visa fee'], ['VFS or TLS', 'Depends on the country']], d: ['Passport with 2 blank pages, valid 3 months after return', 'Travel insurance with €30,000 medical cover', 'Bank statements for the last 6 months', 'Day-by-day itinerary, hotel and flight reservations', 'Employment letter, leave approval and tax returns', 'Two photos to ICAO standard'] },
  'United States': { t: 'United States B1/B2 visitor visa', m: [['Interview based', 'Wait times vary'], ['$185', 'Application fee'], ['US Embassy', 'Islamabad, Karachi consulate']], d: ['DS-160 confirmation page', 'Interview appointment letter', 'Passport and old passports', 'Proof of income and ties to Pakistan', 'Bank statements and property documents', 'Photo to US specification'] },
  'Saudi Arabia': { t: 'Saudi Umrah eVisa', m: [['1 to 5 days', 'Processing time'], ['Included', 'In our Umrah packages'], ['Nusuk', 'Issued online']], d: ['Passport valid for 6 months', 'Passport-size photo with white background', 'Confirmed hotel and transport booking', 'Return flight ticket', 'Meningitis vaccination certificate'] },
};
const visaList = document.querySelector('.country-list');
if (visaList) {
  const doc = document.querySelector('.visa-doc');
  visaList.querySelectorAll('.country').forEach(c => c.addEventListener('click', () => {
    visaList.querySelectorAll('.country').forEach(x => x.classList.toggle('on', x === c));
    const name = c.firstChild.textContent.trim();
    const v = VISA[name] || { t: `${name}, ${c.querySelector('span').textContent}`, m: [['Ask us', 'Processing time'], ['Ask us', 'Visa fee'], ['Online or embassy', 'Where to apply']], d: ['Passport valid for at least 6 months', 'Bank statements for the last 6 months', 'Hotel booking and return flight reservation', 'Employment letter or business documents', 'Recent photos'] };
    doc.querySelector('h3').textContent = v.t;
    doc.querySelectorAll('.visa-meta div').forEach((el, k) => { el.querySelector('b').textContent = v.m[k][0]; el.querySelector('span').textContent = v.m[k][1]; });
    doc.querySelector('ol').innerHTML = v.d.map(x => `<li></li>`).join('');
    doc.querySelectorAll('ol li').forEach((li, k) => li.textContent = v.d[k]);
    doc.classList.remove('panel-in'); void doc.offsetWidth; doc.classList.add('panel-in');
    const dl = doc.querySelector('[data-toast]'); if (dl) dl.dataset.toast = `The live site downloads the ${name} checklist as a PDF.`;
  }));
  const search = visaList.previousElementSibling;
  if (search && search.tagName === 'INPUT') search.addEventListener('input', () => {
    const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const q = norm(search.value);
    visaList.querySelectorAll('.country').forEach(c => { c.hidden = !norm(c.textContent).includes(q); });
  });
}

// Package page: departure date chips
document.querySelectorAll('.dates').forEach(group => {
  group.querySelectorAll('.date:not(.full)').forEach(d => {
    d.setAttribute('role', 'button'); d.tabIndex = 0;
    const pick = () => {
      group.querySelectorAll('.date').forEach(x => x.classList.toggle('on', x === d));
      const q = document.querySelector('.book-card [data-quote]');
      if (q) q.dataset.quote = q.dataset.quote.replace(/, \d+ \w+$/, '') + ', ' + d.querySelector('b').textContent + ' ' + d.firstChild.textContent.trim();
    };
    d.addEventListener('click', pick);
    d.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  });
});

// The mockup note can be dismissed for presentations
document.querySelectorAll('.mock-note').forEach(n => {
  const x = document.createElement('button');
  x.className = 'mock-x'; x.setAttribute('aria-label', 'Hide note'); x.textContent = '×';
  x.addEventListener('click', () => n.remove());
  n.appendChild(x);
});
