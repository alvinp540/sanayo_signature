import { ICONS } from './icons.js';
import { getItems, setQty, removeFromCart, getTotal, subscribe } from './cart.js';
import { formatPrice } from './products.js';

export function cartDrawer() {
  const el = document.createElement('div');
  el.className = 'drawer-overlay';
  el.hidden = true;
  el.innerHTML = `
    <aside class="drawer" role="dialog" aria-label="Shopping cart" aria-modal="true">
      <div class="drawer-head">
        <h2>Your Cart</h2>
        <button class="icon-btn" aria-label="Close cart" data-close>${ICONS.close}</button>
      </div>
      <div class="drawer-body" data-cart-body></div>
      <div class="drawer-foot">
        <div class="drawer-total">
          <span>Total</span>
          <span data-cart-total>KSh 0</span>
        </div>
        <button class="btn btn-primary drawer-checkout" type="button">Checkout</button>
        <p class="drawer-note">Pay via M-Pesa, Airtel Money or Card at checkout.</p>
      </div>
    </aside>
  `;

  function close() {
    el.hidden = true;
    document.body.classList.remove('no-scroll');
  }

  el.addEventListener('click', (e) => {
    if (e.target === el) close();
  });
  el.querySelector('[data-close]').addEventListener('click', close);

  const body = el.querySelector('[data-cart-body]');
  const totalEl = el.querySelector('[data-cart-total]');
  const checkoutBtn = el.querySelector('.drawer-checkout');

  checkoutBtn.addEventListener('click', () => {
    if (getItems().length === 0) return;
    el.dispatchEvent(new CustomEvent('open-checkout', { bubbles: true }));
  });

  subscribe((items) => {
    totalEl.textContent = formatPrice(getTotal());

    if (items.length === 0) {
      body.innerHTML = `<p class="drawer-empty">Your cart is empty. Start adding pieces you love.</p>`;
      return;
    }

    body.innerHTML = items
      .map(
        (i) => `
        <div class="cart-line" data-id="${i.id}">
          <div class="cart-line-info">
            <p class="cart-line-name">${i.name}</p>
            <p class="cart-line-price">${formatPrice(i.price)}</p>
          </div>
          <div class="cart-line-qty">
            <button data-action="dec" aria-label="Decrease quantity">${ICONS.minus}</button>
            <span>${i.qty}</span>
            <button data-action="inc" aria-label="Increase quantity">${ICONS.plus}</button>
          </div>
          <button class="cart-line-remove" data-action="remove" aria-label="Remove ${i.name}">${ICONS.trash}</button>
        </div>`
      )
      .join('');

    body.querySelectorAll('.cart-line').forEach((line) => {
      const id = line.dataset.id;
      const item = items.find((i) => i.id === id);
      line.querySelector('[data-action="inc"]').addEventListener('click', () => setQty(id, item.qty + 1));
      line.querySelector('[data-action="dec"]').addEventListener('click', () => setQty(id, item.qty - 1));
      line.querySelector('[data-action="remove"]').addEventListener('click', () => removeFromCart(id));
    });
  });

  el.open = () => {
    el.hidden = false;
    document.body.classList.add('no-scroll');
  };

  return el;
}