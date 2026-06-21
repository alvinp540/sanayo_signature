import { CATEGORIES, PRODUCTS } from './products.js';
import { productCard } from './productCard.js';
import { ribbonDivider } from './ribbonDivider.js';

export function categoryShowcase() {
  const section = document.createElement('section');
  section.className = 'section showcase';
  section.id = 'shop';

  section.innerHTML = `
    <div class="container">
      <div class="section-head center">
        <p class="eyebrow">Online Shop</p>
        <h2>Shop the Signature Edit</h2>
        <p>Three categories, each chosen for everyday wear that still feels special.</p>
      </div>

      <div class="category-tabs" role="tablist" aria-label="Product categories">
        <button class="category-tab is-active" data-category="all" role="tab" aria-selected="true">All</button>
        ${CATEGORIES.map(
          (c) => `<button class="category-tab" data-category="${c.id}" role="tab" aria-selected="false">${c.label}</button>`
        ).join('')}
      </div>

      <div class="product-grid" data-product-grid></div>
    </div>
  `;

  const grid = section.querySelector('[data-product-grid]');
  const tabs = section.querySelectorAll('.category-tab');

  function render(category) {
    grid.innerHTML = '';
    const list = category === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);
    list.forEach((p) => grid.appendChild(productCard(p)));
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      render(tab.dataset.category);
    });
  });

  render('all');

  // Anchor sub-sections so #dresses / #handbags / #shoes nav links work
  CATEGORIES.forEach((c) => {
    const anchor = document.createElement('span');
    anchor.id = c.id;
    anchor.className = 'visually-hidden';
    section.prepend(anchor);
  });

  const wrapper = document.createElement('div');
  wrapper.appendChild(section);
  wrapper.insertAdjacentHTML('beforeend', ribbonDivider(true));
  return wrapper;
}