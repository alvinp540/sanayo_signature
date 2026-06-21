import './styles/tokens.css';
import './styles/base.css';
import './styles/header.css';
import './styles/hero.css';
import './styles/showcase.css';
import './styles/sections.css';
import './styles/drawer.css';
import './styles/checkout.css';
import './styles/footer.css';

import { header } from './header.js';
import { hero } from './hero.js';
import { valueStrip } from './valueStrip.js';
import { categoryShowcase } from './categoryShowcase.js';
import { deliverySection } from './deliverySection.js';
import { paymentSection } from './paymentSection.js';
import { footer } from './footer.js';
import { cartDrawer } from './cartDrawer.js';
import { searchOverlay } from './searchOverlay.js';
import { checkoutModal } from './checkoutModal.js';

const app = document.getElementById('app');

const cart = cartDrawer();
const search = searchOverlay();
const checkout = checkoutModal();

app.append(
  header(),
  hero(),
  valueStrip(),
  categoryShowcase(),
  deliverySection(),
  paymentSection(),
  footer(),
  cart,
  search,
  checkout
);

cart.addEventListener('open-checkout', () => {
  cart.hidden = true;
  checkout.open();
});

// Wire header tool buttons to their overlays
document.querySelectorAll('[data-action="open-cart"]').forEach((btn) =>
  btn.addEventListener('click', () => cart.open())
);
document.querySelectorAll('[data-action="open-search"]').forEach((btn) =>
  btn.addEventListener('click', () => search.open())
);
document.querySelectorAll('[data-action="open-wishlist"]').forEach((btn) =>
  btn.addEventListener('click', () => {
    // Wishlist is a skeleton hook for now — same overlay pattern as cart/search
    // once wishlist state is added to src/cart.js (or a sibling wishlist.js).
    alert('Wishlist coming soon — heart icons are wired and ready for this feature.');
  })
);

// Close any open overlay on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    cart.hidden = true;
    search.hidden = true;
    checkout.hidden = true;
    document.body.classList.remove('no-scroll');
  }
});