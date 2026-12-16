# A to Z Travel & Tours website plan

Status: draft for client review, 16 Dec 2026.

Client: A TO Z Travels (Pvt) Ltd. Founder and CEO: Ahmad. Business and WhatsApp number: +92 317 4504353. Facebook: https://www.facebook.com/p/A-to-Z-Travel-and-Tours-61553096171533/ . Instagram: https://www.instagram.com/atoztravels.pk/ (@atoztravels.pk). Tagline from the CEO: "Your journey, our responsibility".

Mockups live in `mockups/`. Open `mockups/index.html` in a browser, or serve the folder with `python3 -m http.server`.

| Page | File | Shows |
|---|---|---|
| Home | `mockups/index.html` | Full single-page scroll: nav, Book now search, trust badges, Umrah tiers, Hajj, Pakistan departures, international, couples, services, visa centre, Umrah guide, reviews, about, custom trip builder, quote modal, currency switch |
| Package detail | `mockups/package.html` | Gallery, hotels with Google Earth buttons, rates by room sharing, day-by-day plan, sticky quote box, PDF download |
| Package PDF | `mockups/brochure.html` | The A4 brochure the site generates for each package |
| Admin | `mockups/admin.html` | Leads inbox with email and WhatsApp delivery status, package editor (click "Packages" in the sidebar) |

## 1. Competitor survey

I looked at Pakistani agencies and OTAs, UK Umrah operators and international tour marketplaces. Most Pakistani agency sites run on WordPress templates, post price lists as images, and send every visitor to WhatsApp with little information first. The stronger players do the following.

| Competitor | Market | What they do well | What we take from it |
|---|---|---|---|
| Sastaticket.pk | PK OTA | Live flight search across 100+ airlines, hotels, buses, app, best price guarantee | Flight search must feel instant. Show the fare, not "call us" |
| Bookme.pk | PK OTA | One account for flights, buses, hotels, events | Simple, one-box search on the home page |
| Trips.pk | PK Umrah marketplace | Many Umrah packages with prices, filters by city and star rating, long SEO guides | Visible starting prices, city landing pages, guide content for Google |
| Hasnain Travel | PK agency | Custom group plans built around dates and budget | Custom trip builder with budget and travellers |
| Al Haram Travel | UK Umrah operator | Prices per sharing type, ATOL badge, 4,000+ Trustpilot reviews | Quad/triple/double pricing, licence numbers and review count above the fold |
| Wego | Global meta search | Umrah packages tied to Nusuk and ministry-approved hotels | State approvals clearly. Saudi rules change, so keep visa info dated |
| TourRadar, On The Go Tours | International tours | Departure dates with seats left, group size, region-specific sites in local currency | Departure list with seats left, currency switch, UK/US friendly copy |

Where our design is ahead of the local market:

1. Exact hotel distance and a Google Earth button on every hotel.
2. Instant confirmation on both WhatsApp and email after any form.
3. A branded PDF for every package and every visa checklist.
4. Scheduled Pakistan departures with seats left, not a static list.
5. Prices in PKR with a GBP/USD/EUR/SAR/AED view for overseas Pakistanis.

Gaps the brief did not mention but competitors have. The mockups include the first four:

- Licence and accreditation strip (DTS, IATA, Ministry of Religious Affairs) near the top.
- Pricing per room sharing type (quad, triple, double) and child/infant rates.
- Google review score and count.
- Seasonal pages (Ramadan, December holidays, Hajj registration).
- Landing pages per Google Ads campaign, such as "Umrah from Manchester" or "Hunza tour from Lahore". Ads score better when the page matches the ad.
- FAQ and blog for organic search.
- Online deposit payment, for a later phase.

Note on the survey: findings come from web search results and the competitors' public listings. I did not test-book on any of them.

## 2. Design direction

The goal is a professional, modern company feel that suits both a family booking Umrah from Lahore and a British Pakistani booking from Birmingham.

