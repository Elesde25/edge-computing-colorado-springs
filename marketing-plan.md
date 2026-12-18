# Edge Computing of Colorado Springs — zero-budget marketing plan

Goal: get more quote requests and calls from Colorado Springs and nearby towns, using time and free tools only. Do not pay for ads. Do not buy leads. Do not post fake reviews or spam.

What the website already does: local pages, search-friendly titles and descriptions, structured data, Google Analytics (GTM-PBSLP362 / G-2GDYK3FFQY), a quote form, and a new guide page that answers common repair questions.

## 1. Fix the free listings first (week 1)

These are the places people search before they call. Every listing must use the same name, phone, hours, service area and website link.

- **Google Business Profile** (free): claim or create the listing at https://business.google.com. Choose service-area mode (no storefront). Set the service area to Colorado Springs, Monument, Security-Widefield, Fountain, Old Colorado City, Black Forest, Manitou Springs. Hours: 9 AM–9 PM daily, by appointment. Website: the quote page `https://elesde25.github.io/edge-computing-colorado-springs/request-a-quote/`. Add services (phone/tablet repair, computer/laptop repair, custom gaming PC builds, mobile car audio installation). Add the phone and text number. Upload the logo and real photos of work you have done (with customer permission).
- **Bing Places** (free): https://www.bingplaces.com. Import the Google listing, or add it by hand.
- **Apple Business Connect** (free): https://businessconnect.apple.com. This puts the business on Apple Maps.
- **Facebook page**: https://www.facebook.com/EdgeComputingColorado. Add the website link, hours, services, and a "Request a quote" button. Post at least once a week.
- **Yelp, Nextdoor, and other free directories**: claim the business page. Use the same details as Google. Skip any site that asks for money or a card.

## 2. Get reviews (every job, all the time)

Reviews are the top factor for local search and for trust. This step costs nothing.

- After each job, send a text with the direct Google review link. Find the link in the Google Business Profile dashboard.
- Ask only happy customers. Never write reviews for customers.
- Reply to every review, good or bad. Keep replies short and calm.
- Add the review link to the quote form "thank you" message later, when you can edit the site.

Review request text you can copy:

> Thanks for choosing Edge Computing of Colorado Springs. If you have a minute, a short Google review helps other people find us: [review link]. Thank you.

## 3. Use the website as the hub

- Publish the new guide page (`/repair-guide/`). Link to it in every social post instead of retyping tips.
- Add one new guide each month, written from real questions customers ask. Ideas:
  - "Why does my phone battery drain in winter?"
  - "Laptop fan loud? 5 checks before you book"
  - "How to back up your phone before a screen repair"
  - "Custom gaming PC on a budget: what to pick first"
- Each guide should end with a link to the quote page. Add each guide to `sitemap.xml` and link it from the home page footer or a service page.
- Add a short FAQ to each guide and keep the structured data in the page head in sync with the visible questions.
- In Google Search Console (free), submit `sitemap.xml` after each update and check which searches bring visitors.

## 4. Local partnerships (free)

- **Rental and property managers, apartment offices, realtors**: ask to be their repair contact for tenant and client devices. Leave a simple card or one-page sheet.
- **Places that sell phones, parts or electronics but do not repair**: ask for referrals. Offer to refer customers back for accessories.
- **Barbershops, laundromats, coffee shops, gyms**: ask to post a small flyer on a board. Use the print button in the browser on the home page or guide page, or make a one-page flyer in Canva Free.
- **Community groups**: offer a short, free "how to spot a phone scam or a dying battery" talk at a library or community center if allowed. Bring cards.

## 5. Free social and community posts (weekly)

Pick two channels and post once a week. Do not post the same ad everywhere. Answer questions first.

- Facebook page and local Facebook groups where self-promotion is allowed. Read group rules first.
- Nextdoor business page and neighborhood replies.
- Reddit r/ColoradoSprings: only where the rules allow business posts. Answer tech questions with helpful replies, not ads.
- Short videos filmed on a phone: before/after of a repair (with permission), 30–60 seconds, posted to Facebook Reels, Instagram Reels, TikTok and YouTube Shorts. No music that is not free in the app.

Post ideas:

1. "Cracked screen? Three questions to ask before you pay for a repair." (link to guide)
2. "Laptop won't turn on? Try this 30-second reset first." (link to guide)
3. "What we do: Southgate drop-off by appointment, or we come to you for an extra fee." (link to home)
4. A photo of a finished build or repair with the customer's permission.
5. "Common question: do we offer a warranty? No. Here is what we do promise." (link to home FAQ)

