import { ribbonDivider } from './ribbonDivider.js';

export function hero() {
  const section = document.createElement('section');
  section.id = 'home';
  section.className = 'hero';
  section.innerHTML = `
    <div class="container hero-inner">
      <p class="eyebrow">Quality Is Our Priority</p>
      <h1 class="hero-title">
        Simple. Elegant.<br />
        <span class="hero-title-accent">Unmistakably you.</span>
      </h1>
      <p class="hero-copy">
        The Sanayo Signature Collection brings considered dresses, handbags and
        shoes to your doorstep — designed to feel unique, priced to feel fair,
        delivered wherever you are in the country.
      </p>
      <div class="hero-actions">
        <a href="#dresses" class="btn btn-primary">Shop the collection</a>
        <a href="#delivery" class="btn btn-outline">How delivery works</a>
      </div>

      <dl class="hero-stats">
        <div>
          <dt>Nationwide</dt>
          <dd>delivery coverage</dd>
        </div>
        <div>
          <dt>3</dt>
          <dd>signature categories</dd>
        </div>
        <div>
          <dt>M-Pesa, Airtel &amp; Card</dt>
          <dd>secure checkout</dd>
        </div>
      </dl>
    </div>
    ${ribbonDivider()}
  `;
  return section;
}