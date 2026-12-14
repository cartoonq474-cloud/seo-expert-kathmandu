(function () {
  var toolbar = document.querySelector('.blog-toolbar');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.blog-filter-btn[data-filter]'));
  var searchInput = document.getElementById('blog-search');
  var status = document.getElementById('blog-filter-status');
  var resetBtn = document.getElementById('blog-reset-btn');
  var emptyState = document.getElementById('blog-empty');
  var emptyResetBtn = document.getElementById('blog-empty-reset');
  var featured = document.querySelector('.blog-featured');
  var grid = document.querySelector('.blog-grid');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.blog-grid > .blog-card'));

  if (!toolbar || !buttons.length || !status) return;

  var items = (featured ? [featured] : []).concat(cards);
  var totalCount = items.length;
  var activeFilter = 'all';
  var activeLabel = 'All posts';
  var searchQuery = '';

  function updateView() {
    var q = searchQuery.trim().toLowerCase();
    var visibleCount = 0;
    var gridVisibleCount = 0;

    items.forEach(function (el) {
      var cat = el.getAttribute('data-category') || '';
      var haystack = el.getAttribute('data-search') || '';
      var matchesCat = activeFilter === 'all' || cat === activeFilter;
      var matchesSearch = !q || haystack.indexOf(q) !== -1;
      var show = matchesCat && matchesSearch;
      el.hidden = !show;
      if (show) {
        visibleCount++;
        if (el.classList.contains('blog-card')) gridVisibleCount++;
      }
    });

    if (grid) {
      grid.hidden = gridVisibleCount === 0;
    }
    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }

    var isFiltered = activeFilter !== 'all' || q !== '';
    if (resetBtn) {
      resetBtn.hidden = !isFiltered;
    }

    if (!isFiltered) {
      status.textContent = 'Showing all ' + totalCount + ' articles';
    } else if (visibleCount === 0) {
      status.textContent = 'No matching articles';
    } else if (q && activeFilter !== 'all') {
      status.textContent = 'Showing ' + visibleCount + ' of ' + totalCount + ' articles in ' + activeLabel + ' for "' + searchQuery.trim() + '"';
    } else if (q) {
      status.textContent = 'Showing ' + visibleCount + ' of ' + totalCount + ' articles for "' + searchQuery.trim() + '"';
    } else {
      status.textContent = 'Showing ' + visibleCount + ' of ' + totalCount + ' articles in ' + activeLabel;
    }
  }

  function setFilter(key) {
    activeFilter = key || 'all';
    buttons.forEach(function (btn) {
      var isMatch = btn.getAttribute('data-filter') === activeFilter;
      btn.setAttribute('aria-pressed', String(isMatch));
      if (isMatch) {
        activeLabel = btn.textContent.replace(/\s*\(\d+\)\s*$/, '').trim();
      }
    });
    updateView();
  }

  function resetAll() {
    if (searchInput) searchInput.value = '';
    searchQuery = '';
    setFilter('all');
  }

  toolbar.hidden = false;

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setFilter(btn.getAttribute('data-filter'));
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value;
      updateView();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetAll);
  }

  if (emptyResetBtn) {
    emptyResetBtn.addEventListener('click', function () {
      resetAll();
      if (searchInput) searchInput.focus();
    });
  }

  toolbar.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      resetAll();
      buttons[0].focus();
    }
  });

  updateView();
})();
