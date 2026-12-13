(() => {
  const selector = document.querySelector('.industry-selector');
  if (!selector) return;
  const cards = [...selector.querySelectorAll('.industry-card')];
  const buttons = cards.map(card => card.querySelector('.industry-trigger'));
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const hoverInput = matchMedia('(hover: hover)');
  const instruction = document.querySelector('.industry-instruction');
  function updateInstruction() {
    if (instruction) instruction.textContent = hoverInput.matches ? 'Hover over an industry to explore the approach.' : 'Tap an industry to explore the approach.';
  }
  updateInstruction();
  hoverInput.addEventListener('change', updateInstruction);
  selector.classList.add('is-enhanced');
  let revealTimer;

  function select(index, reveal = false) {
    cards.forEach((card, i) => {
      const active = i === index;
      card.classList.toggle('is-active', active);
      buttons[i].setAttribute('aria-expanded', String(active));
      card.querySelector('.industry-detail').hidden = !active;
      card.querySelector('.industry-cue').textContent = active ? '−' : '+';
    });
    clearTimeout(revealTimer);
    if (reveal) revealTimer = setTimeout(() => {
      const card = cards[index];
      if (innerWidth > 680 && innerWidth <= 1100) {
        const viewport = selector.getBoundingClientRect();
        const box = card.getBoundingClientRect();
        selector.scrollBy({left:box.left - viewport.left - (viewport.width - box.width) / 2,behavior:reducedMotion.matches ? 'instant' : 'smooth'});
      } else if (innerWidth <= 680 && card.getBoundingClientRect().top < 12) {
        card.scrollIntoView({block:'start',behavior:reducedMotion.matches ? 'instant' : 'smooth'});
      }
    }, reducedMotion.matches || innerWidth <= 680 ? 0 : 360);
  }
  let pointerX;
  let pointerY;
  selector.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    // Expanding a card shifts its neighbors. Only a real pointer movement
    // selects another card, so the layout cannot trigger a hover cascade.
    if (event.clientX === pointerX && event.clientY === pointerY) return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    const card = event.target.closest('.industry-card');
    if (card && !card.classList.contains('is-active')) select(cards.indexOf(card));
  });
  selector.addEventListener('pointerleave', () => { pointerX = pointerY = undefined; });
  buttons.forEach((button, index) => {
    button.addEventListener('focus', () => {
      if (button.matches(':focus-visible')) select(index, true);
    });
    // Touch and assistive technology retain an activation fallback.
    button.addEventListener('click', () => select(index, true));
    button.addEventListener('keydown', event => {
      const targets = {ArrowRight:(index + 1) % cards.length,ArrowDown:(index + 1) % cards.length,ArrowLeft:(index + cards.length - 1) % cards.length,ArrowUp:(index + cards.length - 1) % cards.length,Home:0,End:cards.length - 1};
      if (!(event.key in targets)) return;
      event.preventDefault();
      const target = targets[event.key];
      buttons[target].focus({preventScroll:true});
      select(target,true);
    });
  });
  select(0);
})();
