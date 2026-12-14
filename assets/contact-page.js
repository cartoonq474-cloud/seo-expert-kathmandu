(() => {
  const selectEl = document.getElementById('ct-service');
  const contextEl = document.getElementById('ct-form-context');
  const formEl = document.getElementById('enquiry-form');
  const nameEl = document.getElementById('ct-name');
  const triggers = Array.from(document.querySelectorAll('[data-select-service]'));

  const hashToService = {
    '#audit': 'SEO audit',
    '#consultation': 'Strategic consultation (NPR 40,000/month)',
    '#project': 'Strategy + implementation'
  };

  function setServiceChoice(serviceValue, focusForm) {
    if (!selectEl || !serviceValue) return;
    const match = Array.from(selectEl.options).find(opt => opt.value === serviceValue || opt.text === serviceValue);
    if (!match) return;
    selectEl.value = match.value;
    if (contextEl) {
      contextEl.textContent = `Selected enquiry type: ${match.text}. Add your website and goals below.`;
    }
    if (focusForm && formEl) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      formEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      if (nameEl) {
        setTimeout(() => nameEl.focus({ preventScroll: true }), reduced ? 0 : 280);
      }
    }
  }

  triggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-select-service');
      setServiceChoice(val, true);
    });
  });

  if (window.location.hash && hashToService[window.location.hash]) {
    setServiceChoice(hashToService[window.location.hash], false);
  }

  window.addEventListener('hashchange', () => {
    if (window.location.hash && hashToService[window.location.hash]) {
      setServiceChoice(hashToService[window.location.hash], false);
    }
  });
})();
