# DFW Best Details website

Static site plus one form endpoint, hosted on Vercel. No dependencies.

- `data/prices.mjs`: every price: the two packs by vehicle size, add-ons and other services
- `data/content.mjs`: services, main cities, gift cards and FAQs, in English and Spanish
- `data/cities.txt`: one hand-written line per extra city
- `build.mjs`: builds every page into `dist/` (`npm run build`)
- `site/`: styles, script, images and fonts
- `api/quote.js`: saves each request to Supabase (`booking_requests`) and emails the owners
- `npm test`: checks links, old addresses and the form

## Vercel settings
`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY` (already set for production)
`LEAD_EMAILS`: comma-separated addresses that receive leads. **Set this before going live.**
`RESEND_FROM`: optional sender, must be on a domain verified in Resend

- `site/book.js`: the booking page at /quote (also /booking). Working days and arrival windows are at the end of `data/prices.mjs`

## Business numbers
- `/owner`: private page with leads, jobs, revenue and ad cost by source. Sign-in is a link emailed to `LEAD_EMAILS`.
- `site/track.js`: where a visitor came from, call taps, booking steps and Google Analytics. Google Ads tag and conversion labels are at the top of the file.
- `api/event.js`, `api/owner.js`: tables `site_events`, `ad_spend` and extra columns on `booking_requests` in Supabase.
- `/thank-you/booking` opens only after a booking is sent. It sends `booking_completed` to Google Analytics and Google Ads once.
- `ZERNIO_API_KEY` (optional): reports finished jobs that began with an ad click.

## Ad pages
- `data/ads.mjs`: text, offers and prices for the six `/ads/` pages. `ads.mjs` builds them, `site/ads.js` runs the booking card. They are noindex and not in the sitemap.
