import { ICONS } from './icons.js';

const METHODS = [
  { icon: 'phone', name: 'M-Pesa', copy: 'Pay instantly via Lipa na M-Pesa at checkout.' },
  { icon: 'phone', name: 'Airtel Money', copy: 'Pay instantly via Airtel Money at checkout.' },
  { icon: 'card', name: 'Card Payment', copy: 'Visa &amp; Mastercard accepted, securely processed.' },
];

export function paymentSection() {
  const section = document.createElement('section');
  section.id = 'payment';
  section.className = 'section payment-section';
  section.innerHTML = `
    <div class="container">
      <div class="section-head center">
        <p class="eyebrow">Secure Checkout</p>
        <h2>Pay your way</h2>
        <p>Choose whichever payment method suits you — all securely processed at checkout.</p>
      </div>
      <div class="payment-grid">
        ${METHODS.map(
          (m) => `
          <div class="payment-card">
            <span class="payment-icon">${ICONS[m.icon]}</span>
            <h3>${m.name}</h3>
            <p>${m.copy}</p>
          </div>`
        ).join('')}
      </div>
    </div>
  `;
  return section;
}
