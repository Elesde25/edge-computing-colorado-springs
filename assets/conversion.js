(() => {
  'use strict';
  // Never include URLs, link text, form values or customer details in these events.
  const service = document.currentScript?.dataset.service;
  const services = new Set(['phone-tablet-repair', 'computer-laptop-repair', 'custom-gaming-pc-builds', 'mobile-car-audio-installation']);
  const emit = (event, params = {}) => {
    (window.dataLayer = window.dataLayer || []).push({ event, ...params });
  };
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (/^tel:/i.test(href)) emit('click_to_call');
    if (/^sms:/i.test(href)) emit('click_to_text');
    if (link.hash === '#repair-terms') {
      const terms = document.getElementById('repair-terms');
      if (terms) terms.open = true;
    }
  });
  if (services.has(service)) emit('service_page_view', { service_category: service });
  const form = document.getElementById('repair-request');
  if (form) {
    let started = false;
    form.addEventListener('input', () => {
      if (!started) { started = true; emit('quote_form_start'); }
    });
    form.addEventListener('edge:quote-success', () => {
      emit('generate_lead');
      started = false;
    });
  }
  if (location.hash === '#repair-terms') {
    const terms = document.getElementById('repair-terms');
    if (terms) terms.open = true;
  }
})();
