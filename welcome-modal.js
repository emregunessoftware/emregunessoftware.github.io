(() => {
  'use strict';

  const STORAGE_KEY = 'eg_welcome_seen';

  function initWelcomeModal() {
    const dialog = document.getElementById('welcome-modal');
    if (!dialog) return;

    const closeBtn = dialog.querySelector('.welcome-close-btn');
    const continueBtn = document.getElementById('welcome-continue-btn');
    let isClosing = false;
    let lastFocus = null;

    function openModal() {
      if (dialog.open) return;
      isClosing = false;
      lastFocus = document.activeElement;
      dialog.classList.remove('is-closing');
      try {
        dialog.showModal();
        document.documentElement.classList.add('welcome-open');
        if (continueBtn) continueBtn.focus({ preventScroll: true });
      } catch (e) {
        dialog.setAttribute('open', '');
      }
    }

    function closeModal() {
      if (!dialog.open || isClosing) return;
      isClosing = true;
      try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch (err) {}
      dialog.classList.add('is-closing');
      document.documentElement.classList.remove('welcome-open');
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(() => {
        try { dialog.close(); } catch (e) { dialog.removeAttribute('open'); }
        dialog.classList.remove('is-closing');
        isClosing = false;
        if (lastFocus && typeof lastFocus.focus === 'function') {
          lastFocus.focus({ preventScroll: true });
        }
      }, prefersReducedMotion ? 0 : 280);
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (continueBtn) continueBtn.addEventListener('click', closeModal);
    dialog.addEventListener('pointerdown', (e) => { if (e.target === dialog) closeModal(); });
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); closeModal(); });

    window.openWelcomeModal = openModal;
    window.closeWelcomeModal = closeModal;

    // Do not auto-block the initial hero screen; open only when explicitly requested via URL or trigger
    const urlParams = new URLSearchParams(window.location.search);
    const forceShow = urlParams.has('welcome') || urlParams.has('popup') || urlParams.has('modal');
    if (forceShow) {
      setTimeout(openModal, 250);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWelcomeModal);
  } else {
    initWelcomeModal();
  }
})();