- Colours come from the logo: ink (#0e141c) for text, dark bands and the palm, ocean teal (#136b80) for primary buttons and links, amber (#f5a912) with ink text for Book now and highlights, cream sun (#fbf3c4) as a soft tint. The page background is a cool off-white (#f4f7f8). WhatsApp green appears only on WhatsApp buttons.
- Type: Red Hat Display for headings and Red Hat Text for body. They are geometric like the logo's lettering, free on Google Fonts, and support Latin. Urdu and Arabic pages need Noto Nastaliq Urdu and Noto Naskh Arabic.
- Logo: `mockups/assets/logo-mark.svg` is a redraw of the emblem for the mockups. Replace it with the original artwork file before launch, ideally as SVG.
- Photos: real, full-bleed photography with a dark gradient for text. The mockups use Unsplash placeholders. The client's own hotel and group photos will convert better.
- All text meets WCAG AA contrast. White text over photos relies on a dark gradient overlay, checked in rendered screenshots.
- Every page is checked at 1440 px desktop and 390 px phone width. Admin collapses its sidebar into a top strip on phones and the leads table scrolls sideways.

## 3. Sitemap and navigation

Top bar: phone, email, 24/7, language, currency.
Main nav: Logo, Home, Umrah, Hajj, Pakistan Tours, International, Couples, Reviews, About, Contact, Book now.

The brief asks for no page reloads and for nav buttons to scroll to sections. The home page does exactly that: every nav item scrolls smoothly to its section and the active item highlights as you scroll.

Each package also gets its own URL (`/umrah/15-day-4-star`), opened with client-side navigation so there is still no full reload. Separate URLs are needed for three reasons: Google Ads needs a landing page per ad group, WhatsApp shares need a link to one package, and Google cannot index packages that only exist inside the home page.

```
/                         Home, all sections
/umrah, /hajj, /pakistan-tours, /international, /couples   Category pages with filters
/<category>/<package>     Package detail with PDF
/visa/<country>           Visa checklist with PDF
/umrah-guide              Steps and videos
/flights                  GDS search results
/custom-trip              Trip builder
/reviews, /about, /contact
/ur/..., /ar/...          Urdu and Arabic versions
/admin                    Dashboard, login required
```

## 4. Features and how we build them

| Requirement | Approach | Notes |
|---|---|---|
| Admin: create packages | Payload CMS 3 inside the Next.js app | Gives a login, editor, image uploads, drafts and per-language fields without building an admin from scratch. Custom views for leads |
| PDF download | Generate on the server from an HTML template (the brochure mockup) with headless Chromium, cache the file, regenerate when the package changes | Needs a Docker service on Render. A lighter option is `@react-pdf/renderer`, which runs on the standard Node runtime but gives less layout control |
| Get a Quote forms, WhatsApp mandatory | One lead model for all forms, phone validated with `libphonenumber`, country code picker | Saved to the database first, then notifications sent, so a failed WhatsApp never loses a lead |
| Email to client and admin | Resend or Amazon SES from the client's domain | Needs SPF, DKIM and DMARC records on the domain |
| WhatsApp to client and admin | WhatsApp Business Platform (Meta Cloud API) | See risks below. Messages to the client use an approved template |
| GDS flight search | Adapter layer with a search form and results page | Provider unknown until the client sends the documents. Phase 2 |
| Pakistan tour dates | Sync from the client's booking source if it has an API or feed. Otherwise the admin enters dates in the departures screen | Need the link to decide |
| Visa documentation centre | Admin edits each country's checklist, the site renders it and generates the PDF. Admin can also upload a ready-made PDF | Every page shows "last updated" |
| Umrah guide | Written steps plus YouTube videos loaded on click (lite embed), and a downloadable pocket guide | AI assistant dropped from scope |
| Google Earth hotel locations | Store latitude and longitude per hotel. Button opens `earth.google.com/web/@lat,lng,...` | Google offers no embeddable Google Earth. The site links out and opens the Earth app on phones. A static map thumbnail can sit next to the button |
| Language switcher | English, Urdu, Arabic with `next-intl`. Urdu and Arabic use right-to-left layout | Who writes the Urdu and Arabic text? Machine translation of religious content is risky |
| Currency | Prices stored in PKR. Daily rates from an exchange-rate API. Visitor picks currency, the site remembers it, and shows "billed in PKR" | Default PKR. Could default by visitor country |
| Services and trust badges | Static sections managed in the CMS | Done in mockup |
| Reviews | Google rating badge plus reviews the admin picks to display | Google's API returns only 5 reviews, so the admin curates the list |
| Speed | Static generation for all public pages, images resized to WebP/AVIF, fonts self-hosted, no slider libraries | Target Largest Contentful Paint under 2.5 s on 4G |
| Google Ads readiness | GA4 and Google Ads conversion tags on form submit and WhatsApp click, Consent Mode v2 banner for UK and EU visitors | Consent Mode is required for UK/EU ad personalisation |

## 5. Hosting on Render

| Render service | Purpose |
|---|---|
| Web Service (Docker) | Next.js site, Payload admin, API routes, PDF generation with Chromium |
| Render Postgres | Packages, departures, leads, users, visa checklists |
| Cron Job | Daily currency rates, Pakistan tour sync, retry failed WhatsApp/email |
| External object storage (Cloudflare R2 or S3) | Photos and generated PDFs. A Render disk attaches to one instance only and blocks zero-downtime deploys, so files go to object storage |

Custom domain: point the client's domain at Render with a CNAME (or A record for the apex). Render issues the TLS certificate.

Use the Standard instance (2 GB RAM) for the web service, because Chromium needs the memory for PDF generation. Postgres can start on the smallest paid plan.

## 6. Risks and decisions

1. **WhatsApp automation needs the Business Platform, not the phone app.** Sending automatic messages requires a verified Meta Business account, a phone number registered on the Cloud API, and pre-approved message templates. If the A to Z number is on the WhatsApp Business app today, we either use Meta's coexistence option (app and API on the same number) or register a second number for automated messages. Meta charges per template message, so check current rates for Pakistan and the UK.
2. **GDS access.** Sabre, Amadeus and Travelport sell direct access only to accredited agencies with a contract, and their certification takes weeks. Many Pakistani agencies use a consolidator API instead. We need to know which one the client has, and whether the site should only search and send a request, or also book and issue tickets. Search plus request is much faster to ship.
3. **Selling to UK customers.** UK Umrah competitors all show ATOL protection because UK law requires it for flight packages sold to UK consumers by UK businesses. The client should get advice on what applies to a Pakistani agency running Google Ads in the UK before the UK campaign starts.
4. **Prices or quote only.** The client said "only Get a Quote". Competitors with prices rank and convert better, and currency conversion only makes sense with prices. The mockups show "From" prices with a per-package switch in the admin to hide them.
5. **Religious content accuracy.** A scholar or the client should check the Umrah guide steps and any Urdu/Arabic translation before launch.

## 7. Phases

Estimates assume one developer and that the client sends content on time.

| Phase | Scope | Estimate |
|---|---|---|
| 0. Sign-off | Mockup review, brand assets, answers to the questions below | 1 week |
| 1. Launch | Public site in English, admin, all package categories, quote forms, email, WhatsApp, package and visa PDFs, currency switch, Google Earth links, Umrah guide, reviews, analytics, Render deploy on the client domain | 5 to 6 weeks |
| 2. Flights | GDS search and results, flight quote flow, Pakistan tour sync | 3 to 4 weeks after GDS documents arrive |
| 3. Growth | Urdu and Arabic, Ads landing pages, blog, online deposit payment | 3 to 4 weeks |

## 8. Questions for the client

1. Which GDS or consolidator do you use, and do you want booking and ticketing on the site or search plus request?
2. Send the link for the Pakistan tours source. Does it have an API, feed or export?
3. Is +92 317 4504353 on the WhatsApp Business app now? Do you have a verified Meta Business account?
4. Logo files, brand colours if any, licence numbers (DTS, IATA, Ministry of Religious Affairs), office address and Google Business profile.
5. Which languages exactly, and who will write or check the Urdu and Arabic text?
6. Show starting prices on the site, or quote only?
7. Visa checklists: which countries, and do you have the PDFs or the content?
8. Do you need online payment or deposits now or later?
9. Who has access to the domain's DNS settings, and which domain is it? The Instagram handle suggests atoztravels.pk, while the CEO's sketch shows atoztravels.com. The mockups still use info@atoztravel.pk as a placeholder.
10. Real package list for launch: how many Umrah, Hajj, Pakistan, international and couple packages?
