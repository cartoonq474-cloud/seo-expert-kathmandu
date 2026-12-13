(() => {
  const section = document.querySelector('.services-scroll');
  if (!section) return;
  const track = section.querySelector('.services-track');
  const controls = section.querySelector('.services-controls');
  const [left, right] = controls.querySelectorAll('button');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;

  function update() {
    frame = 0;
    const max = track.scrollWidth - track.clientWidth;
    controls.hidden = max <= 2;
    left.disabled = track.scrollLeft <= 2;
    right.disabled = track.scrollLeft >= max - 2;
  }

  function scroll(direction) {
    const distance = track.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    track.scrollBy({left: direction * distance, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
  }

  left.addEventListener('click', () => scroll(-1));
  right.addEventListener('click', () => scroll(1));
  track.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(update);
  }, {passive: true});
  // Native touch, trackpad, scrollbar and keyboard scrolling remain available.
  new ResizeObserver(update).observe(track);
  update();
})();
