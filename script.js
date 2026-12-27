/* HR Hijabs: script.js
   This file builds the page from data.js. You normally only edit data.js. */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const money = n => `${SITE.currency} ${Number(n).toLocaleString('en-US')}`;

/* ---------- helpers ---------- */
const categoryOf = p => CATEGORIES.find(c => c.id === p.category) || { name: '', type: 'hijabs' };
const typeOf = p => categoryOf(p).type;                       // "hijabs" or "veils"
const numberFor = type => SITE.whatsapp[type];
const isPlaceholder = num => !num || /x/i.test(num);          // number not filled in yet

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 3500);
}

/* ---------- WhatsApp ---------- */
function openWhatsApp(type, text) {
  const num = numberFor(type);
  if (isPlaceholder(num)) {
    toast('Add your WhatsApp number in data.js first (see README).');
    return;
  }
  window.open(`https://wa.me/${num}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
}

function buy(p, colourName) {
  const colour = colourName || (p.colours[0] && p.colours[0].name) || '-';
  const text = SITE.messageTemplate
    .replace('{name}', p.name).replace('{colour}', colour)
    .replace('{price}', money(p.price)).replace('{id}', p.id);
  openWhatsApp(typeOf(p), text);
}

/* ---------- product card ---------- */
function cardHTML(p) {
  const dots = p.colours.map(c => `<span class="dot" style="background:${c.hex}" title="${c.name}"></span>`).join('');
  const sale = p.oldPrice > p.price ? `<span class="badge">-${Math.round((p.oldPrice - p.price) / p.oldPrice * 100)}%</span>` : '';
  const old = p.oldPrice > p.price ? `<del>${money(p.oldPrice)}</del>` : '';
  return `
    <article class="product" data-id="${p.id}">
      <button class="p-img" data-view="${p.id}" aria-label="View ${p.name}">
        ${sale}<img src="${p.images[0]}" alt="${p.name}" loading="lazy">
      </button>
      <h3>${p.name}</h3>
      <p class="price"><strong>${money(p.price)}</strong> ${old}</p>
      <div class="dots">${dots}</div>
      <div class="card-actions">
        <button class="btn btn-small btn-outline" data-view="${p.id}">View</button>
        <button class="btn btn-small btn-dark" data-buy="${p.id}">Buy</button>
      </div>
    </article>`;
}

function fill(gridId, list) {
  $(gridId).innerHTML = list.map(cardHTML).join('');
}

/* ---------- build the page ---------- */
$('#category-grid').innerHTML = CATEGORIES.map(c => `
  <a href="#shop" class="cat-card" data-filter="${c.id}">
    <img src="${c.image}" alt="${c.name}" loading="lazy">
    <span class="cat-label"><b>${c.name}</b><small>Shop now &rarr;</small></span>
  </a>`).join('') + `
  <a href="#best" class="cat-card">
    <img src="${(typeof PICTURES !== 'undefined' && PICTURES.bestSellersCard) || 'images/h-satin.jpg'}" alt="Best sellers" loading="lazy">
    <span class="cat-label"><b>Best Sellers</b><small>Shop now &rarr;</small></span>
  </a>`;

fill('#new-grid',      PRODUCTS.filter(p => p.sections.includes('new')));
fill('#frequent-grid', PRODUCTS.filter(p => p.sections.includes('frequent')));
fill('#best-grid',     PRODUCTS.filter(p => p.sections.includes('best')));

/* Shop All with filters */
const filterDefs = [{ id: 'all', name: 'All' }, { id: 'hijabs', name: 'All Hijabs' }, { id: 'veils', name: 'Face Veils' }]
  .concat(CATEGORIES.filter(c => c.type === 'hijabs').map(c => ({ id: c.id, name: c.name })));
$('#filters').innerHTML = filterDefs.map(f => `<button class="filter" data-filter="${f.id}">${f.name}</button>`).join('');

function applyFilter(id) {
  const list = PRODUCTS.filter(p => id === 'all' || typeOf(p) === id || p.category === id);
  fill('#shop-grid', list);
  $$('#filters .filter').forEach(b => b.classList.toggle('active', b.dataset.filter === id));
}
applyFilter('all');
$$('#filters .filter').forEach(b => b.addEventListener('click', () => applyFilter(b.dataset.filter)));
// category cards, banners and "view all" links apply a filter before scrolling
document.addEventListener('click', e => {
  const link = e.target.closest('a[data-filter]');
  if (link) applyFilter(link.dataset.filter);
});

/* ---------- contact, footer details from data.js ---------- */
$$('[data-phone]').forEach(el => el.textContent = SITE.phoneDisplay[el.dataset.phone]);
$$('[data-chat]').forEach(btn => btn.addEventListener('click', () =>
  openWhatsApp(btn.dataset.chat, `Hello ${SITE.name}, I would like to ask about your ${btn.dataset.chat}.`)));
$$('[data-site="address"]').forEach(el => el.textContent = SITE.address);
$$('[data-site="hours"]').forEach(el => el.textContent = SITE.hours);
$$('[data-site="email-link"]').forEach(el => { el.textContent = SITE.email; el.href = 'mailto:' + SITE.email; });
$$('[data-social]').forEach(a => a.href = SITE.social[a.dataset.social] || '#');
$('#year').textContent = new Date().getFullYear();

/* ---------- product pop-up ---------- */
const dlg = $('#product-dialog');
let current = null, currentColour = null;

function openProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  current = p;
  currentColour = p.colours[0] ? p.colours[0].name : '';

  $('#pd-cat').textContent = categoryOf(p).name;
  $('#pd-title').textContent = p.name;
  $('#pd-price').innerHTML = `<strong>${money(p.price)}</strong>` + (p.oldPrice > p.price ? ` <del>${money(p.oldPrice)}</del>` : '');
  $('#pd-desc').textContent = p.description;
  $('#pd-details').innerHTML = p.details.map(d => `<li>${d}</li>`).join('');

  // gallery
  const main = $('#pd-main');
  main.src = p.images[0]; main.alt = p.name;
  $('#pd-thumbs').innerHTML = p.images.map((src, i) =>
    `<button class="thumb${i === 0 ? ' active' : ''}" data-src="${src}" aria-label="Photo ${i + 1}"><img src="${src}" alt=""></button>`).join('');

  // colours
  $('#pd-colour-name').textContent = currentColour;
  $('#pd-colours').innerHTML = p.colours.map((c, i) =>
    `<button class="swatch${i === 0 ? ' active' : ''}" data-colour="${c.name}" style="background:${c.hex}" aria-label="${c.name}" title="${c.name}"></button>`).join('');

  // related: same category first, then same type
  const rel = PRODUCTS.filter(x => x.id !== p.id && x.category === p.category)
    .concat(PRODUCTS.filter(x => x.id !== p.id && x.category !== p.category && typeOf(x) === typeOf(p))).slice(0, 4);
  $('#pd-related').innerHTML = rel.map(r => `
    <button class="related" data-view="${r.id}"><img src="${r.images[0]}" alt="${r.name}"><span>${r.name}</span><b>${money(r.price)}</b></button>`).join('');

  if (!dlg.open) { dlg.showModal(); document.body.style.overflow = 'hidden'; }
  dlg.scrollTop = 0;
}

dlg.addEventListener('close', () => { document.body.style.overflow = ''; });
$('#pd-close').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });      // click outside closes
$('#pd-buy').addEventListener('click', () => current && buy(current, currentColour));
$('#pd-thumbs').addEventListener('click', e => {
  const t = e.target.closest('.thumb'); if (!t) return;
  $('#pd-main').src = t.dataset.src;
  $$('#pd-thumbs .thumb').forEach(b => b.classList.toggle('active', b === t));
});
$('#pd-colours').addEventListener('click', e => {
  const s = e.target.closest('.swatch'); if (!s) return;
  currentColour = s.dataset.colour;
  $('#pd-colour-name').textContent = currentColour;
  $$('#pd-colours .swatch').forEach(b => b.classList.toggle('active', b === s));
});

// View / Buy buttons anywhere on the page
document.addEventListener('click', e => {
  const v = e.target.closest('[data-view]');
  if (v) { openProduct(v.dataset.view); return; }
  const b = e.target.closest('[data-buy]');
  if (b) buy(PRODUCTS.find(p => p.id === b.dataset.buy));
});

/* ---------- menu ---------- */
const menuBtn = $('#menu-toggle'), nav = $('#main-nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
$$('a', nav).forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false');
}));

/* highlight the menu link of the section being viewed */
const links = $$('.main-nav a');
const ids = ['home', 'new', 'frequent', 'best', 'shop', 'about', 'contact'];
const observer = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
ids.forEach(id => observer.observe(document.getElementById(id)));
