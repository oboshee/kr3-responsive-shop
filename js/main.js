document.addEventListener('DOMContentLoaded', () => {
  // ---- Модальное окно (только на index.html) ----
  const modal = document.getElementById('modal');
  const openBtn = document.getElementById('open-modal');
  const closeBtn = document.querySelector('.modal__close');

  if (modal && openBtn && closeBtn) {
    // Изначально скрыто для AT
    modal.setAttribute('aria-hidden', 'true');

    // Focus trap
    const trapFocus = (e) => {
      if (e.key !== 'Tab') return;
      const focusable = modal.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    const openModal = () => {
      modal.classList.add('modal--open');
      modal.setAttribute('aria-hidden', 'false');
      const first = modal.querySelector('input');
      if (first) first.focus();
      document.addEventListener('keydown', trapFocus);
    };

    const closeModal = () => {
      modal.classList.remove('modal--open');
      modal.setAttribute('aria-hidden', 'true');
      document.removeEventListener('keydown', trapFocus);
      if (openBtn) openBtn.focus();
    };

    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('modal--open')) closeModal();
    });
  }

  // ---- Сообщение после отправки формы ----
  const forms = document.querySelectorAll('form');
  if (forms.length === 0) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);

  let timer;
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      toast.textContent = form.dataset.success || 'Заявка успешно оформлена! Мы свяжемся с вами.';
      toast.classList.add('toast--show');
      form.reset();
      if (modal && modal.contains(form)) closeModal();
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove('toast--show'), 4000);
    });
  });
});