# DFW Best Details website

Static site plus one form endpoint, hosted on Vercel. No dependencies.

- `data/prices.mjs`: add-on prices and the packages for each service (packages have no prices)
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

- `data/cards.mjs`: package card photos, tags and checklists
- `site/book.js`: the booking page at /quote (also /booking). Working days and arrival windows are at the end of `data/prices.mjs`
