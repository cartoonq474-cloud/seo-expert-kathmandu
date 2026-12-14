(() => {
  const filterButtons = Array.from(document.querySelectorAll('[data-cs-filter]'));
  const caseCards = Array.from(document.querySelectorAll('[data-cs-case]'));
  const caseGroups = Array.from(document.querySelectorAll('[data-cs-group]'));
  const statusEl = document.getElementById('cs-filter-status');

  const categoryLabels = {
    all: 'all engagements',
    'travel-trekking': 'Travel & Trekking',
    ecommerce: 'E-commerce',
    'saas-ai': 'B2B SaaS & AI',
    publishing: 'Publishing'
  };

  function applyFilter(filterKey) {
    let visibleCount = 0;

    caseCards.forEach(card => {
      const cat = card.getAttribute('data-cs-category') || '';
      const matches = filterKey === 'all' || cat === filterKey;
      card.hidden = !matches;
      if (matches) visibleCount++;
    });

    caseGroups.forEach(group => {
      const hasVisible = Array.from(group.querySelectorAll('[data-cs-case]')).some(c => !c.hidden);
      group.hidden = !hasVisible;
    });

    filterButtons.forEach(btn => {
      const isSelected = btn.getAttribute('data-cs-filter') === filterKey;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    if (statusEl) {
      const label = categoryLabels[filterKey] || filterKey;
      statusEl.textContent = `Showing ${visibleCount} of ${caseCards.length} case studies (${label})`;
    }
  }

  if (filterButtons.length && caseCards.length) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        applyFilter(btn.getAttribute('data-cs-filter') || 'all');
      });
    });
  }

  // Accessible evidence screenshot lightbox using native <dialog>.
  const dialog = document.getElementById('cs-evidence-dialog');
  const dialogTitle = document.getElementById('cs-lightbox-title');
  const dialogMedia = document.getElementById('cs-lightbox-media');
  const dialogCaption = document.getElementById('cs-lightbox-caption');
  const dialogSource = document.getElementById('cs-lightbox-source');
  const dialogClose = document.getElementById('cs-lightbox-close');
  const triggers = Array.from(document.querySelectorAll('[data-lightbox-trigger]'));
  let lastTrigger = null;

  if (dialog && typeof dialog.showModal === 'function' && dialogMedia && triggers.length) {
    triggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        lastTrigger = trigger;
        const src = trigger.getAttribute('data-lightbox-src') || '';
        const alt = trigger.getAttribute('data-lightbox-alt') || '';
        const title = trigger.getAttribute('data-lightbox-title') || 'Evidence capture';
        const caption = trigger.getAttribute('data-lightbox-caption') || '';

        if (dialogTitle) dialogTitle.textContent = title;
        let dialogImg = dialogMedia.querySelector('img');
        if (!dialogImg) {
          dialogImg = document.createElement('img');
          dialogImg.id = 'cs-lightbox-img';
          dialogMedia.appendChild(dialogImg);
        }
        dialogImg.src = src;
        dialogImg.alt = alt;
        if (dialogCaption) dialogCaption.textContent = caption;
        if (dialogSource) dialogSource.href = src;

        dialog.showModal();
        if (dialogClose) dialogClose.focus();
      });
    });

    if (dialogClose) {
      dialogClose.addEventListener('click', () => {
        dialog.close();
      });
    }

    dialog.addEventListener('click', event => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener('close', () => {
      dialogMedia.textContent = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    });
  }
})();
