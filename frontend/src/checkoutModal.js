export function checkoutModal() {
  const modal = document.createElement('div');
  modal.className = 'checkout-modal';
  modal.hidden = true;

  modal.innerHTML = `
    <div class="checkout-modal-overlay"></div>
    <div class="checkout-modal-content">
      <div class="checkout-modal-header">
        <h2>Checkout</h2>
        <button class="checkout-modal-close" aria-label="Close checkout">
          <span>✕</span>
        </button>
      </div>
      <div class="checkout-modal-body">
        <p>Checkout functionality coming soon...</p>
      </div>
    </div>
  `;

  const closeBtn = modal.querySelector('.checkout-modal-close');
  const overlay = modal.querySelector('.checkout-modal-overlay');

  const handleClose = () => {
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
  };

  closeBtn.addEventListener('click', handleClose);
  overlay.addEventListener('click', handleClose);

  modal.open = () => {
    modal.hidden = false;
    document.body.classList.add('no-scroll');
  };

  return modal;
}
