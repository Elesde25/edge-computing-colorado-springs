(() => {
  'use strict';
  const form = document.querySelector('#repair-request');
  const status = document.querySelector('#quote-status');
  if (!form || !status || !window.fetch || !window.FormData) return;
  const phone = form.querySelector('#quote-phone');
  const email = form.querySelector('#quote-email');
  const zip = form.querySelector('#quote-zip');
  const preference = form.querySelector('#quote-preference');
  function validateContact() {
    phone.required = !email.value.trim();
    email.required = !phone.value.trim();
    zip.required = preference.value === 'Mobile service (additional fee)';
  }
  form.addEventListener('input', validateContact);
  form.addEventListener('change', validateContact);
  window.addEventListener('pageshow', validateContact);
  validateContact();
  const button = form.querySelector('button[type="submit"]');
  let sending = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;
    validateContact();
    if (!form.reportValidity()) return;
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
      validateContact();
      status.textContent = 'Thanks for your request! We’ll review your device information and contact you about pricing, availability and next steps. Your appointment is not booked until confirmed.';
      form.dispatchEvent(new Event('edge:quote-success'));
    } catch {
      status.textContent = 'We couldn’t confirm delivery. Your details are still here. Try again or call (719) 407-4918.';
    } finally {
      if (timer !== null) clearTimeout(timer);
      sending = false;
      button.disabled = false;
    }
  });
})();