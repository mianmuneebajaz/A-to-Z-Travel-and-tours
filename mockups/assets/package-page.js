// Fills package.html and brochure.html from PACKAGES using ?id= and an optional &tier=.
// Runs before app.js so the showcase, prices, date chips and quote buttons wire up as normal.
(function () {
  const q = new URLSearchParams(location.search);
  const id = PACKAGES[q.get('id')] ? q.get('id') : 'umrah-15-4star';
  const base = PACKAGES[id];
  const tier = base.tier && TIER_FACTOR_PKG[q.get('tier')] ? q.get('tier') : base.tier;
  const factor = tier ? TIER_FACTOR_PKG[tier] / TIER_FACTOR_PKG[base.tier] : 1;
  const price = n => Math.round(n * factor / 1000) * 1000;
  const p = {
    ...base,
    id,
    title: tier ? base.title.replace(base.tier, tier) : base.title,
    chips: base.chips.map(c => c === base.tier ? tier : c),
    from: price(base.from),
    rates: base.rates.map(([label, ...v]) => [label, ...v.map(price)]),
    hotels: base.hotels.map(h => ({ ...h, stars: tier && h.stars ? (parseInt(tier, 10) || (tier === 'Economy' ? 2 : 3)) : h.stars })),
  };
  window.PKG = p;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $ = s => document.querySelector(s);
  const set = (sel, html) => document.querySelectorAll(sel).forEach(el => { el.innerHTML = html; });
  const stars = n => n ? `<span class="stars-sm" aria-label="${n} star">${'<svg><use href="#i-star"/></svg>'.repeat(n)}</span>` : '';
  const first = p.dates.find(d => d[2] === 'on') || p.dates.find(d => d[2] !== 'full') || p.dates[0];
  const tierQ = tier && tier !== base.tier ? `&tier=${encodeURIComponent(tier)}` : '';
  const wa = `https://wa.me/923174504353?text=${encodeURIComponent(`Assalam-o-Alaikum, I am interested in the ${p.title} package`)}`;

  document.title = `${p.title} | A to Z Travel & Tours`;
  document.querySelectorAll('[data-p="title"]').forEach(el => { el.textContent = p.title; });
  document.querySelectorAll('[data-p="wa"]').forEach(el => { el.href = wa; });
  document.querySelectorAll('[data-p="brochure"]').forEach(el => { el.href = `brochure.html?id=${id}${tierQ}`; });
  document.querySelectorAll('[data-p="page"]').forEach(el => { el.href = `package.html?id=${id}${tierQ}`; });

  // Shared sections
  set('[data-p="chips"]', p.chips.map(c => `<span class="chip">${esc(c)}</span>`).join(''));
  set('[data-p="summary"]', esc(p.summary));
  set('[data-p="facts"]', p.facts.map(([b, s]) => `<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join(''));
  set('[data-p="rates-title"]', esc(p.ratesTitle));
  set('[data-p="rates"]', `<thead><tr>${p.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${
    p.rates.map(([label, a, ...rest]) => `<tr><td>${esc(label)}</td><td><strong data-pkr="${a}"></strong></td>${rest.map(v => `<td data-pkr="${v}"></td>`).join('')}</tr>`).join('')}</tbody>`);
  set('[data-p="rate-note"]', esc(p.rateNote));
  set('[data-p="days"]', p.days.map(([d, t, x]) => `<div class="day"><span class="d">${esc(d)}</span><div><b>${esc(t)}</b><p>${esc(x)}</p></div></div>`).join(''));
  set('[data-p="incl"]', p.incl.map(x => `<li><svg><use href="#i-check"/></svg>${esc(x)}</li>`).join(''));
  set('[data-p="excl"]', p.excl.map(x => `<li><svg><use href="#i-x"/></svg>${esc(x)}</li>`).join(''));
  document.querySelectorAll('[data-p="from"]').forEach(el => { el.dataset.pkr = p.from; });
  set('[data-p="from-note"]', esc(p.fromNote));

  if (document.body.dataset.page === 'brochure') {
    set('[data-p="ref"]', `Ref ${esc(id.toUpperCase())}`);
    const cover = $('[data-p="cover"]'); if (cover) cover.src = `https://images.unsplash.com/photo-${p.slides[0][0]}?w=1400&q=70&auto=format&fit=crop`;
    set('[data-p="hotels"]', p.hotels.map(h => `<div class="hotel"><img src="https://images.unsplash.com/photo-${h.img}?w=400&q=70&auto=format&fit=crop" alt=""><div><b>${esc(h.name)}</b> ${h.stars ? h.stars + ' star' : ''}<span>${h.nights} nights. ${esc(h.dist)}, ${esc(h.walk.toLowerCase())}.</span></div></div>`).join(''));
    set('[data-p="dates"]', p.dates.filter(d => d[2] !== 'full').map(([m, d]) => `${d} ${m}`).join(', '));
    return;
  }

  // Hero showcase
  const img = (ph, w) => `https://images.unsplash.com/photo-${ph}?w=${w}&q=70&auto=format&fit=crop`;
  set('[data-p="slides"]', p.slides.map(([ph, place, label]) => `<div class="slide" data-bg="${img(ph, 2000)}" data-place="${esc(place)}" data-label="${esc(label)}"></div>`).join(''));
  set('[data-p="thumbs"]', p.slides.map(([ph, place]) => `<button aria-label="Show ${esc(place)}"><img src="${img(ph, 240)}" alt=""><i></i></button>`).join(''));
  set('.sc-place', esc(p.slides[0][1])); set('.sc-label', esc(p.slides[0][2]));
  set('[data-p="crumbs"]', `<a href="index.html">Home</a> / <a href="${p.catHref}">${esc(p.cat)}</a> / ${esc(tier || p.chips[1])}`);

  // Hotels with Google Earth and Street View
  set('[data-p="hotels"]', p.hotels.map(h => {
    const [lat, lng] = h.at;
    return `<div class="card hotel"><img src="${img(h.img, 600)}" alt="" loading="lazy"><div>
      <b>${esc(h.name)}</b>${stars(h.stars)}
      <div class="meta"><span><svg><use href="#i-bed"/></svg>${h.nights} nights</span><span><svg><use href="#i-pin"/></svg>${esc(h.dist)}</span><span><svg><use href="#i-clock"/></svg>${esc(h.walk)}</span></div>
      <div class="earth"><a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="${EARTH(lat, lng)}"><svg class="icon"><use href="#i-earth"/></svg>View in Google Earth</a>
      <a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lng}">Street view</a></div>
    </div></div>`;
  }).join(''));
  set('[data-p="hotels-title"]', p.hotels.length > 1 ? 'Hotels' : 'Hotel');

  // Booking card
  set('[data-p="dates"]', p.dates.map(([m, d, st]) => `<div class="date${first[0] === m && first[1] === d ? ' on' : ''}${st === 'full' ? ' full' : ''}${st === 'low' ? ' low' : ''}"${st === 'full' ? ' title="Sold out"' : st === 'low' ? ' title="Few seats left"' : ''}>${m}<b>${String(d).padStart(2, '0')}</b></div>`).join(''));
  set('[data-p="pickers"]', p.pickers.map(([label, opts]) => `<div class="field"><label>${esc(label)}</label><select class="input">${opts.map(o => `<option>${esc(o)}</option>`).join('')}</select></div>`).join(''));
  const quote = $('[data-p="quote"]'); if (quote) quote.dataset.quote = `${p.title}, ${String(first[1]).padStart(2, '0')} ${first[0]}`;
  set('[data-p="advisor"]', esc(p.advisor));

  // You may also like
  set('[data-p="related"]', p.related.filter(r => PACKAGES[r]).map(r => {
    const x = PACKAGES[r];
    return `<a class="rel" href="package.html?id=${r}"><span class="rel-img"><img src="${img(x.slides[0][0], 700)}" alt="" loading="lazy"><span class="chip">${esc(x.cat)}</span></span>
      <span class="rel-body"><b>${esc(x.title)}</b><span class="small muted">${esc(x.chips[1])}</span><span class="rel-price"><span class="small muted">From</span> <strong data-pkr="${x.from}"></strong></span></span></a>`;
  }).join(''));

  // Mark the current category in the nav
  document.querySelectorAll('.nav > a, .nav-item > a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === p.catHref));
})();
