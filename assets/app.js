// Spitaweb landing helpers (mobile menu + WhatsApp deep link)
// Keep this file dependency-free (static site friendly).

(function () {
  const body = document.body;
  const toggle = document.querySelector('.mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.querySelector('.mobile-overlay');

  // WhatsApp: set your real number here (international format, no +)
  // Example AR: 54 + area + number. If you don't want a fixed number, keep empty.
  const WHATSAPP_NUMBER = '5492615955430';

  function openMenu() {
    if (!drawer) return;
    body.classList.add('mobile-open');
    toggle?.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
  }

  function closeMenu() {
    if (!drawer) return;
    body.classList.remove('mobile-open');
    toggle?.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
  }

  // Toggle
  if (toggle) {
    toggle.addEventListener('click', () => {
      const isOpen = body.classList.contains('mobile-open');
      if (isOpen) closeMenu();
      else openMenu();
    });
  }

  // Close controls
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;

    // Any element marked as close
    if (t.closest('[data-mobile-close]')) {
      e.preventDefault();
      closeMenu();
      return;
    }

    // Close when tapping a drawer link
    if (t.closest('#mobile-drawer a')) {
      closeMenu();
    }
  });

  // Escape closes
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // WhatsApp links: any element with data-wa
  function waUrl(message) {
    const text = encodeURIComponent(message || 'Hola, quiero una demo de Spitaweb.');
    if (WHATSAPP_NUMBER && WHATSAPP_NUMBER.trim().length > 0) {
      return `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${text}`;
    }
    // Fallback: open WhatsApp chooser
    return `https://wa.me/?text=${text}`;
  }

  document.addEventListener('click', (e) => {
    const el = e.target instanceof Element ? e.target.closest('[data-wa]') : null;
    if (!el) return;
    e.preventDefault();
    const msg = el.getAttribute('data-wa') || '';
    window.open(waUrl(msg), '_blank', 'noopener');
  });
})();
