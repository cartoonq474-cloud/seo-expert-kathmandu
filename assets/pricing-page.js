(() => {
  const filterButtons = Array.from(document.querySelectorAll('[data-pr-filter]'));
  const planCards = Array.from(document.querySelectorAll('[data-pr-plan]'));
  const statusEl = document.getElementById('pr-filter-status');

  const groupLabels = {
    all: 'all engagement tiers',
    strategy: 'Strategy only',
    management: 'Ongoing management',
    scale: 'Content & scale'
  };

  function applyFilter(filterKey) {
    let visibleCount = 0;

    planCards.forEach(card => {
      const group = card.getAttribute('data-pr-group') || '';
      const matches = filterKey === 'all' || group === filterKey;
      card.hidden = !matches;
      if (matches) visibleCount++;
    });

    filterButtons.forEach(btn => {
      const selected = btn.getAttribute('data-pr-filter') === filterKey;
      btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });

    if (statusEl) {
      const label = groupLabels[filterKey] || filterKey;
      statusEl.textContent = `Showing ${visibleCount} of ${planCards.length} plans (${label})`;
    }
  }

  if (filterButtons.length && planCards.length) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        applyFilter(btn.getAttribute('data-pr-filter') || 'all');
      });
    });
  }
})();
