(() => {
  const timeline = document.querySelector('.delivery-timeline');
  const section = document.querySelector('.engineering-section');
  if (!timeline || !section) return;

  const stack = section.querySelector('.engineering-stack');
  const cards = [...stack.children];
  const header = document.querySelector('.site-header');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function fitStack() {
    const headerHeight = header && getComputedStyle(header).position === 'sticky'
      ? header.getBoundingClientRect().height : 0;
    const top = Math.ceil(headerHeight + 24);
    section.style.setProperty('--method-stack-top', `${top}px`);
    // When zoom, a short window, or wrapped copy would hide a card, use normal flow.
    const required = top + (cards.length - 1) * 16
      + Math.max(...cards.map(card => card.getBoundingClientRect().height)) + 32;
    stack.classList.toggle('stack-disabled', required > window.innerHeight);
  }

  fitStack();
  window.addEventListener('resize', fitStack, {passive:true});
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(fitStack);
    if (header) observer.observe(header);
    cards.forEach(card => observer.observe(card));
  }

  // Animate on entry, rather than hiding pending content. Failure leaves everything readable.
  if (!('IntersectionObserver' in window) || !('animate' in Element.prototype)) return;
  const animations = new Set();
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      reveal.unobserve(entry.target);
      if (reducedMotion.matches) return;
      const animation = entry.target.animate([
        {opacity:0.35, transform:'translateY(16px)'},
        {opacity:1, transform:'translateY(0)'}
      ], {duration:550, easing:'cubic-bezier(.22,1,.36,1)'});
      animations.add(animation);
      animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
    });
  }, {threshold:0.12});
  timeline.querySelectorAll('.delivery-step').forEach(row => reveal.observe(row));
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) animations.forEach(animation => animation.cancel());
  });
})();
