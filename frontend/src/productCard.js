import { ICONS } from './icons.js';
import { formatPrice } from './products.js';
import { addToCart } from './cart.js';

const ICON_BY_CATEGORY = { dresses: 'dress', handbags: 'bag', shoes: 'shoe' };

export function productCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';

  const mediaContent = product.image
    ? `<img src="${product.image}" alt="${product.name}" loading="lazy" />`
    : `
      <div class="product-placeholder">
        <span class="product-placeholder-icon">${ICONS[ICON_BY_CATEGORY[product.category]]}</span>
        <span class="product-placeholder-label">Photo coming soon</span>
      </div>
    `;

  card.innerHTML = `
    <div class="product-media">
      ${mediaContent}
      <button class="product-wishlist" aria-label="Add ${product.name} to wishlist">${ICONS.heart}</button>
    </div>
    <div class="product-info">
      <h3 class="product-name">${product.name}</h3>
      <p class="product-price">${formatPrice(product.price)}</p>
      <button class="btn btn-outline product-add" type="button">
        ${ICONS.cart} Add to cart
      </button>
    </div>
  `;

  card.querySelector('.product-add').addEventListener('click', () => {
    addToCart({ id: product.id, name: product.name, price: product.price, category: product.category });
  });

  return card;
}