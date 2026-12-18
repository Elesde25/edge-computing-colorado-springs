(() => {
  window.dataLayer = window.dataLayer || [];
  const pagePath = location.pathname;
  document.addEventListener('click', event => {
    const link = event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.startsWith('tel:')) {
      window.dataLayer.push({ event: 'click_call', page_path: pagePath });
    } else if (href.startsWith('sms:')) {
      window.dataLayer.push({ event: 'click_text', page_path: pagePath });
    } else if (href.includes('request-a-quote')) {
      window.dataLayer.push({ event: 'click_quote', page_path: pagePath });
    }
  });
})();
