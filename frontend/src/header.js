import { ICONS } from './icons.js';
import { getCount, subscribe } from './cart.js';

export function header() {
  const el = document.createElement('header');
  el.className = 'site-header';
  el.innerHTML = `
    <div class="container header-inner">
      <button class="menu-toggle" aria-label="Open menu" aria-expanded="false">
        ${ICONS.menu}
      </button>

      <a href="#home" class="brand">
        <span class="brand-mark">S</span>
        <span class="brand-text">
          <span class="brand-name">Sanayo</span>
          <span class="brand-sub">Signature Collection</span>
        </span>
      </a>

      <nav class="main-nav" aria-label="Primary">
        <a href="#dresses">Dresses</a>
        <a href="#handbags">Handbags</a>
        <a href="#shoes">Shoes</a>
        <a href="#delivery">Delivery</a>
        <a href="#contact">Contact</a>
      </nav>

      <div class="header-tools">
        <button class="icon-btn" aria-label="Search products" data-action="open-search">${ICONS.search}</button>
        <button class="icon-btn" aria-label="View wishlist" data-action="open-wishlist">${ICONS.heart}</button>
        <button class="icon-btn" aria-label="Account">${ICONS.user}</button>
        <button class="icon-btn cart-btn" aria-label="View cart" data-action="open-cart">
          ${ICONS.cart}
          <span class="cart-count" data-cart-count>0</span>
        </button>
      </div>
    </div>

    <div class="mobile-nav" hidden>
      <a href="#dresses">Dresses</a>
      <a href="#handbags">Handbags</a>
      <a href="#shoes">Shoes</a>
      <a href="#delivery">Delivery</a>
      <a href="#contact">Contact</a>
    </div>
  `;

  const menuToggle = el.querySelector('.menu-toggle');
  const mobileNav = el.querySelector('.mobile-nav');
  menuToggle.addEventListener('click', () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.innerHTML = isOpen ? ICONS.menu : ICONS.close;
  });

  mobileNav.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      mobileNav.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.innerHTML = ICONS.menu;
    })
  );

  subscribe((items) => {
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    el.querySelectorAll('[data-cart-count]').forEach((badge) => {
      badge.textContent = String(count);
      badge.classList.toggle('is-visible', count > 0);
    });
  });

  return el;
}