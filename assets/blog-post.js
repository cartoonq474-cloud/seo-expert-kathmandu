(function () {
  var progressBar = document.querySelector('.bp-progress__bar');
  var article = document.querySelector('.bp-article');
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.bp-toc-list a[href^="#"]'));
  var tocBox = document.querySelector('.bp-toc-box');
  var desktopMq = window.matchMedia('(min-width: 1220px)');

  // 1. Reading progress bar across the main article
  if (progressBar && article) {
    var ticking = false;

    function updateProgress() {
      ticking = false;
      var rect = article.getBoundingClientRect();
      var articleTop = rect.top + window.scrollY;
      var scrollable = Math.max(1, article.offsetHeight - window.innerHeight * 0.65);
      var scrolled = Math.max(0, Math.min(1, (window.scrollY - articleTop + 120) / scrollable));
      progressBar.style.setProperty('--read-progress', scrolled.toFixed(4));
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateProgress();
  }

  // 2. Table of Contents scroll-spy & mobile drawer auto-collapse
  if (tocLinks.length) {
    var linkById = Object.create(null);
    var targets = [];

    tocLinks.forEach(function (link) {
      var id = (link.getAttribute('href') || '').slice(1);
      if (!id) return;
      if (!linkById[id]) {
        linkById[id] = [];
        var el = document.getElementById(id);
        if (el) targets.push(el);
      }
      linkById[id].push(link);
    });

    function setActiveToc(activeId) {
      tocLinks.forEach(function (link) {
        var isMatch = (link.getAttribute('href') || '').slice(1) === activeId;
        link.classList.toggle('is-active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    if (targets.length && 'IntersectionObserver' in window) {
      var visibleMap = Object.create(null);
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var id = entry.target.getAttribute('data-toc-target') || entry.target.id;
          visibleMap[id] = entry.isIntersecting;
        });
        for (var i = 0; i < targets.length; i++) {
          if (visibleMap[targets[i].id]) {
            setActiveToc(targets[i].id);
            break;
          }
        }
      }, {
        rootMargin: '-18% 0px -68% 0px',
        threshold: 0
      });

      targets.forEach(function (el) {
        var section = el.closest('.bp-section');
        var observeEl = section || el;
        observeEl.setAttribute('data-toc-target', el.id);
        observer.observe(observeEl);
      });
    }

    if (targets.length) {
      setActiveToc(targets[0].id);
    }

    function syncTocBox() {
      if (tocBox) tocBox.open = desktopMq.matches;
    }
    syncTocBox();
    if (desktopMq.addEventListener) desktopMq.addEventListener('change', syncTocBox);

    if (tocBox) {
      tocBox.addEventListener('click', function (e) {
        if (desktopMq.matches) {
          if (e.target.closest('summary')) e.preventDefault();
          return;
        }
        if (e.target.closest('a[href^="#"]')) tocBox.open = false;
      });
    }
  }

  // 3. Social share URLs & Copy Link action
  var canonicalEl = document.querySelector('link[rel="canonical"]');
  var pageUrl = (canonicalEl && canonicalEl.href) ? canonicalEl.href : window.location.href;
  var h1El = document.querySelector('h1');
  var pageTitle = h1El ? h1El.textContent.trim() : document.title;
  var encodedUrl = encodeURIComponent(pageUrl);
  var encodedTitle = encodeURIComponent(pageTitle);

  var shareMap = {
    linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodedUrl,
    x: 'https://twitter.com/intent/tweet?url=' + encodedUrl + '&text=' + encodedTitle,
    facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + encodedUrl,
    whatsapp: 'https://api.whatsapp.com/send?text=' + encodeURIComponent(pageTitle + ' ' + pageUrl)
  };

  Array.prototype.forEach.call(document.querySelectorAll('[data-share]'), function (el) {
    var network = el.getAttribute('data-share');
    if (shareMap[network]) {
      el.setAttribute('href', shareMap[network]);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    }
  });

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-copy-link]'), function (btn) {
    var timerId = null;
    btn.addEventListener('click', function () {
      var container = btn.closest('.bp-share-bar, .bp-side-share') || document;
      var statusEl = container.querySelector('[data-copy-status]');

      copyText(pageUrl).then(function () {
        btn.classList.add('is-copied');
        if (statusEl) statusEl.textContent = 'Link copied!';
        if (timerId) window.clearTimeout(timerId);
        timerId = window.setTimeout(function () {
          btn.classList.remove('is-copied');
          if (statusEl) statusEl.textContent = '';
        }, 2400);
      }).catch(function () {
        if (statusEl) statusEl.textContent = 'Copy failed — please copy the address bar URL.';
      });
    });
  });
})();
