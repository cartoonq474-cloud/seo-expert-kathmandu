(() => {
  const header = document.querySelector('.site-header');
  const toggle = header && header.querySelector('.nav-toggle');
  const panel = document.getElementById('site-nav-panel');
  const backdrop = document.querySelector('[data-nav-backdrop]');
  if (!header || !toggle || !panel || !backdrop) return;

  const desktopMq = window.matchMedia('(min-width: 901px)');
  let isOpen = false;

  function syncHeaderHeight() {
    const h = Math.round(header.getBoundingClientRect().height);
    if (h > 0) {
      header.style.setProperty('--header-h', `${h}px`);
    }
  }

  function setOpen(open, restoreFocus = false) {
    isOpen = Boolean(open);
    if (isOpen) {
      syncHeaderHeight();
    }
    header.classList.toggle('is-nav-open', isOpen);
    document.body.classList.toggle('nav-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    backdrop.hidden = !isOpen;
    if (!isOpen && restoreFocus) {
      toggle.focus();
    }
  }

  toggle.addEventListener('click', () => {
    setOpen(!isOpen);
  });

  backdrop.addEventListener('click', () => {
    setOpen(false);
  });

  panel.addEventListener('click', event => {
    if (isOpen && event.target.closest('a')) {
      setOpen(false);
    }
  });

  document.addEventListener('click', event => {
    if (isOpen && !header.contains(event.target) && !backdrop.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', event => {
    if (isOpen && event.key === 'Escape') {
      setOpen(false, true);
    }
  });

  function onBreakpointChange() {
    if (desktopMq.matches && isOpen) {
      setOpen(false);
    }
  }

  if (desktopMq.addEventListener) {
    desktopMq.addEventListener('change', onBreakpointChange);
  } else if (desktopMq.addListener) {
    desktopMq.addListener(onBreakpointChange);
  }

  window.addEventListener('resize', () => {
    if (isOpen) {
      syncHeaderHeight();
    }
  }, { passive: true });
})();
