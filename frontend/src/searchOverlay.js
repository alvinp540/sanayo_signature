import { ICONS } from './icons.js';
import { PRODUCTS, formatPrice } from './products.js';
import { addToCart } from './cart.js';

export function searchOverlay() {
  const el = document.createElement('div');
  el.className = 'drawer-overlay search-overlay';
  el.hidden = true;
  el.innerHTML = `
    <div class="search-panel" role="dialog" aria-label="Search products" aria-modal="true">
      <div class="search-bar">
        ${ICONS.search}
        <input type="search" placeholder="Search dresses, handbags, shoes…" aria-label="Search products" data-search-input />
        <button class="icon-btn" aria-label="Close search" data-close>${ICONS.close}</button>
      </div>
      <div class="search-results" data-search-results></div>
    </div>
  `;

  function close() {
    el.hidden = true;
    document.body.classList.remove('no-scroll');
  }

  el.addEventListener('click', (e) => {
    if (e.target === el) close();
  });
  el.querySelector('[data-close]').addEventListener('click', close);

  const input = el.querySelector('[data-search-input]');
  const results = el.querySelector('[data-search-results]');

  function renderResults(query) {
    const q = query.trim().toLowerCase();
    const matches = q ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(q) || p.category.includes(q)) : [];

    if (!q) {
      results.innerHTML = `<p class="search-hint">Try “dress”, “bag”, or “shoe”.</p>`;
      return;
    }
    if (matches.length === 0) {
      results.innerHTML = `<p class="search-hint">No matches for “${query}”. Try another search.</p>`;
      return;
    }

    results.innerHTML = matches
      .map(
        (p) => `
        <div class="search-result" data-id="${p.id}">
          <span class="search-result-name">${p.name}</span>
          <span class="search-result-price">${formatPrice(p.price)}</span>
          <button class="btn btn-outline" data-add>Add</button>
        </div>`
      )
      .join('');

    results.querySelectorAll('.search-result').forEach((row) => {
      const id = row.dataset.id;
      const product = PRODUCTS.find((p) => p.id === id);
      row.querySelector('[data-add]').addEventListener('click', () => {
        addToCart({ id: product.id, name: product.name, price: product.price, category: product.category });
      });
    });
  }

  input.addEventListener('input', () => renderResults(input.value));
  renderResults('');

  el.open = () => {
    el.hidden = false;
    document.body.classList.add('no-scroll');
    input.value = '';
    renderResults('');
    setTimeout(() => input.focus(), 50);
  };

  return el;
}