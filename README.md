# Edge Computing of Colorado Springs site

This static site publishes from the root of `main` through GitHub Pages.

- The repair quote form lives at `/request-a-quote/`. The homepage keeps its `#quote` anchor as a link to that page.
- The form posts to Formspree. `assets/quote.js` adds a status message while preserving the native form action as a fallback. Do not use real customer details in test submissions.
- `/privacy/` explains the site's Analytics and quote-request data flows. Link to it from every public page when adding pages.
- Each HTML page loads Google Tag Manager container `GTM-K9JZ4SFL` once, immediately after `<head>`. Manage Analytics tags in that container. Never send quote form values or other personal information to Analytics.
- `sitemap.xml` lists public pages. Add new pages there and link to them from the site.
