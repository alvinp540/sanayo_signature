export function footer() {
  const el = document.createElement('footer');
  el.id = 'contact';
  el.className = 'site-footer';
  el.innerHTML = `
    <div class="container footer-grid">
      <div class="footer-brand">
        <span class="brand-mark">S</span>
        <p>Sanayo Signature Collection — simple, elegant and unique, at an affordable price.</p>
      </div>

      <div class="footer-col">
        <h4>Shop</h4>
        <ul>
          <li><a href="#dresses">Dresses</a></li>
          <li><a href="#handbags">Handbags</a></li>
          <li><a href="#shoes">Shoes</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Customer Care</h4>
        <ul>
          <li><a href="#delivery">Delivery information</a></li>
          <li><a href="#payment">Payment methods</a></li>
          <li><a href="mailto:hello@sanayosignature.co.ke">hello@sanayosignature.co.ke</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Stay in touch</h4>
        <form class="newsletter-form" data-newsletter>
          <label for="newsletter-email" class="visually-hidden">Email address</label>
          <input id="newsletter-email" type="email" placeholder="Your email" required />
          <button type="submit" class="btn btn-gold">Join</button>
        </form>
        <p class="newsletter-note" data-newsletter-note></p>
      </div>
    </div>
    <div class="footer-base container">
      <p>&copy; ${new Date().getFullYear()} Sanayo Signature Collection. All rights reserved.</p>
    </div>
  `;

  const form = el.querySelector('[data-newsletter]');
  const note = el.querySelector('[data-newsletter-note]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    note.textContent = 'Thanks — you\u2019re on the list.';
    form.reset();
  });

  return el;
}