(() => {
  'use strict';
  const form = document.querySelector('#repair-request');
  const status = document.querySelector('#quote-status');
  if (!form || !status || !window.fetch || !window.FormData) return;
  const button = form.querySelector('button[type="submit"]');
  let sending = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;
    sending = true;
    button.disabled = true;
    status.textContent = 'Sending your request…';
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 15000) : null;
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
        ...(controller ? { signal: controller.signal } : {}),
      });
      const data = await response.json();
      if (!response.ok || data?.ok !== true) throw new Error('Request not confirmed');
      form.reset();
      status.textContent = 'Request received. We’ll contact you to discuss the repair. This is not an appointment confirmation.';
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'quote_request_sent' });
    } catch {
      status.textContent = 'We couldn’t confirm delivery. Your details are still here. Try again or call (719) 407-4918.';
    } finally {
      if (timer !== null) clearTimeout(timer);
      sending = false;
      button.disabled = false;
    }
  });
})();