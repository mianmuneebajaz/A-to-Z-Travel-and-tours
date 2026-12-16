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
  <symbol id="i-earth" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path fill="none" stroke="currentColor" stroke-width="1.6" d="M5.5 7.5c2 .5 3 2 2.5 3.5s1 2.5 2.5 2.5 1.5 2 1 3.5M14 3.5c-.5 1.5.5 2.5 2 3s1.5 2.5 3 2.5"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/></symbol>
</svg>`;
document.body.insertAdjacentHTML('afterbegin', SPRITE);

// Sample rates for the mockup only. Production pulls live rates daily.
const RATES = { PKR: 1, GBP: 1 / 376, USD: 1 / 282, EUR: 1 / 330, SAR: 1 / 75.2, AED: 1 / 76.8 };
const SYMBOL = { PKR: 'PKR ', GBP: '£', USD: '$', EUR: '€', SAR: 'SAR ', AED: 'AED ' };

function renderPrices(cur) {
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
document.querySelectorAll('[data-tabs]').forEach(group => {
  const tabs = group.querySelectorAll('.tab');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => {
      t.setAttribute('aria-selected', t === tab);
      const p = document.getElementById(t.dataset.target);
      if (p) p.hidden = t !== tab;
    });
  }));
});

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
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.close')) modal.classList.remove('open'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.classList.remove('open'); });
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