Use UTM tags on links in social posts so Analytics shows which post brings visitors. Example:
`https://elesde25.github.io/edge-computing-colorado-springs/repair-guide/?utm_source=facebook&utm_medium=social&utm_campaign=guide`

## 6. Measure what works (10 minutes a week)

The website now sends these events to the data layer (no personal data is sent):

| Event name | Fires when |
| --- | --- |
| `click_call` | Someone clicks a phone (`tel:`) link |
| `click_text` | Someone clicks a text (`sms:`) link |
| `click_quote` | Someone clicks a link to the quote page |
| `quote_request_sent` | The quote form confirms the request was received |

The code is in `assets/track.js` and `assets/quote.js`. To finish this step, open Google Tag Manager (container `GTM-PBSLP362`) and for each event:

1. Create a trigger of type **Custom Event** with the exact event name from the table.
2. Create a **Google Analytics: GA4 Event** tag with event name `call_click`, `text_click`, `quote_click` or `generate_lead`.
3. Send it to `G-2GDYK3FFQY`, attach the matching trigger, and publish.

Do not add form field values or other personal data to any tag.

A printable one-page flyer is ready at `/flyer/`. Open it in a browser and use the Print button. The page is marked noindex, so search engines skip it.

Each Monday, write down in a free spreadsheet:

- calls, texts and quote requests from the week
- Google Business Profile views, calls and direction requests
- top pages in Analytics
- which post or listing brought the most quote page visits

Do more of what brings quote requests. Stop what brings nothing after 4 weeks.

## 7. 90-day schedule

| Time | Tasks |
| --- | --- |
| Week 1 | Claim Google Business Profile, Bing Places, Apple Business Connect. Fix Facebook page. Publish the guide page. Submit the sitemap in Search Console. |
| Week 2 | Add services and photos to Google Business Profile. Claim Yelp and Nextdoor. Ask past customers for reviews. |
| Week 3 | Make a simple flyer in Canva Free. Ask 5 local places to post it. Contact 5 property managers or realtors. |
| Week 4 | Post post idea 1 on two channels. Review numbers. Reply to all reviews. |
| Weeks 5–8 | One post per week. One short video per week. Ask every customer for a review. Add one new guide page. |
| Weeks 9–12 | Contact 10 more local partners. Post post ideas 3 and 5. Add a second guide page. Check Analytics events and drop what does not work. |

## Done on the website (no action needed)

- Published `/repair-guide/`, `/guides/winter-phone-battery/`, `/guides/laptop-fan-loud/` and `/guides/back-up-phone/`, each with FAQ, breadcrumbs, internal links to the quote form and a sitemap entry.
- Added `robots.txt`, dated `sitemap.xml`, link preview tags and structured data on all pages.
- Added data layer tracking for calls, texts, quote clicks and quote form success.
- Added a printable flyer at `/flyer/`.

## 8. Copy you can paste into free listings

**Short description (about 150 characters):**
> Phone, tablet and computer repair in Colorado Springs by appointment. Southgate drop-off or mobile service. Custom gaming PCs and car audio.

**Long description:**
> Edge Computing of Colorado Springs helps with cracked screens, weak batteries, charging problems, slow or dead computers, custom gaming PC builds and mobile car stereo and speaker installation. Service is owner-operated and by appointment only. Choose drop-off and pickup near Southgate, or mobile service at your location for an additional fee. We quote the job before work starts and explain your options. Repairs are attempted, not guaranteed. Serving Colorado Springs, Monument, Security-Widefield, Fountain, Old Colorado City, Black Forest and Manitou Springs.

**Services list for Google Business Profile:**
- Phone screen, battery and charging repair
- Tablet screen, battery and charging repair
- Computer and laptop diagnostics and repair
- Windows and software troubleshooting
- Custom gaming PC builds and upgrades
- Mobile car stereo and speaker installation
- Diagnostics and guidance

## Rules for every channel

- Never promise a warranty. Say: "Repairs are attempted, not guaranteed."
- Never say "walk-ins welcome." Say: "By appointment only."
- Never say mobile service is free. Say: "Mobile service costs extra."
- Get customer permission before posting any photo of their device or data.
- Keep the name, phone and hours the same everywhere: Edge Computing of Colorado Springs, (719) 407-4918, 9 AM–9 PM daily.
