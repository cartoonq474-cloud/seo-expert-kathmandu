(() => {
  const forms = Array.from(document.querySelectorAll('form[data-web3forms]'));
  if (!forms.length) return;

  function normalizeWebsite(input) {
    if (!input) return;
    const raw = input.value.trim();
    if (!raw) {
      if (input.value !== '') input.value = '';
      return;
    }
    if (!/^[a-z][a-z0-9+.-]*:/i.test(raw) && /^[^\s/]+\.[^\s]+$/i.test(raw)) {
      input.value = 'https://' + raw;
    } else if (raw !== input.value) {
      input.value = raw;
    }
  }

  forms.forEach(form => {
    const websiteInput = form.querySelector('input[name="Website"]');
    const submitBtn = form.querySelector('button[type="submit"]');
    const statusEl = form.querySelector('[data-form-status]');
    const contextEl = form.querySelector('#ct-form-context');
    let isSubmitting = false;

    if (websiteInput) {
      websiteInput.addEventListener('blur', () => normalizeWebsite(websiteInput));
      websiteInput.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
          normalizeWebsite(websiteInput);
        }
      });
    }

    if (submitBtn && websiteInput) {
      submitBtn.addEventListener('click', () => normalizeWebsite(websiteInput));
    }

    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (isSubmitting) return;

      if (websiteInput) {
        normalizeWebsite(websiteInput);
      }

      if (!form.reportValidity()) {
        return;
      }

      const botcheck = form.querySelector('input[name="botcheck"]');
      if (botcheck && botcheck.checked) {
        return;
      }

      isSubmitting = true;
      const originalBtnText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending\u2026';
      }
      form.setAttribute('aria-busy', 'true');

      if (statusEl) {
        statusEl.hidden = true;
        statusEl.textContent = '';
        delete statusEl.dataset.state;
      }

      const formData = new FormData(form);
      const baseSubject = formData.get('subject');
      const service = formData.get('Service');
      if (typeof baseSubject === 'string' && baseSubject && typeof service === 'string' && service) {
        formData.set('subject', `${baseSubject} (${service})`);
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData,
          signal: controller.signal
        });
        const data = await response.json().catch(() => null);

        if (response.ok && data && data.success === true) {
          form.reset();
          if (contextEl) {
            contextEl.textContent = '';
          }
          if (statusEl) {
            statusEl.hidden = false;
            statusEl.dataset.state = 'success';
            statusEl.setAttribute('role', 'status');
            statusEl.textContent = 'Thank you \u2014 your enquiry has been sent to Bishal Oli. No booking is confirmed yet; Bishal will review your details and reply by email.';
          }
        } else {
          const detail = data && typeof data.message === 'string' && data.message.trim()
            ? ` (${data.message.trim()})`
            : '';
          if (statusEl) {
            statusEl.hidden = false;
            statusEl.dataset.state = 'error';
            statusEl.setAttribute('role', 'alert');
            statusEl.textContent = `Sorry, your enquiry could not be sent right now${detail}. Please email bishaloli610@gmail.com or call +977 9866735560 directly.`;
          }
        }
      } catch (err) {
        if (statusEl) {
          const reason = err && err.name === 'AbortError'
            ? 'The request timed out'
            : 'A network error interrupted delivery';
          statusEl.hidden = false;
          statusEl.dataset.state = 'error';
          statusEl.setAttribute('role', 'alert');
          statusEl.textContent = `${reason}. Your message was not lost \u2014 please try again, or contact bishaloli610@gmail.com or +977 9866735560 directly.`;
        }
      } finally {
        clearTimeout(timeoutId);
        isSubmitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
        form.removeAttribute('aria-busy');
      }
    });
  });
})();
