/* Menu page renderer + Café / Kitchen / Bar filter */
(() => {
  'use strict';
  const data = window.MU_MENU || [];
  const host = document.getElementById('menu');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tag = { cafe: 'Café', kitchen: 'Kitchen', bar: 'Bar' };
  const badges = f => (f || '').split('').map(k => ({
    s: '<i class="badge badge--s" title="House specialty" aria-label="House specialty">★</i>',
    v: '<i class="badge badge--v" title="Vegetarian" aria-label="Vegetarian">V</i>',
    h: '<i class="badge badge--h" title="Spicy" aria-label="Spicy">🌶</i>'
  }[k] || '')).join('');
  const price = p => p == null
    ? '<span class="item__price na">Ask us</span>'
    : `<span class="item__price">₱${esc(typeof p === 'number' ? p.toLocaleString('en-PH') : p)}</span>`;

  host.innerHTML = data.map(cat => `
    <section class="cat" id="${cat.id}" data-group="${cat.group}" aria-labelledby="h-${cat.id}">
      <div class="cat__head">
        <span class="cat__tag">${tag[cat.group]}</span>
        <h2 id="h-${cat.id}">${esc(cat.title)}</h2>
        ${cat.note ? `<p>${esc(cat.note)}</p>` : ''}
      </div>
      ${cat.sections.map(sec => `
        <div class="sub">
          ${sec.title ? `<h3>${esc(sec.title)}</h3>` : ''}
          ${sec.note ? `<p>${esc(sec.note)}</p>` : ''}
          <ul class="items">
            ${sec.items.map(([name, p, desc, flags]) => `
              <li class="item">
                <span class="item__name">${esc(name)} ${badges(flags)}</span>
                ${price(p)}
                ${desc ? `<p class="item__desc">${esc(desc)}</p>` : ''}
              </li>`).join('')}
          </ul>
        </div>`).join('')}
    </section>`).join('');

  const buttons = [...document.querySelectorAll('[data-filter]')];
  const cats = [...host.querySelectorAll('.cat')];
  const apply = f => {
    buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === f));
    cats.forEach(c => { c.hidden = f !== 'all' && c.dataset.group !== f; });
  };
  buttons.forEach(b => b.addEventListener('click', () => {
    apply(b.dataset.filter);
    history.replaceState(null, '', b.dataset.filter === 'all' ? location.pathname : `#${b.dataset.filter}`);
  }));

  // deep links: #bar, #cafe, #kitchen filter; #coffee, #breakfast etc. scroll to the category
  const h = location.hash.slice(1);
  if (tag[h]) apply(h);
  else if (h) {
    const el = document.getElementById(h);
    if (el) requestAnimationFrame(() => el.scrollIntoView());
  }
  document.querySelectorAll('[data-year]').forEach(e => (e.textContent = new Date().getFullYear()));
})();
