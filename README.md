# Nuts.bid — independent games agency

Production source for [nuts.bid](https://nuts.bid). The site is a dependency-free static build with Cloudflare Pages Functions for the contact form.

## Local development

Requirements: Node.js 20+.

```sh
npm install
npm run check
npm run dev
```

The local site is served at `http://localhost:4173`.

## Architecture

- `src/content.mjs` — English, German, Spanish, French, Brazilian Portuguese, Russian, Simplified Chinese, Japanese and Korean. Each includes project examples, form, consent and privacy.
- `src/template.mjs` — semantic page and privacy templates.
- `src/build.mjs` — produces `dist/`, routes, sitemap, robots and security headers.
- `public/` — agency cartridge and acorn, archived legacy artwork, CSS and client-side behaviour. The catalogue stays available directly at `/games/` and uses the agency identity. It is not linked from the agency footer. Game builds remain under `public/games/`.
- `functions/api/contact.js` — validated, honeypot-protected inquiry delivery.
- `workers/mailer.js` — private Cloudflare Worker used through a service binding to send inquiries to the verified mailbox.
- `docs/source-of-truth.md` — publication-safe facts and approval gaps.
- `docs/nuttish-bible.md` — historical notes on an archived edition.

## Cloudflare Pages

Connect the GitHub repository and use:

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`
- Node version: `22`

The domain must use `nuts.bid` as canonical. Redirect `www.nuts.bid` to the apex and preserve all existing MX/TXT records.

## Contact form configuration

Production uses two Cloudflare bindings:

- Pages service binding `MAILER` → Worker `nuts-games-mailer`.
- Worker email binding `EMAIL` plus dashboard variable `CONTACT_TO` → the verified destination mailbox.

The Worker has no public route and can send only to addresses already verified in the Cloudflare account. `hello@nuts.bid` is also an active Email Routing address for inbound replies. `TURNSTILE_SECRET_KEY` remains optional; when set, add the client token flow before enabling it. `ALLOWED_ORIGINS` is already declared for the production origins.

The legacy Resend variables (`RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`) remain supported as a fallback, but are not required for the Cloudflare delivery path.

## GA4 and consent

The production GA4 stream uses measurement ID `G-HETCM80ZLX`. Override it with the optional `GA_MEASUREMENT_ID` build variable when deploying another environment. GA4 is not loaded until the visitor allows analytics. Implemented events:

- `page_view` (GA4 config)
- `language_change`
- `service_section_view`
- `portfolio_view` (illustrative deal example)
- `mandate_view` (topic shortcuts)
- `brief_select` (category only)
- `contact_start`
- `generate_lead` (successful form delivery only)
- `linkedin_click`
- `squirrel_replay`

Do not include names, emails, company names or brief text in analytics parameters.

## Search Console

After the domain is active, create or reuse the `nuts.bid` Domain property, add Google’s exact DNS TXT verification record without changing unrelated records, then submit `https://nuts.bid/sitemap.xml`. All nine agency locales are in the sitemap. Retired locale and privacy URLs redirect to the English or Russian equivalents.

## Updating the site

Edit source/content, run `npm run check`, commit and push to `main`. Cloudflare Pages builds and deploys automatically. Pull requests receive preview deployments when Git integration is enabled.

