# Nuts.bid — public positioning and fact register

Updated 22 December 2026. This document separates public-ready facts from claims that still need approval. It is intentionally conservative.

## Verified and usable

- Nuts.bid is the commercial agency led by Kirill Goncharik. The archive at /games/ uses the Nuts.bid identity. The packaged game is maintained separately.
- The former Nuts Games logo is archived at `public/brand/nuts-games-logo.png`, supplied by Kirill on 21 October 2026. Keep the source on file. Do not use it on the agency site or in the catalogue.
- Kirill has worked in the game industry since 2008. His operating CV supports roles at Nival, Arkadium, Black Wing Foundation, True Lab, Nord Beaver and Jam Style.
- Kirill’s prior roles support these carefully attributed statements: leadership of a 60+ person product organisation at Nival; a game-team transition from Flash to HTML5 at Arkadium; a successful MGA audit process at True Lab; and co-founding/scaling Nord Beaver to teams of up to 80 and approximately $1.6M annual revenue.
- Public Clutch material supports Nord Beaver’s 2020 founding, HTML5 positioning and full-cycle game development claim. These are historical Nord Beaver facts, not Nuts Games results.
- The connected project records describe Natalia as the production partner for the initial outsourced art direction. No public title or detailed CV is yet verified.
- Specific capacity, rates and delivery dates must be confirmed for each brief.
- `hello@nuts.bid` is an active Cloudflare Email Routing address forwarding to the verified receiving mailbox. Website inquiries use a private Cloudflare Worker service binding and the same verified destination.

## Public positioning

Nuts.bid is an independent games agency. It represents one client per engagement and works on source-code and archive licensing, development partner selection, publishing and IP agreements, and venture building with a committed sponsor.

- The page about a closed online game is a hypothetical brief. Do not name a buyer, project or rights holder, or imply a completed transaction without permission and evidence.
- Scope, compensation and disclosure need agreement before outreach. Website inquiries are for non-confidential descriptions. Do not solicit files, repositories or access credentials.
- Venture building describes operational work on a pilot. The site offers no investment fund, capital placement or guaranteed financing.
- The publishing and archive licensing paths describe different grants. Use of a sample requires separate owner approval.

## Requires approval or verification

- Permission to publish named clients, client logos, portfolio images, project budgets or NDA-covered work.
- Natalia’s public name spelling, title, biography, portrait and exact responsibilities.
- The legal entity acting as data controller and contracting party for Nuts Games.
- Any public statement that KONTORA GAMES is a delivery partner on a specific project. Existing records support a possible/project-based relationship, not an exclusive or permanent partnership.
- Current in-house headcount, simultaneous production capacity, fixed rates or guaranteed timelines.
- Google Search Console property and Cloudflare account configuration.

## Production configuration

- Canonical site: `https://nuts.bid` on Cloudflare Pages project `nuts-games`.
- Source repository: `kirillgoncharik-commits/nutsbid`, production branch `main`.
- Contact delivery Worker: `nuts-games-mailer`; it has no public route and is called only through the Pages service binding `MAILER`.
- Inbound address: `hello@nuts.bid`; Cloudflare Email Routing forwards it to the verified destination mailbox.

## Analytics configuration

- GA4 account: `Nuts Games`.
- GA4 property: `Nuts Games — nuts.bid`.
- Production web stream: `Nuts Games — Production` for `https://nuts.bid`.
- Measurement ID: `G-HETCM80ZLX`.

## Not suitable for publication

- Joker Gems source materials, budgets, correspondence or shared-folder assets unless the rights holder gives explicit publication permission.
- Tender documents, internal rates, margin targets, personal phone numbers, private email addresses, KYB information or contracting records.
- Claims that Nord Beaver, Nival, Arkadium, True Lab, Black Wing Foundation, Jam Style or KONTORA GAMES are Nuts Games clients or subsidiaries.
- Claims that Nord Beaver’s former team moved to Nuts Games.
- Fictional client work, fabricated testimonials, fake shipped games or unsupported AI performance metrics.

## Asset register

- Approved game lab logo: user-supplied PNG. Publication basis: direct user instruction.
- Production triptych: original AI-generated illustrative concept created specifically for this website. It must stay labelled “Illustrative concept” and must not be described as client work.

- The agency wordmark and pixel acorn accompany an original cartridge illustration generated with the built-in image generator for this site. The optimized asset is `public/brand/cartridge-v1.webp`. The cartridge is a brand illustration and does not represent a retail product or published title.

### Cartridge image prompt

A single stunning editorial product photograph for the homepage of an independent game deal agency. A custom fictional collectible retro video game cartridge, made of beautifully translucent vivid blood-orange / fluorescent vermilion clear injection-moulded plastic with very detailed dark inner circuit board, a few silver screws, molded horizontal vents, crisp beveled edges, visible fine golden edge contacts at its bottom. Squarish physical silhouette, reminiscent of premium late 90s Japanese video game hardware but original unbranded industrial design. On the front inset, one substantial warm-ivory screenprinted paper label in impeccable Swiss graphic design: the only legible text is "NUTS.BID" in very bold tight black uppercase grotesk, above an impactful oversized black abstract 8-bit pixelated acorn graphic, and a small barcode, thin registration marks. No secondary words, no numbers or invented tiny writing. Only the product. A pure seamless white #ffffff studio background, the entire background including edges is white. The cartridge floats, seen at a dynamic 3/4 frontal angle, rotated 14 degrees COUNTERCLOCKWISE in the frame so right edge is higher. All corners and all of the cartridge clearly in the frame with 9% white margins, gentle isolated soft diffuse grounding shadow beneath, dynamic lighting highlighting delicious glossy transparent plastic details, very high micro contrast and premium tactile quality. Centered composition 1:1 square. Sophisticated minimalist art direction, focus stacked product photography. No hands, no people, no props, no text outside the label, no watermarks, no floor horizon, no company logos other than the requested label. This is a product shot, no website mockup.
