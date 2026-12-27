(() => {
  const section = document.querySelector('.client-reviews');
  if (!section) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const dialog = section.querySelector('.cr-dialog');
  let opener = null;

  section.querySelectorAll('[data-review-tabs]').forEach(tablist => {
    const tabs = [...tablist.children];
    tablist.setAttribute('role', 'tablist');
    function select(tab, focus = false) {
      tabs.forEach(item => {
        const selected = item === tab;
        item.setAttribute('role', 'tab');
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(item.getAttribute('aria-controls'));
        panel.setAttribute('role', 'tabpanel');
        panel.tabIndex = 0;
        panel.hidden = !selected;
      });
      if (focus) tab.focus();
      section.dispatchEvent(new Event('reviewtabchange'));
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next === undefined) return;
        event.preventDefault();
        select(tabs[next], true);
      });
    });
    select(tabs[0]);
  });

  // Live client videos play inside the modal; remaining slots show an honest preview.
  const playerWrap = dialog.querySelector('.cr-dialog-player');
  const videoEl = playerWrap?.querySelector('video');
  const posterWrap = dialog.querySelector('.cr-dialog-poster');
  const titleEl = dialog.querySelector('h3');
  const metaEl = dialog.querySelector('.cr-dialog-meta');
  const descEl = dialog.querySelector('#cr-dialog-description');
  const defaultDescription = descEl ? descEl.textContent : '';

  section.addEventListener('click', event => {
    const videoCard = event.target.closest('[data-video-card]');
    const videoTrigger = event.target.closest('[data-video-trigger]') || videoCard?.querySelector('[data-video-trigger]');
    if (videoTrigger && videoEl && playerWrap && posterWrap) {
      event.preventDefault();
      opener = videoTrigger;
      const videoSrc = videoTrigger.getAttribute('href');
      const posterImg = videoCard?.querySelector('.cr-video-poster');
      dialog.classList.add('is-video-mode');
      posterWrap.hidden = true;
      playerWrap.hidden = false;
      videoEl.poster = posterImg ? posterImg.getAttribute('src') : '';
      if (videoEl.getAttribute('src') !== videoSrc) {
        videoEl.src = videoSrc;
        videoEl.load();
      } else {
        videoEl.currentTime = 0;
      }
      if (titleEl) titleEl.textContent = videoTrigger.dataset.videoTitle || 'Client video testimonial';
      if (metaEl) {
        const meta = videoTrigger.dataset.videoMeta || '';
        metaEl.textContent = meta;
        metaEl.hidden = !meta;
      }
      if (descEl) descEl.textContent = videoTrigger.dataset.videoSummary || '';
      dialog.showModal();
      videoEl.play().catch(() => {});
      section.dispatchEvent(new Event('reviewtabchange'));
      return;
    }

    const trigger = event.target.closest('[data-preview-title]');
    if (!trigger) return;
    opener = trigger;
    dialog.classList.remove('is-video-mode');
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
    if (playerWrap) playerWrap.hidden = true;
    if (posterWrap) posterWrap.hidden = false;
    if (metaEl) {
      metaEl.textContent = '';
      metaEl.hidden = true;
    }
    if (descEl) descEl.textContent = defaultDescription;
    if (titleEl) titleEl.textContent = `${trigger.dataset.previewTitle} · video preview`;
    dialog.showModal();
    section.dispatchEvent(new Event('reviewtabchange'));
  });
  dialog.querySelectorAll('.cr-dialog-close, [data-close-preview]').forEach(button => {
    button.addEventListener('click', () => dialog.close());
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
    opener?.focus({preventScroll:true});
    section.dispatchEvent(new Event('reviewtabchange'));
  });

  // Text collections are native scrolling lists, with no clones or forced slides.
  section.querySelectorAll('[data-review-collection]').forEach(collection => {
    const viewport = collection.querySelector('.cr-review-scroll');
    const cards = [...collection.querySelectorAll('.cr-text-card')];
    const controls = collection.querySelector('.cr-scroll-controls');
    const previous = controls.querySelector('[data-review-direction="-1"]');
    const next = controls.querySelector('[data-review-direction="1"]');
    let frame = 0;

    function updateRange() {
      if (!viewport.clientWidth) return;
      const maximum = viewport.scrollWidth - viewport.clientWidth;
      previous.disabled = viewport.scrollLeft <= 2;
      next.disabled = viewport.scrollLeft >= maximum - 2;
      controls.hidden = maximum < 2;
    }
    function move(direction) {
      const gap = parseFloat(getComputedStyle(viewport.firstElementChild).columnGap) || 0;
      viewport.scrollBy({left:direction * (cards[0].getBoundingClientRect().width + gap), behavior:reducedMotion.matches ? 'instant' : 'smooth'});
    }
    controls.querySelectorAll('button').forEach(button => {
      button.addEventListener('click', () => move(Number(button.dataset.reviewDirection)));
    });
    viewport.addEventListener('keydown', event => {
      if (event.target !== viewport) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        move(event.key === 'ArrowRight' ? 1 : -1);
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        viewport.scrollTo({left:event.key === 'Home' ? 0 : viewport.scrollWidth, behavior:reducedMotion.matches ? 'instant' : 'smooth'});
      }
    });
    cards.forEach(card => {
      const button = card.querySelector('.cr-read-more');
      button.addEventListener('click', () => {
        const expanded = button.getAttribute('aria-expanded') !== 'true';
        card.classList.toggle('is-expanded', expanded);
        button.setAttribute('aria-expanded', String(expanded));
        button.firstChild.textContent = expanded ? 'Read less' : 'Read more';
      });
    });
    function refresh() {
      if (!viewport.clientWidth) return;
      cards.forEach(card => {
        const copy = card.querySelector('.cr-review-text');
        const button = card.querySelector('.cr-read-more');
        const long = copy.scrollHeight > parseFloat(getComputedStyle(copy).lineHeight) * 4 + 2;
        card.classList.toggle('is-collapsible', long);
        button.hidden = !long;
      });
      updateRange();
    }
    viewport.addEventListener('scroll', () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {frame = 0;updateRange();});
    }, {passive:true});
    section.addEventListener('reviewtabchange', refresh);
    new ResizeObserver(refresh).observe(viewport);
    document.fonts.ready.then(refresh);
    refresh();
  });

  // Manual scrolling keeps the video row controllable without a pause button.
  section.querySelectorAll('.cr-scroll').forEach(viewport => {
    viewport.addEventListener('keydown', event => {
      if (event.target !== viewport) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        viewport.scrollBy({left:event.key === 'ArrowRight' ? 310 : -310, behavior:reducedMotion.matches ? 'instant' : 'smooth'});
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        viewport.scrollTo({left:event.key === 'Home' ? 0 : viewport.scrollWidth, behavior:reducedMotion.matches ? 'instant' : 'smooth'});
      }
    });
  });
})();
