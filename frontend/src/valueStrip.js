import { ICONS } from './icons.js';

const VALUES = [
  { icon: 'gem', title: 'Quality is our priority', copy: 'Every piece is checked for finish, fit and fabric before it reaches you.' },
  { icon: 'shield', title: 'Simple & unique', copy: 'Considered designs you won\u2019t find on every rack — elegant, never loud.' },
  { icon: 'truck', title: 'Countrywide delivery', copy: 'Wherever you are, we get your order to your door.' },
];

export function valueStrip() {
  const section = document.createElement('section');
  section.className = 'value-strip';
  section.innerHTML = `
    <div class="container value-grid">
      ${VALUES.map(
        (v) => `
        <div class="value-item">
          <span class="value-icon">${ICONS[v.icon]}</span>
          <h3>${v.title}</h3>
          <p>${v.copy}</p>
        </div>`
      ).join('')}
    </div>
  `;
  return section;
}