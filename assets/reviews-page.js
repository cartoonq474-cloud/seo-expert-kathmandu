(() => {
  const page = document.querySelector('.reviews-page');
  if (!page) return;

  const cards = [...page.querySelectorAll('.rv-card[data-platform]')];
  const platformGroup = page.querySelector('[data-platform-filter]');
  const serviceGroup = page.querySelector('[data-service-filter]');
  const statusEl = page.querySelector('.rv-filter-status');
  const resetBtns = [...page.querySelectorAll('[data-reset-filters]')];
  const emptyState = page.querySelector('.rv-empty-state');

  let activePlatform = 'all';
  let activeService = 'all';

  const platformNames = {
    all: '',
    google: 'Google',
    facebook: 'Facebook',
    linkedin: 'LinkedIn',
    trustpilot: 'Trustpilot',
    goodfirms: 'GoodFirms'
  };

  const serviceNames = {
    all: '',
    strategy: 'Strategy & Roadmap',
    local: 'Local SEO',
    technical: 'Technical & Audit',
    content: 'Content & Semantic',
    ai: 'AI Search & Authority'
  };

  function setPressed(group, attr, value) {
    if (!group) return;
    [...group.querySelectorAll('button')].forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset[attr] === value));
    });
  }

  function applyFilters() {
    let visible = 0;
    cards.forEach(card => {
      const matchPlatform = activePlatform === 'all' || card.dataset.platform === activePlatform;
      const matchService = activeService === 'all' || card.dataset.service === activeService;
      const show = matchPlatform && matchService;
      card.hidden = !show;
      if (show) visible++;
    });

    const isFiltered = activePlatform !== 'all' || activeService !== 'all';
    if (statusEl) {
      const parts = [];
      if (activePlatform !== 'all' && platformNames[activePlatform]) parts.push(platformNames[activePlatform]);
      if (activeService !== 'all' && serviceNames[activeService]) parts.push(serviceNames[activeService]);
      const qualifier = parts.length ? ` (${parts.join(' · ')})` : '';
      statusEl.innerHTML = `Showing <strong>${visible}</strong> of ${cards.length} reviews${qualifier}`;
    }

    resetBtns.forEach(btn => {
      if (btn.closest('.rv-filter-meta')) btn.hidden = !isFiltered;
    });

    if (emptyState) emptyState.hidden = visible !== 0;
    refreshCollapse();
  }

  if (platformGroup) {
    platformGroup.addEventListener('click', event => {
      const btn = event.target.closest('button[data-platform]');
      if (!btn) return;
      activePlatform = btn.dataset.platform;
      setPressed(platformGroup, 'platform', activePlatform);
      applyFilters();
    });
  }

  if (serviceGroup) {
    serviceGroup.addEventListener('click', event => {
      const btn = event.target.closest('button[data-service]');
      if (!btn) return;
      activeService = btn.dataset.service;
      setPressed(serviceGroup, 'service', activeService);
      applyFilters();
    });
  }

  resetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activePlatform = 'all';
      activeService = 'all';
      setPressed(platformGroup, 'platform', 'all');
      setPressed(serviceGroup, 'service', 'all');
      applyFilters();
    });
  });

  // Read more / Read less progressive toggle for longer review copy.
  cards.forEach(card => {
    const button = card.querySelector('.rv-read-more');
    if (!button) return;
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') !== 'true';
      card.classList.toggle('is-expanded', expanded);
      button.setAttribute('aria-expanded', String(expanded));
      button.firstChild.textContent = expanded ? 'Read less' : 'Read more';
    });
  });

  function refreshCollapse() {
    cards.forEach(card => {
      if (card.hidden) return;
      const copy = card.querySelector('.rv-text');
      const button = card.querySelector('.rv-read-more');
      if (!copy || !button) return;
      const wasExpanded = card.classList.contains('is-expanded');
      card.classList.remove('is-collapsible', 'is-expanded');
      const lineHeight = parseFloat(getComputedStyle(copy).lineHeight) || 26;
      const long = copy.scrollHeight > lineHeight * 4 + 3;
      card.classList.toggle('is-collapsible', long);
      if (long && wasExpanded) card.classList.add('is-expanded');
      button.hidden = !long;
    });
  }

  window.addEventListener('resize', () => requestAnimationFrame(refreshCollapse), { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refreshCollapse);
  applyFilters();

  // Video preview modal for placeholder video testimonial slots.
  const dialog = page.querySelector('.rv-dialog');
  if (dialog) {
    let opener = null;
    page.addEventListener('click', event => {
      const trigger = event.target.closest('[data-preview-title]');
      if (!trigger) return;
      opener = trigger;
      const heading = dialog.querySelector('h3');
      if (heading) heading.textContent = `${trigger.dataset.previewTitle} · video preview`;
      dialog.showModal();
    });

    dialog.querySelectorAll('.rv-dialog-close, [data-close-preview]').forEach(btn => {
      btn.addEventListener('click', () => dialog.close());
    });

    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        dialog.close();
      }
    });

    dialog.addEventListener('close', () => {
      opener?.focus({ preventScroll: true });
    });
  }
})();
