import { ICONS } from './icons.js';

export function deliverySection() {
  const section = document.createElement('section');
  section.id = 'delivery';
  section.className = 'section delivery-section section-tint';
  section.innerHTML = `
    <div class="container delivery-grid">
      <div class="delivery-copy">
        <p class="eyebrow">Delivery</p>
        <h2>We deliver countrywide</h2>
        <p>
          No matter which town or county you're shopping from, Sanayo gets your
          order to you. Place your order online, choose your delivery point, and
          track it through to your doorstep or nearest pickup station.
        </p>
        <ul class="delivery-steps">
          <li><span class="step-num">1</span> Place your order &amp; confirm payment</li>
          <li><span class="step-num">2</span> We pack &amp; dispatch within 24–48 hours</li>
          <li><span class="step-num">3</span> Courier delivers countrywide to your chosen point</li>
        </ul>
        <a href="#contact" class="btn btn-gold">Ask about delivery to your area</a>
      </div>
      <div class="delivery-visual" aria-hidden="true">
        <span class="delivery-icon">${ICONS.truck}</span>
        <p>Door &amp; pickup-station delivery available nationwide</p>
      </div>
    </div>
  `;
  return section;
}