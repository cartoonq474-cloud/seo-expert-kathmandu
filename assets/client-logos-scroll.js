(() => {
  const viewport = document.querySelector('.trust-logos-viewport');
  if (!viewport) return;
  const track = viewport.querySelector('.trust-logos-track');
  const original = track.querySelector('.trust-logos');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const copy = original.cloneNode(true);
  copy.classList.add('trust-logos-copy');
  copy.setAttribute('aria-hidden', 'true');
  copy.removeAttribute('aria-label');
  copy.querySelectorAll('a').forEach(link => link.tabIndex = -1);
  track.append(copy);

  let userPaused = false;
  let hovering = false;
  let focused = false;
  let visible = false;
  let position = viewport.scrollLeft;
  let lastTime = 0;
  let frame = 0;
  const shouldRun = () => !userPaused && !hovering && !focused && visible && !document.hidden && !reducedMotion.matches;

  function tick(time) {
    frame = 0;
    if (!shouldRun()) return;
    const distance = original.getBoundingClientRect().width;
    if (lastTime && distance > 0) {
      position = (position + Math.min(time - lastTime, 64) * 0.028) % distance;
      viewport.scrollLeft = position;
    }
    lastTime = time;
    frame = requestAnimationFrame(tick);
  }

  function update() {
    copy.hidden = reducedMotion.matches;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    position = viewport.scrollLeft;
    if (shouldRun()) frame = requestAnimationFrame(tick);
  }

  function pauseForInteraction() {
    userPaused = true;
    update();
  }

  viewport.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { hovering = true; update(); } });
  viewport.addEventListener('pointerleave', () => { hovering = false; update(); });
  viewport.addEventListener('pointerdown', pauseForInteraction, {passive:true});
  viewport.addEventListener('wheel', pauseForInteraction, {passive:true});
  viewport.addEventListener('focusin', () => { focused = true; update(); });
  viewport.addEventListener('focusout', () => {
    requestAnimationFrame(() => { focused = viewport.contains(document.activeElement); update(); });
  });
  document.addEventListener('visibilitychange', update);
  reducedMotion.addEventListener('change', update);
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; update(); }).observe(viewport);
  new ResizeObserver(update).observe(original);
  update();
})();
