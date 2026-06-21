/**
 * The Sanayo "ribbon seam" divider — the page's signature element.
 * A draped gold thread between sections, echoing a tailor's seam line.
 * Used sparingly: once between hero/categories, once before footer.
 */
export function ribbonDivider(flip = false) {
  return `
    <div class="ribbon-divider ${flip ? 'flip' : ''}" aria-hidden="true">
      <svg viewBox="0 0 1200 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,40 C200,90 350,-10 600,40 C850,90 1000,-10 1200,40"
              fill="none" stroke="url(#ribbonGrad)" stroke-width="2.5" />
        <path d="M0,46 C200,96 350,-4 600,46 C850,96 1000,-4 1200,46"
              fill="none" stroke="var(--color-lilac)" stroke-width="1" opacity="0.7" />
        <defs>
          <linearGradient id="ribbonGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="var(--color-gold)" />
            <stop offset="50%" stop-color="var(--color-orchid)" />
            <stop offset="100%" stop-color="var(--color-gold)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  `;
}