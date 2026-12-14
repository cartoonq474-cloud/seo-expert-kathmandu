# Landing-page implementation

Updated 13 December 2026. Local preview: [http://localhost:8181/](http://localhost:8181/).
This is a local build, not a deployment or publication approval.

## Current homepage: Harmony-inspired design

Implemented the approved plan in ../plans/harmony-inspired-landing-page.md.
Reference: [Harmony Dental Service Website Design by FleexStudio](https://dribbble.com/shots/27526802-Harmony-Dental-Service-Website-Design), from the user's shared collection. The earlier weight-loss reference was discarded.

The homepage now uses a mint-gradient hero, rounded actions and cards, a circular portrait composition, an asymmetric introduction with a full-width metric ribbon, six original service illustrations on dark green, a connected three-stage process, a featured evidence workspace, a founder introduction, pricing, twelve native FAQs, a map-and-enquiry section and a portrait-led closing CTA.

The source's photographs, logo, patient claims, ratings and carousel/video controls were not reused. The user-approved contact-section refinement follows their attached reference: centered heading, decorative circular linework, Kathmandu city map beside a rounded white enquiry form, and three contact cards. There is no invented office pin, booking confirmation, video player or carousel.

### Files and isolation

- index.html: body.home-harmony, new composition, unchanged identity/pricing/contact/schema.
- assets/home-harmony.css: homepage-only design. All selectors are scoped under .home-harmony.
- assets/landing.css: shared foundation for Home, About, Pricing and Contact; typography updated on 13 December without changing its grid or card-padding rules.
- assets/style.css: legacy document layout, now using the same typography as the four landing pages.
- assets/typography.css: shared Bricolage Grotesque / Inter font declarations and role tokens, loaded by all 24 HTML pages.
- assets/service-entities.svg, service-ai.svg, service-technical.svg, service-local.svg, service-audit.svg and service-authority.svg: original conceptual service illustrations, not client evidence.
- assets/process-connector.svg: decorative connector; sequence remains a semantic ordered list.
- assets/harmony-portrait-placeholder.svg: explicitly marked monogram, not an invented photograph.
- assets/ecommerce-gsc-before.png and ecommerce-gsc-after.png: exact copies of the user's supplied screenshots, in their requested order. Original PNG bytes, pixels and aspect ratios are preserved (1201 × 537 and 1182 × 517; about 80 KB each). No generated or retouched chart content.
- Evidence thumbnails retain the original compact side-by-side layout, with a single-column fallback at 380px and below. Images scale down inside the existing card rather than enlarging it; full-size links remain available. The featured card measures approximately 495px tall at a 1440px viewport after the typography update (previously 496px).
- About, Pricing, Contact and the twenty legacy pages retain their content and layouts.
- This pass's backup: ../.backups/harmony-redesign-20261212/.
- Earlier copy-implementation backup: ../.backups/landing-copy-20261212/.

The approved typography uses self-hosted Bricolage Grotesque for headings and Inter for body/interface text. Two upright variable fonts total 147.2 KiB; a real Inter italic face loads only where used. The typography change introduces no third-party font requests, build dependencies, JavaScript or analytics, and preserves existing homepage behavior. The existing embedded map remains separate from the enquiry fields.

### Typography rollout — 13 December 2026

The reviewed brief is in [TYPOGRAPHY-PLAN.md](TYPOGRAPHY-PLAN.md). Hero headings use weight 800, section headings 700, and body copy Inter 400. Inner-page body text no longer falls back to a serif face. Component rules and responsive text sizes use the shared font roles; actual code keeps monospace. Colors, source copy, supplied images, schema, links, section order and normal-size layout composition remain unchanged.

Font sources, exact bytes, licenses and maintenance notes are in assets/fonts/README.txt and sources.json. Pre-change HTML/CSS snapshots and typography-specific browser reports are in ../.checks/typography/. The industry panels retain their original dimensions at a 16px root size but use rem heights to accommodate enlarged text. The screenshot-card metadata remains secondary text at 12px to preserve its compact layout.

### Content hierarchy

The introduction at #approach follows the user's second section reference: centered two-tone heading, a small landscape workspace-image slot, a 4+ experience block with concise copy and About button, and a larger circular portrait slot with decorative linework. The statistics strip uses only existing business-provided facts: 4+ years in SEO and digital marketing, 100+ completed SEO projects, six named markets, and GrowZari's establishment in 2026. The six-market count comes from Nepal, US, UK, Germany, France and Spain; it is not a client count. No reference-design ratings, avatars or dental claims were copied. Both new image positions remain explicitly marked placeholders.

This is scoped to .intro-section and its homepage components; shared styles, other homepage sections and all other pages retain their layouts. Three columns become two at 900px and a single reading flow at 680px; the metric strip becomes a two-by-two grid at 900px.

The default homepage keeps a concise scan surface; the enquiry section includes field labels and explicit email-delivery instructions. Detailed methodology, the six-step delivery process, industry context and case-study qualifications remain available in native disclosures. The full career and credential list remains on About; all packages remain on Pricing.

The new three-stage overview is Discover, Plan, and Implement & refine. Consultation remains advisory-only, and execution/content production require an agreed scope.

The page is intentionally not judged against a promised screen-count target: its visual service cards and evidence slots add height. Desktop screenshots, mobile screenshots and usable interactions were inspected instead.

## Source and evidence

The supplied copy is business-provided information, not independent verification.

- The 4+ years claim explicitly covers SEO **and digital marketing**.
- Supplied project counts, career dates, organization details, prices and contact details are retained.
- Results are visibly labelled business-reported, not independently audited.
- E-commerce Google Search Console captures have now been supplied and placed in the Before/After evidence panel. Their visible totals are 1.59K clicks / 333K impressions and 14.4K clicks / 2.32M impressions. The displayed periods differ in length and overlap; exact date filters are not visible. No percentage growth calculation is derived from these totals.
- Matched traffic, bounce-rate and revenue baselines and exact campaign dates remain pending. These GSC captures do not independently substantiate the separate +312% traffic, −38% bounce-rate or +89% revenue claims. Other cases still have marked evidence placeholders.
- The 140% lead-quality claim stays inside a qualified disclosure, not a headline.
- No client names, testimonial quotes, rating stars, certificate logos, verification URLs, street address or performance guarantees were invented.
- No Review, Rating or aggregateRating schema was added.
- The homepage's existing JSON-LD graph is unchanged; its twelve FAQ answers remain exactly synchronized.

## Assets to supply before publishing

| Asset | Placement | Requirements |
| --- | --- | --- |
| Authentic portrait | Homepage hero, founder block and closing CTA | Ideally 1200px or more on the long edge, clear subject separation, permission to use. An optimized transparent WebP/PNG cutout suits the circular hero. Replace all three harmony-portrait-placeholder.svg references, update width/height and alt text, and recheck every breakpoint. |
| Introduction portrait | #approach circular portrait frame | An authentic square portrait or cutout, ideally at least 800 × 800. Replace the entire .intro-portrait-slot with an img.intro-portrait-photo inside the existing circular frame. Keep explicit dimensions, descriptive alt text, lazy loading and async decoding. Do not reuse a stock person. |
| Introduction workspace | #approach small image on the left | Authentic desk, working session or consultation photograph, ideally at least 640 × 480, with permission from any depicted people. Replace .intro-workspace-slot with an image inside its figure; the responsive 4:3 crop is already styled. Remove placeholder wording only once replaced. |
| About-page portrait | About | It still uses portrait-placeholder.svg. Replace separately with the same approved portrait or a suitable crop. |
| E-commerce measurement context | Featured case's Before/After panels and disclosure | Two supplied GSC screenshots are now displayed, each with a full-size link. Still needed before making a like-for-like percentage comparison: exact filters, matched reporting periods, GA4 traffic/bounce/revenue baselines and publication clearance. Do not treat these different-length, overlapping captures as verification of the adjacent reported percentages. |
| SaaS evidence | SaaS case disclosure | Platforms, exact prompts/queries, dates, citation-counting method and branded-search baselines. Define the lead-quality measure, sample and calculation before promoting that percentage. |
| Publisher evidence | Finance case disclosure | Original sessions, ranking-page and snippet counts, exact dates and definitions. |
| Credentials | Founder preview and About | Exact names, issuer, issue/expiry status, original badge images and issuer verification links. Distinguish certification from training. |
| Recognition/publications | About | Actual speaking/event/award records, publication URLs and permission-cleared images. |
| Optional work/team photograph | Founder section | Authentic work imagery with permission; no stock team implied. |
| Social sharing image | Head metadata | Authentic branded 1200 × 630 asset. No unprovided portrait/social image is claimed in metadata. |
| Professional profiles | Person schema | Verified profile URLs only; no guessed sameAs links. |

The placeholder composition cannot reproduce the source design's photographic character without an authentic portrait. This is the primary remaining visual dependency.

## Contact and pricing behavior

Phone: +977 9866735560  
Email: bishaloli610@gmail.com

- /contact/#audit opens the audit enquiry section.
- /contact/#consultation opens consultation details at NPR 40,000/month.
- /contact/#project covers implementation, website projects and white-label work.
- Email buttons open the visitor's configured email application with a subject and blank project brief. They do not send a message, store data or book an appointment.
- Homepage #enquiry contains a native HTML form: name, optional phone, email, service and message. Required fields and email formatting use browser validation. The action is mailto:bishaloli610@gmail.com with method="post" and enctype="text/plain"; the button says "Open email draft", not "Submit" or "Book".
- This is an email-client-dependent handoff, not a reliable hosted submission endpoint. Support varies by browser, OS and configured email handler. Visitors must review the populated draft and press Send in their email app. A visible direct-email fallback asks them to copy their details if no draft opens. Nothing is stored by this website; no success message is shown.
- The map shows Kathmandu and the surrounding city area, not a claimed street address or office. The iframe has an accessible title, lazy loading, no-referrer policy and restricted sandbox capabilities. Attribution is retained, and an external city-map link remains usable if the embed is blocked. It follows [OpenStreetMap's documented iframe sharing method](https://wiki.openstreetmap.org/wiki/Export#Embeddable_HTML).
- Map/form columns stretch to the same overall height on desktop and stack below 900px. Phone/email fields stack below 480px; contact cards stack below 900px. The decorative orbit is hidden from assistive technology.
- Visible email and phone links provide alternatives.
- Audit fees are agreed after discussion; there is no free-audit or response-time promise.
- Homepage packages remain NPR 40,000, 80,000 and 125,000/month, with the original exclusions. The full Pricing page is unchanged.
- A server-backed form/calendar would require a separate provider/endpoint, privacy handling and delivery test with permission.

## Verification

Reproducible scripts outside the served site:

- ../.checks/landing-check.cjs: four modern pages × five widths (1440, 1024, 768, 390 and 320px), loading, local links, anchors, H1/IDs, absence of runtime JS/inline styles, JSON-LD, exact FAQ parity, disclosure behavior, audit destination and email-brief URL.
- ../.checks/harmony-accessibility.cjs: keyboard skip link, FAQ open/close with Space, visible focus, key text/background contrast pairs, tablet/desktop/mobile anchor clearance, all-open disclosure overflow, all 24 page responses.
- ../.checks/harmony-visual.cjs: section screenshots and responsive geometry.
- ../.checks/enquiry-check.cjs: contact-section screenshots at all five widths, map rendering, field labels, 44px+ controls, input validation, focus, native form payload, unchanged shared stylesheet. Submission navigation is prevented in the test: no mail client opens and no email is sent.
- ../.checks/intro-check.cjs: introduction at the same five widths, screenshot review, overflow, desktop column order, mobile reading flow, four supplied statistics, anchor clearance, keyboard focus and live About-page navigation. Confirms the shared stylesheet hash remains unchanged.
- ../.checks/evidence-check.cjs: exact source/copy hash equality, correct Before/After ordering, natural image dimensions, uncropped rendering, five-width overflow, keyboard focus and both full-size image links.
- Reports: ../.checks/report.json, harmony-accessibility-report.json and harmony-visual-report.json.
- Contact refinement report: ../.checks/enquiry-report.json; screenshots: ../.checks/enquiry-{width}.png.
- Introduction refinement report: ../.checks/intro-report.json; screenshots: ../.checks/intro-{width}.png.
- Supplied evidence report: ../.checks/evidence-report.json; screenshots: ../.checks/evidence-{width}.png.

Latest checks passed:
- All 20 modern-page/viewport combinations: no horizontal overflow or missing images.
- All 24 local pages: HTTP 200.
- Primary hero CTA within the first screen at every tested width.
- All twelve FAQs match JSON-LD, and native keyboard interaction works.
- No resource or console errors in the regression run.
- All-open disclosures have no horizontal overflow at the five widths.
- Anchored sections clear the desktop and two-row tablet headers.
- Reviewed text color pairs exceed 4.5:1, including the hero's darker gradient region.
- About/Pricing/Contact regression checks pass; shared foundation hash unchanged.

These are local browser checks, not a complete accessibility certification, production email delivery test, independent business-claim audit, conversion study or real-user Core Web Vitals measurement. No publication was performed.

## Supplied Bishal Oli photos — December 12, 2026

This update supersedes the portrait/workspace placeholder status above. The five homepage photo slots now use photos from `../Bishal Oli images/`: navy blazer (hero), laptop (workspace), green T-shirt (circular introduction), seated turtleneck (founder) and namaste (closing). The About page uses the navy-blazer portrait. Original PNGs are unchanged. Six optimized WebP assets total 182,782 bytes (about 179 KiB).

Existing image aspect ratios, hero/founder/closing arch silhouettes, circular frame, decorative rings and captions are retained. An SVG mask reproduces the original placeholder arch. The workspace photo retains the former minimum slot height at narrow widths; About image positioning keeps the head visible in its shorter mobile frame. All five homepage viewport checks (1440, 1024, 768, 390 and 320px) preserve section positions/heights, load all images and avoid horizontal overflow. See `../.checks/photos-report.json` and `../.checks/photo-optimization.json`. Changes are local; no publication was performed.

## Hero portrait refinement — December 12, 2026

The hero now reuses the optimized navy-blazer portrait (`bishal-about.webp`) inside an enlarged arch. Its visible frame spans 82% of the portrait column (previously 70%) and starts 2% from the top (previously about 9.6%). The photo ends at the name card's bottom edge on desktop; on mobile it ends behind the top of the card. The original hero canvas ratio, copy, buttons, card, decorative rings and all following section positions remain unchanged. No original photo was modified.

Browser checks at 1440, 1024, 768, 390 and 320px passed: loaded image, no horizontal overflow, no photograph below the name card, and unchanged section positions/heights. Report: `../.checks/hero-refined-report.json`. Pre-change HTML and CSS are in `../.backups/hero-portrait-refinement/`.

## Hero trust panel — December 13, 2026

Added the selected rounded metrics panel between the hero and the approach section. It shows the user-confirmed 4+ years of experience and 100+ completed projects, plus the existing 6 markets served. Removed the repeated hero statistics, introduction experience badge, and lower statistics ribbon. Adjusted section spacing to preserve separation from the hero portrait and the services section.

The client-logo row and responsive styles are prepared but hidden until the user supplies actual client brands/logos. No placeholder logos or inferred client relationships are displayed.

Local browser review at 1440, 1024, 768, 390 and 320px confirmed correct section order, no horizontal overflow, no portrait-caption overlap, and no page errors. Screenshots and results are in .checks/trust-panel-*.png and .checks/trust-panel-report.json in the workspace root. No publication was performed.

## Client brands — December 13, 2026

Enabled the client-brand row with all ten user-provided websites. Nine official logos are stored locally under assets/clients; each brand links to the supplied website. Source URLs and asset dimensions are recorded in .checks/client-logo-sources.json. Ganesh Himal's surrounding blank image margin was trimmed into ganesh-himal-trek-mark.webp for consistent display; the source copy is retained. Native Nepal's white wordmark uses a dark background for contrast.

Nepal Unique Treks returned a verification page through direct requests and ordinary browser loading. Its client entry currently uses a plain-text brand link, pending supplied logo artwork. No substitute logo was invented.

The layout uses five columns on desktop, three on tablet and two on mobile. Browser checks at 1440, 1024, 768, 390 and 320px confirmed ten client links, nine loaded logos, no horizontal overflow, and no page errors. No publication was performed.

## Static hero review badge — December 13, 2026

Added the user's requested reference-style badge directly beneath the hero CTA row: multicolor G icon, five green stars and Reviews, a divider, and Excellent 5.0 out of 5 with five gold stars. The score is static copy from the supplied reference; no rating source was connected or independently verified. The badge contains no link, button, focus target, external widget, script, or review structured data. Local SVGs provide all icons.

The pill uses a muted green background to suit the hero. It fits at 1440, 1024, 768, 390 and 320px with no horizontal overflow. Browser results: `../.checks/review-badge-report.json`; screenshots: `../.checks/review-badge-desktop.png` and `../.checks/review-badge-mobile.png`. Backups: `../.backups/hero-review-badge/`.

## Client logo motion and supplied Nepal Unique logo — December 13, 2026

Replaced the Nepal Unique Treks text fallback with the user-supplied PNG at assets/clients/nepal-unique-treks.png. All ten brands now have logo images.

The brand area is now one horizontally scrollable row, automatically moving right to left at 28 pixels per second. A duplicate visual list provides a continuous loop; its links are excluded from keyboard tab order and its contents from the accessibility tree. Pause/resume controls, hover/focus pausing, and manual touch/trackpad scrolling are supported. Interacting with the row pauses movement until resumed. Reduced-motion users get a stationary manually scrollable list. Animation also stops while offscreen or the browser tab is hidden.

Verified motion, pause/resume, hover/focus behavior, looping, all ten images, and absence of horizontal page overflow at 1440, 768, 390 and 320px. Reduced-motion and manual-scroll checks also pass. See .checks/client-logos-motion-report.json. No publication was performed.

### Google logo link — December 13, 2026

Per the user’s follow-up, only the Google logo now links to `https://share.google/4T8FScUoQhew6lFMR`, opening in a new tab with noopener/noreferrer. The badge uses a group role so the accessible link is exposed, with a descriptive link label and visible keyboard focus. Rating text and stars remain non-clickable; the score is still static. This supersedes the earlier no-link requirement.

Google logo destination updated at the user's request to https://maps.app.goo.gl/4wp3EvZ6cQjW4pPM8. New-tab behavior and badge styling are unchanged.

## Google Business map — December 13, 2026

Replaced the enquiry section’s OpenStreetMap city overview with the exact Google Maps embed supplied by the user for Bishal Oli. Preserved the existing responsive map container, rounded frame and form layout; its CSS already applies a borderless, full-size iframe. Added an accessible title, retained lazy loading, and used the supplied fullscreen permission and strict-origin-when-cross-origin referrer policy. Updated the caption, Open map link and location contact-card link to the supplied Maps destination. This supersedes the earlier city-only map notes.

## Process and Search Visibility Engineering — December 13, 2026

Implemented the approved Sortlens-inspired plan in two visible sections: a six-step alternating delivery timeline at #delivery-process and five illustrated principle cards at #search-visibility-engineering. This replaces the three-circle overview and its expanded methodology disclosure. The existing six step descriptions and five principle questions are preserved. The consultation CTA remains /contact/#consultation.

Scoped assets: assets/process-methodology.css, assets/process-methodology.js, and eleven original decorative SVG illustrations in assets/methodology/ (22,652 bytes total). No remote assets or animation libraries were added. All informative copy is HTML; the process diagrams and principle illustrations are decorative. All other homepage HTML outside this region is unchanged except the two new asset includes, verified against the pre-edit backup in ../.backups/process-methodology-2026-12-13/.

Timeline reveals use the Web Animations API only when a row enters the viewport; pending content is never hidden. Reduced-motion changes cancel any active reveal. Desktop cards use CSS sticky with the actual header height plus 24px clearance and a 16px offset per card. Stacking is disabled below 901px, below 720px viewport height, for reduced motion, or when measured card size would exceed available space. Cards release before the results section. No JavaScript is needed to read any content.

Verification: ../.checks/methodology-check.cjs and methodology-report.json. Passed at 1440, 1024, 768, 390 and 320px: six steps, five cards, no overflow, missing images, hidden text or runtime errors. Each desktop card can be fully read below the header; the stack does not overlap results. Reduced-motion, JavaScript-disabled and short-window checks pass. Keyboard activation reaches /contact/#consultation. Desktop/mobile screenshots and a live stack screenshot are saved under ../.checks/methodology-*.png. The page is longer because the formerly collapsed content is now visible. No publication performed.

## Expanding industry cards — December 13, 2026

Replaced the industries/markets disclosure within Specialist Search Expertise with a visible six-card selector. Travel & trekking starts expanded; clicking a card reveals its illustration and existing description while collapsing the previous selection. Desktop cards expand in width and height; tablet cards scroll horizontally; mobile cards form a vertical accordion. Six original decorative SVG illustrations are stored under assets/industries. Styles and interaction are isolated in industries.css and industries.js.

Kept the original local-market explanatory paragraphs in a secondary disclosure and added the six market labels beneath the cards. Updated the subsection's country copy to Australia and Portugal. Service scrolling, client-logo motion, and the delivery-process section remain independent.

Validated all six selections at 1440, 1200, 1024, 768, 390 and 320px: exactly one selected panel, no card clipping, and no horizontal page overflow. Keyboard activation, directional keys, reduced motion, and no-JavaScript content access passed. Screenshots and report: .checks/industries-*.png and .checks/industries-report.json. No publication was performed.

## Industry hover refinement — December 13, 2026

Industry cards now expand as the mouse or pen moves over them, with no click required. The last hovered card stays open when the pointer leaves. Selection ignores stationary-pointer events caused by card resizing to prevent adjacent-card activation loops. Keyboard focus also reveals each card; touch devices retain tap activation. The instruction text adapts to hover availability. Verified all six hover selections at 1440 and 1024px, keyboard focus, and touch behavior at 390px using .checks/industries-hover.cjs.

## Personal client reviews preview — December 13, 2026

Added “What Clients Say About Working With Me” immediately before Meet your strategist. The layout follows the reference site's three review formats, restyled for the existing green palette. Video Reviews and Customer Reviews have continuous horizontal scrolling, manual scroll/swipe, pause/resume, hover/focus pauses, and reduced-motion support. Platform Reviews has Google, Trustpilot, and Facebook subtabs. Keyboard tab navigation and a dismissible video-placeholder dialog are included.

This is explicitly a preview for Bishal Oli, not testimonials for the client businesses. Every card is labeled as sample or preview; there are no invented ratings, review counts, reviewer identities, or endorsements. The Google button uses the existing personal profile URL https://maps.app.goo.gl/4wp3EvZ6cQjW4pPM8. Trustpilot and Facebook show pending profile links with no dummy anchors. Video buttons open a placeholder explanation; actual footage and verified feedback remain to be supplied.

Implementation is isolated in assets/client-reviews.css and assets/client-reviews.js, with markup in index.html. Verified the complete visitor flow in Chrome: main and platform tabs, exact Google URL, video dialog and focus restoration, auto-scroll/pause, keyboard navigation, reduced motion, and no-JavaScript content availability. Screenshots checked at desktop and mobile, with overflow checks through 320px. No JavaScript errors. Evidence: ../.checks/client-reviews-report.json and client-reviews-*.png. No API or credentials are required for this static preview. Local-only preview server uses port 4173; no publication was performed.

## Review card redesign and platform collections — December 13, 2026

Restyled both Customer Reviews and Platform Reviews to match the supplied card reference: white rounded cards, gold stars, authentic platform artwork in the upper right, a bold title, review copy, and a reviewer/date row. Logo files are local under assets/review-platforms; their exact download sources are recorded in that folder's README.md. Google and Trustpilot artwork came from their own asset hosts; Facebook's icon came from Wikimedia Commons with Facebook attribution.

Each platform now has six separate sample cards (18 platform entries). Customer Reviews shows six selected samples across the three platforms. All text, ratings, names and dates are explicitly examples, with a Sample review label on every card and preview notices above. Avatar silhouettes remain placeholders for future reviewer photos. These are not live or verified testimonials, and no review structured data has been added.

Text cards use finite, free-scrolling rows with previous/next controls and a visible range count; approximately three cards fit on desktop, two on tablet, and one with a next-card glimpse on mobile. No carousel dots, scroll snapping, duplicated cards, or automatic text movement. Longer text has accessible Read more / Read less controls. Each platform keeps its own scroll position. The existing video previews and their motion controls are unchanged. Google's profile link is preserved; other profile and individual review links remain absent until supplied.

Verified in Chrome at 1440, 1024, 768, 390 and 320px: all six entries are reachable, arrows disable at the ends, Read more expands correctly, platform filtering stays separate, actual logo images load, and the Google URL is preserved. Keyboard arrows/Home/End, reduced motion, no-JavaScript full-text fallback, and the existing video dialog passed. Fixed an overflow caused by absolutely positioned screen-reader labels by containing them within their cards; document width now matches the viewport at every tested size. No script errors or failed review assets. Evidence: ../.checks/review-cards-report.json and reviews-*.png. Local preview only; not published.

## Why work with me — December 13, 2026

Added “Why Work With Me as Your SEO Expert?” directly after client reviews and before Meet your strategist. The supplied reference informed the green gradient surround, rounded white panel, tall portrait with asymmetric corners, highlighted heading, and four icon-led benefits. At the owner's request, the portrait now uses 09-Bishal-Oli-Close-Up-BW.png, optimized as assets/bishal-why-close-up.webp (900 × 1125, approximately 121 KB), with responsive CSS crops; the source image content is unchanged. The tablet frame uses portrait proportions to keep the close-up visible. Isolated styles live in assets/why-work-with-me.css. Smaller screens show the copy first, followed by the portrait.

The copy differentiates the offer through supported service characteristics rather than unsupported superiority claims:

- Direct specialist involvement: existing About/career copy and GrowZari delivery model; linked to /about/#career.
- Connected SEO expertise: existing technical, semantic, internal-linking and AI-visibility service descriptions; linked to #search-visibility-engineering.
- Evidence readers can inspect: existing case studies and supplied Search Console captures, with their existing measurement limitations; linked to #results. No unaudited growth percentage was repeated in this section.
- Clear scope: existing separation of consultation, execution and content production; linked to /pricing/.

The portrait repeats the owner's confirmed 4+ years in SEO and digital marketing and 100+ projects. These are owner-provided experience figures, not independently audited counts. Enquiries, conversions and revenue are described as planning priorities, not promised outcomes. The section introduces no new credentials, rankings, testimonials or competitor comparisons.

Verified placement, all five destination links, image/style loading, and responsive layouts at 1440, 1024, 768, 390 and 320px. Confirmed that the decorative portrait badge does not obscure the experience labels and that no horizontal document overflow appears. Content remains accessible without JavaScript; no new JavaScript was required. Evidence: ../.checks/why-section-report.json and why-section-*.png. Local preview only; not published.

## SEO expectations and implementation stages — December 13, 2026

Added “How Long Does SEO Take?” immediately below homepage Pricing and above the FAQ, at #seo-timeline. The supplied design reference informed the rounded white panel, three dark cards, tilted outer cards, stage numbers, inset deliverable panels and soft depth. The colours and fonts follow the existing site. Tablet cards use a compact two-column interior; mobile cards stack upright. Isolated styles are in assets/seo-timeline.css, with no additional JavaScript or external media.

The content follows the existing pricing page's indicative delivery stages: Month 1 establishes the baseline and roadmap; Months 2–3 cover agreed implementation; Months 3–6 and beyond cover measurement, refinement and further work. These are planning windows rather than promised performance milestones. The copy explains overlapping stages, continuing work after six months, site and market differences, implementation dependencies, scoped content production and the client's implementation responsibility in consultation-only engagements. No ranking, traffic, revenue or fixed result-date guarantee is introduced.

Timing guidance was checked against Google Search Central on December 13, 2026: https://developers.google.com/search/docs/fundamentals/seo-starter-guide#how-long-until-i-see-impact-in-search-results. Google describes variable time to observe changes, including several months, and recommends allowing time to assess effects. The live section links to this source; the specific delivery windows are the site's planning framework, not Google's prescribed schedule.

Visually reviewed Chrome captures at 1440, 768 and 390px, and recorded layout dimensions at 1440, 1024, 768, 390 and 320px. No page or card overflow was observed. Confirmed Pricing → SEO timeline → FAQ placement, successful stylesheet loading and the project CTA's destination anchor. No browser JavaScript errors were recorded. Evidence: ../.checks/seo-timeline-review.json and seo-timeline-*.png. Local preview only; not published.

## SEO expert versus agency — December 13, 2026

Added “Hire SEO Expert vs SEO Agency” at #seo-expert-vs-agency, directly after #seo-timeline and before the FAQ. The section uses an editorial heading, a rounded comparison table with equal visual emphasis for both models, and a dark green panel explaining Bishal's specialist-led strategy and scoped GrowZari execution. Styles are isolated in assets/seo-service-models.css; no additional JavaScript is required.

The comparison helps visitors assess four areas: best fit, day-to-day contact, implementation, and budget/scope. It describes common arrangements with qualifications and asks readers to confirm the actual provider, people, capacity and deliverables. It does not claim that either model is universally cheaper, more capable or more effective. Hiring questions were checked against Google's guidance at https://developers.google.com/search/docs/fundamentals/do-i-need-seo, which is linked from the section. The comparison itself is a practical editorial framework, not a Google-endorsed classification.

The owner's offer stays consistent with existing pricing and service copy: consultation gives direction to the client's implementation team; implementation engagements include the agreed GrowZari support; content production is included only as scoped. Separate CTAs lead to /contact/#consultation and /contact/#project, with a further /pricing/ link. The small identity portrait reuses the supplied black-and-white close-up.

On desktop and tablet the comparison is a three-column semantic table. At 600px and below, each criterion becomes a stacked expert/agency pair with visible labels; table roles and explicit header associations remain. Chrome's accessibility tree retained the named table on mobile, and the first CTA showed a keyboard focus outline. Verified placement, stylesheet/portrait loading, all three internal destinations, and no page/cell/card overflow at 1440, 1024, 768, 390 and 320px. Visually inspected desktop, tablet and mobile captures; no JavaScript errors recorded. Evidence: ../.checks/seo-service-models-review.json and seo-service-models-*.png. Local preview only; not published.

## Getting started with SEO services — December 13, 2026

Added “How to Get Started With My SEO Services” at #get-started, directly after #seo-expert-vs-agency and before the FAQ. A connected, numbered four-step route uses the existing green palette, restrained line icons and soft white/mint cards. Desktop shows four columns, tablet shows two, and mobile becomes a vertical path. Styles are isolated in assets/seo-get-started.css; no new JavaScript or image assets were needed.

The new service copy covers discovery, scope, proposal and onboarding. Discovery clarifies the business and support needed; scope defines deliverables and responsibilities; the proposal covers the recommended engagement, fees, schedule and approval; onboarding arranges account invitations, contacts, reporting and a baseline. Each step names a practical outcome. The content follows the existing contact/pricing model and does not introduce response-time promises, fixed onboarding durations or a free-audit offer.

The closing brief asks for the website, main goal and target markets, matching the information requested by the existing enquiry form. “Tell me about your project” links to #enquiry, and a second link opens /pricing/. The enquiry starts a conversation; engagement details and the start date are agreed before work begins. Existing email-draft delivery behaviour remains unchanged.

Recorded layouts at 1440, 1024, 768, 390 and 320px, with no page or section overflow. The decorative connectors intentionally span the spaces between step markers. Confirmed comparison → getting started → FAQ placement, four ordered steps, successful stylesheet loading and both link destinations. Clicking the main CTA reached #enquiry with the form heading visible in the mobile viewport; no form was submitted. Keyboard focus is visible and Chrome's accessibility tree exposes the labelled step list. Desktop, tablet and mobile captures were visually reviewed. No browser JavaScript errors were recorded. Evidence: ../.checks/seo-get-started-review.json and seo-get-started-*.png. Local preview only; not published.

## Customer-problem introduction — December 13, 2026

Implemented the approved redesign of #approach in its existing position, after the trust panel and before Specialist search expertise. Retained the “A connected approach to search” label and #intro-title identifier. The new H2 asks “Is Your Website Struggling to Generate Organic Growth?” before introducing six visible, static problem cards. Section styles are isolated in assets/seo-approach.css; its new approach-section class avoids the previous portrait-layout rules.

The six cards cover all ten customer pain points from the supplied audit:

- Visitors without enquiries: traffic without leads and poor organic conversion.
- Losing ground in search: declining organic traffic and competitors outranking the business.
- Traffic loss after migration: visibility loss following redesigns, domain moves or URL changes.
- Content that does not rank: content failing to reach the intended customers.
- Missing from Maps or AI recommendations: weak local discovery and absence from relevant AI recommendations.
- Continued paid-ad dependence: poor returns from previous SEO work and insufficient organic enquiries.

The copy follows the approved plan and presents situations visitors may recognise, without claiming a known diagnosis, a guaranteed outcome or a free audit. The two old photos and About Bishal CTA were removed from this section's markup; portrait assets and other page sections remain intact. A dark green bridge retains “More than rankings. A stronger digital presence.” and explains direct strategic involvement with GrowZari implementation where agreed. New links lead to #enquiry and #services.

Verified the three-, two- and single-column layouts at 1440, 1024, 768, 390 and 320px. No page, section or card overflow; all six cards remain visible without JavaScript. Confirmed section order, stylesheet loading, preserved heading spacing on mobile, and both CTA destinations by clicking them in the browser. Keyboard focus is visible, and Chrome's accessibility tree exposes the labelled problem list. Visually inspected desktop, tablet and mobile captures. No browser JavaScript errors recorded. Evidence: ../.checks/seo-approach-review.json and seo-approach-*.png. Local preview only; not published.

## Earlier personal introduction — December 13, 2026

Moved the existing founder section to #meet-bishal, directly after #approach and immediately before #services. The opening sequence is now hero, trust, customer problems, personal introduction and specialist services. There is one founder section and one #about-title. At its previous location, Why Work With Me now directly precedes Pricing; reviews still directly precede Why Work With Me.

Retained “Meet your strategist” and changed the heading to “Meet Bishal Oli — Your SEO Expert in Kathmandu”. The approved copy consolidates location, Founder & CEO role, the transition from digital marketing into specialist and semantic SEO, research interests, the purpose of Search Visibility Engineering, direct strategic involvement and scoped GrowZari execution. The compact market summary includes Nepal, the United States, the United Kingdom, Germany, Australia and Portugal. It does not repeat the trust-panel totals or add new performance or credential claims.

Replaced the homepage credential preview with a four-stage career strip: 2022 digital marketing, 2024 specialist SEO, 2025 semantic SEO strategy and 2026 founded GrowZari. Dates and research details follow the existing About page; its credential verification information remains available there. New CTAs lead to /about/ and #services.

Styles are isolated in assets/meet-bishal.css. The existing seated black-and-white portrait fills the left frame on desktop, with the introduction and supporting copy on the right. A mint inset highlights the Search Visibility Engineering paragraph. Tablet places the introduction above the portrait/details pair; mobile uses introduction, portrait, supporting copy, career and next steps in that order. The career strip becomes a two-by-two grid on mobile. No JavaScript was added.

Verified section order, single-instance IDs, image decoding, career milestones, link destinations, keyboard focus and the accessible career list. Checked 1440, 1024, 768, 390 and 320px widths with no horizontal overflow or clipped text, and visually reviewed desktop, tablet and mobile captures. No browser JavaScript errors recorded. Updated earlier review/Why placement checks and the founder coverage helper's preview address. Evidence: ../.checks/meet-bishal-review.json and meet-bishal-*.png. Local preview only; not published.

## Case studies and reviews after the introduction — December 13, 2026

Moved the complete #results and #client-reviews sections directly after #meet-bishal. The sequence is now Meet Bishal Oli, case studies, reviews, then Specialist search expertise. Search Visibility Engineering now directly precedes Why Work With Me, followed by Pricing. This supersedes the adjacency described in the earlier personal-introduction entry.

Both moved sections retain their exact markup, content, anchors and controls. Existing spacing and background transitions worked at the new locations without CSS adjustments. Updated the relevant review and Why Work With Me placement checks.

Verified the DOM order, absence of duplicate IDs, hero case-study anchor, both source-image links, and case-study evidence disclosure. Layouts fit 1440, 1024, 768, 390 and 320px without page overflow; inspected desktop and mobile section boundaries. The existing review-card check passed for all three platform tabs, six samples per platform, scrolling arrows, Read more/less, keyboard navigation, reduced motion, video preview dialog and no-JavaScript fallback. No browser errors or failed review assets. Evidence: ../.checks/section-order-review.json, section-order-*.png and review-cards-report.json. Local preview only; not published.

## Named Kathmandu case studies and evidence redesign — December 13, 2026

Rebuilt #results in its existing position between Meet Bishal Oli and Client Reviews. The section now leads with two named project cards for Nepal Intrepid Treks and Heaven Himalaya, using their existing local logos, Kathmandu business context, founder details and ongoing engagement labels. Start months are December 2025 and August 2026 respectively, following the agreed interpretation in the implementation plan. Cards describe the owner's supplied scope: SEO and business-growth strategy, technical fixes, content and local SEO.

The displayed outcomes are 39 and 56 “Reported monthly organic-search enquiries”. These supersede the earlier spoken estimates of 36 and 55 and match the supplied dashboard captures. Source notes distinguish the visible dashboard totals from Bishal's confirmation of monthly cadence and organic-search attribution. Measurement disclosures state that the calendar month and capture date are unspecified, the images do not show a channel breakdown, and the figures are neither multi-month averages nor booking totals. Nepal Intrepid's reported zero-enquiry starting point appears as context without a percentage-growth calculation. No baseline was invented for Heaven Himalaya, and no founder quote was created.

Original PNGs were copied byte-for-byte from ../plans/evidence/ to assets/case-studies/. Both thumbnails display the full original capture with object-fit:contain and link to the full-size image. Image bytes and dimensions were checked. The other dashboard tiles and percentage badges are not used as case-study results.

The three anonymous e-commerce, SaaS and finance cases are compact supporting cards. Each headline and secondary metric is qualified as reported, with source status visible outside its disclosure. Their original strategies and measurement limitations remain, with clearer missing dates, baselines and responsibility details. The e-commerce screenshots are available inside #ecommerce-evidence, retaining their original Before / After order and full-size destinations. They remain explicitly non-comparable context captures and do not substantiate the separate traffic, bounce-rate or revenue claims. No anonymous claim was assigned to a named trekking client.

Added assets/case-studies.css with styles scoped to #results. Two featured columns become one on mobile; supporting cards use three columns on wide screens and stack below 900px. All five disclosures are native HTML details elements. A closing CTA links to #enquiry. No new JavaScript or links to the unfinished case-studies template were added.

Updated the existing evidence-check helper to reflect the redesigned section. Passed layout checks at 1440, 1024, 768, 390 and 320px, with no horizontal overflow or clipped copy. Verified section order, exact figures and start months, unique IDs, successful asset responses, original dashboard byte preservation, all four full-size screenshot links, keyboard-operated disclosures and visible keyboard focus. The hero #results link and enquiry CTA work; all five cases and disclosures remain available without JavaScript. Visually reviewed desktop, tablet and mobile layouts, including the mobile card at original size. No browser JavaScript errors. Evidence: ../.checks/cases-redesign-report.json, cases-redesign-*.png and cases-featured-mobile.png. Local preview only; not published.

## Service heading and business-outcome copy — December 13, 2026

Updated #services to “Professional SEO Services in Kathmandu” while retaining the “Specialist search expertise” kicker. The introduction now connects search visibility with enquiries, bookings, sales and qualified leads, with strategic guidance or agreed GrowZari implementation. Rewrote all six card descriptions to explain customer and business outcomes without promising results. The CTA now reads “Discuss your SEO goals” and retains /contact/#project.

Preserved all six service names, destinations, visuals, horizontal scrolling and arrow controls, the complete capability disclosure, additional service coverage and industry subsection. Updated the six homepage Service JSON-LD descriptions to match the visible copy. No CSS or JavaScript changes were needed.

The existing services-scroll check passed at 1440, 1024, 768, 390 and 320px: six cards, no page overflow, working arrows and end states, free scrolling, no-JavaScript fallback and no browser errors. Visually reviewed desktop and mobile captures. Parsed the JSON-LD and verified that all six descriptions match their cards and all six service destination files exist. Updated the check helper to use the current local preview port 4173. Evidence: ../.checks/services-scroll-1440.png and services-scroll-390.png. Local preview only; not published.

## Combined Search Visibility Engineering and service scope — December 13, 2026

Moved #search-visibility-engineering directly after the service cards and before Experience across industries and markets. Removed its former placement after the delivery process. The existing full-width light background, five illustrated cards, typography, tags, numbering, responsive layout and sticky stack are preserved. The industry block retains its dark styling in an adjacent wrapper; a scoped spacing rule removes the obsolete internal divider and extra inset at that new boundary.

The methodology kicker is now “What the work can include”. The introduction explicitly connects entity research to topical maps, site structure, content relationships, internal links and performance feedback. Updated the five card descriptions to connect each principle with practical application. Merged the former service-scope disclosure into “Explore the methodology and scope” beneath the cards, organised by the five principles. Preserved entity-attribute-value models, disambiguation, query networks, technical infrastructure, migrations, structured data, Core Web Vitals, semantic briefs, content sequencing, internal linking, authority development and AI citation limitations. Added plain-language semantic content networks, search-result analysis and careful baseline/comparison guidance. No formal knowledge-graph or experimental-validation claims were invented. Execution and content production remain subject to separate scope.

Changed index.html and two scoped boundary/disclosure spacing rules in assets/process-methodology.css. Existing JavaScript is unchanged. Verified section order, one methodology instance, unique IDs, five cards, no clipped copy or page overflow at 1440, 1024, 768, 390 and 320px, desktop sticky behaviour, short-window fallback and native keyboard disclosure with and without JavaScript. Visually reviewed desktop and mobile captures. No browser JavaScript errors. Evidence: ../.checks/methodology-merged-report.json and methodology-merged-1440.png / methodology-merged-390.png. Local preview only; not published.

## Standalone local SEO expertise — December 14, 2026

Replaced the industry-context disclosure with #local-expertise, a standalone section immediately after industry experience/markets and before #delivery-process. Heading: Local SEO Expertise for Kathmandu Businesses; kicker: Local knowledge. International perspective. Added assets/local-expertise.css, scoped to the new section, using the existing fonts and green palette. Desktop uses two columns with introductory copy, competitor-analysis approach and a case-study link beside three illustrated business scenarios. Mobile stacks all content; no new JavaScript or hidden disclosures.

The New Baneshwor clinic, Thamel trekking company and Putalisadak education consultancy are explicitly illustrative scenarios. Existing geographic and capability coverage is retained without repeating the international country list. The evidence panel links to the existing Nepal Intrepid Treks and Heaven Himalaya case studies without relabelling their organic enquiry figures as Maps outcomes. No new performance figures, named competitor findings or client engagements were invented.

The measurement strip explains profile call-button clicks, direction requests, website traffic attribution and enquiry/appointment records, with setup-dependent qualification and an official Google Business Profile measurement reference. It distinguishes clicks from completed calls and direction requests from actual visits. The CTA links to #enquiry.

Passed browser checks at 1440, 1024, 768, 390 and 320px: no page overflow or clipped text, three scenarios, four measurement items, correct section order, unique IDs and removal of the original dropdown. Case-study and enquiry links work by keyboard; all examples remain visible without JavaScript. No browser errors. Visually reviewed desktop and mobile screenshots. Evidence: ../.checks/local-expertise-report.json, local-expertise-1440.png and local-expertise-390.png. Local preview only; not published.


## Standalone Case Studies hub, SEO activation, and site-wide nav/footer rollout — December 14, 2026

Rebuilt `/case-studies/` from the former `noindex` legacy shell into a full Harmony-aligned hub page (`case-studies/index.html`) styled by strictly scoped `assets/case-studies-page.css` and progressively enhanced with `assets/case-studies-page.js`. Preserved the pre-change files in `../.backups/case-studies-redesign-20261214/`.

The page documents all five existing engagements without inventing baselines, dates, quotes, or percentage growth from zero: Nepal Intrepid Treks (39 reported monthly organic-search enquiries, Dec 2025–ongoing), Heaven Himalaya (56 reported monthly organic-search enquiries, Aug 2026–ongoing), plus the three anonymised e-commerce, B2B SaaS, and finance publisher cases. All four original unedited screenshots (`nepal-intrepid-enquiries.png`, `heaven-himalaya-enquiries.png`, `ecommerce-gsc-before.png`, `ecommerce-gsc-after.png`) include both an accessible `<dialog>` enlargement view and direct full-size file links, alongside explicit measurement limits and confounding-factor disclosures.

Updated `/case-studies/` metadata (`<title>` 53 chars, `robots` set to `index, follow, max-image-preview:large`, canonical, Open Graph/Twitter tags) and JSON-LD (`CollectionPage`, `BreadcrumbList`, `ItemList` with 5 items, and `FAQPage` matching the 6 visible FAQs 1:1, with zero `Review`/`Rating`/`AggregateRating` markup). Added `https://seoexpertkathmandu.com/case-studies/` to `sitemap.xml` (24 indexed URLs total).

Added `Case Studies` (`/case-studies/`) to both the header navigation and footer across all 25 HTML files (`index.html`, `about`, `pricing`, `contact`, `blog`, `reviews`, `case-studies`, all 8 service pages, all 9 blog posts, and `blog/_template.html`), replaced `/#results` with `/case-studies/` in the modern footer's Explore column, linked `/case-studies/` from the homepage `#results` CTA bar and `/reviews/` closing CTA, and refined responsive nav wrapping in `landing.css`, `home-harmony.css`, `about-page.css`, `blog-index.css`, `reviews-page.css`, and `style.css`.

Verified with `../.checks/case-studies-page-check.cjs` in headless Chrome (`failures: []`): 0px horizontal overflow, 0 clipped elements, and ≥44px touch targets at 1440, 1024, 768, 390, and 320px; Bricolage Grotesque and Inter font rendering; working sector filters, lightbox open/close, FAQ toggles, and full no-JS availability; zero header/footer overflow across tested modern and legacy routes at 1440, 390, and 320px. Local preview only; not published.


## Harmony Pricing Page Redesign, SEO/Schema Upgrade, and UTF-8 Cleanup — December 14, 2026

Rebuilt `/pricing/` (`pricing/index.html`) to match the Harmony visual system (`typography.css`, `landing.css`, scoped `assets/pricing-page.css`, and progressive-enhancement `assets/pricing-page.js`), saving the prior file in `../.backups/pricing-redesign-20261214/`.

Retained all six exact monthly engagement packages, IDs, NPR rates, inclusions, and exclusions (`#consultation` NPR 40,000, `#starter` NPR 50,000+, `#growth` NPR 80,000 featured, `#advanced` NPR 100,000, `#content` NPR 125,000, `#enterprise` NPR 150,000–250,000), along with the no-guarantee and no-free-audit policies. Added a summary metrics card, interactive fit filter (`All plans`, `Strategy only`, `Ongoing management`, `Content & scale`), a scrollable side-by-side 6-plan comparison table, a dedicated One-Off SEO Audit vs. GrowZari White-Label SEO split section, scope/cost-factor cards linking to `/blog/seo-cost-nepal/` and `/seo-audit/`, a 4-column dark-green indicative timeline with Google Search Central's timing reference, and 7 buyer FAQs.

Updated `/pricing/` metadata (`<title>` 53 chars, Open Graph/Twitter `summary_large_image`), `sitemap.xml` (`lastmod` `2026-12-14`), and JSON-LD (`WebSite`, `Person`, `Organization`, `ProfessionalService` with `areaServed` aligned to Nepal, US, UK, Germany, Australia, Portugal, `WebPage`, `BreadcrumbList`, `OfferCatalog` with all 6 NPR offers, and `FAQPage` matching the 7 visible FAQs 1:1, with zero `Review`/`Rating`/`AggregateRating` markup).

Repaired UTF-8 mojibake across all 19 affected HTML files (`blog/index.html` via `scripts/sync-blog.mjs` and the 18 legacy HTML files via CP1252-to-UTF-8 restoration), verified 0 remaining encoding issues across all 25 HTML files.

Verified with `../.checks/pricing-page-check.cjs` in headless Chrome (`failures: []`): 0px horizontal overflow, 0 clipped text, ≥44px touch targets, and proper comparison-table containment across 1440, 1024, 768, 390, and 320px; Bricolage Grotesque & Inter webfonts; interactive filters, FAQ toggles, and full no-JS fallback. Local preview only; not published.


## Harmony Contact Page Redesign, Live Form, Map & Schema Upgrade — December 14, 2026

Rebuilt `/contact/` (`contact/index.html`) to match the Harmony visual system (`typography.css`, `landing.css`, scoped `assets/contact-page.css`, and progressive-enhancement `assets/contact-page.js`), saving the prior snapshot in `../.backups/contact-redesign-20261214/`.

Added a split hero with direct phone/email/Maps details and social profile links, an overlapping quick-channel and section-jump bar, the FormSubmit project enquiry form (`#enquiry-form`, matching `CONTACT-FORM.md` with `_subject`, `_template`, `_honey`, required validation, 16px+ mobile inputs, privacy link, and direct email fallback), a brief-preparation checklist with password-safety reminder, and the verified Google Business Profile map embed (`#location-map`).

Retained all three site-wide anchor entry points (`#audit`, `#consultation`, `#project`) as dedicated cards with progressive-enhancement `"Pre-fill ... in form"` controls, direct `mailto:` draft links, and explicit no-free-audit / no-confirmed-booking disclosures. Added a 4-stage dark-green `"What happens next"` process band, 6 buyer FAQs, and a closing panel linking to `/pricing/` and `/case-studies/`.

Updated `/contact/` metadata (`<title>` 57 chars, Open Graph/Twitter `summary_large_image`), `sitemap.xml` (`lastmod` `2026-12-14`), and JSON-LD (`WebSite`, `Person` with `sameAs`, `Organization`, `ProfessionalService` with `areaServed` aligned to Nepal, US, UK, Germany, Australia, Portugal, `ContactPage`, `BreadcrumbList`, and `FAQPage` matching the 6 visible FAQs 1:1, with zero `Review`/`Rating`/`AggregateRating` markup).

Verified with `../.checks/contact-page-check.cjs` in headless Chrome (`failures: []`): 0px horizontal overflow, 0 clipped elements, ≥44px touch targets, and ≥16px form inputs across 1440, 1024, 768, 390, and 320px; Bricolage Grotesque & Inter fonts; working service pre-fill buttons, hash pre-selection, FAQ toggles, and full no-JS fallback. Local preview only; not published.


## Harmony Redesign & SEO/Schema Upgrade Across All 8 Service Pages — December 14, 2026

Rebuilt all eight service pages (`/local-seo/`, `/seo-audit/`, `/technical-seo/`, `/content-seo/`, `/ecommerce-seo/`, `/link-building/`, `/ai-search-visibility/`, and `/seo-training/`) under the unified `body.service-page` visual system (`typography.css`, `landing.css`, and strictly scoped `assets/service-page.css`) with zero inline styles and no new JavaScript required. Saved pre-change snapshots of all eight files in `../.backups/service-pages-redesign-20261214/`.

Each page features the sticky 7-link Harmony header (with `Services` highlighted active via `aria-current="page"`), split hero with service-specific vector artwork, 4-metric summary highlight strip + anchor jump bar, editorial two-column sticky split sections, structured workstream cards, dark green boundary/exclusion sections, keyboard-scrollable timeline/diagnostics tables, native `<details>` FAQ grids, dark green closing CTAs, and the canonical 3-column Harmony footer.

Resolved legacy placeholders without inventing prices, dates, or fake credentials:
- **`/seo-audit/`** (formerly 6 `.fill` placeholders): Replaced with transparent site-size scope and quoting tiers aligned with `/pricing/` and `/contact/` (no free audit, bespoke NPR quote provided upfront before commitment).
- **`/seo-training/`** (formerly 15 `.fill` placeholders): Positioned cleanly as bespoke 1-to-1 mentoring and private in-house team SEO coaching scheduled around client sites in Kathmandu, online, or hybrid—keeping `Service` schema rather than premature `Course` schema, with honest disclaimers (no job guarantee, no employer-facing accredited certificate).
- **`/ai-search-visibility/`**: Updated freshness review notice from August 2026 to December 2026 (`dateModified: 2026-12-14`) alongside the verified 7-agent AI crawler table (`OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`, `Bingbot`).

Updated all `<title>` tags (`44–58` chars), `<meta name="description">` (`138–153` chars), `og:image` / `twitter:image` (`summary_large_image`), `robots` (`index, follow, max-snippet:-1, max-image-preview:large`), `theme-color`, `favicon.svg`, `sitemap.xml` (`lastmod: 2026-12-14` across all 8 service URLs), and JSON-LD `@graph` (`WebSite`, `Person`, `Organization`, `ProfessionalService`, `WebPage`, `BreadcrumbList`, `Service`, and `FAQPage` matching all 6 visible FAQs 1:1 per page with zero `Review`/`Rating`/`AggregateRating` markup). Preserved exact internal prose link budgets (`/local-seo/` 4/5, `/seo-audit/` 5/5, `/technical-seo/` 2/5, `/content-seo/` 2/5, and 1/5 across `/ecommerce-seo/`, `/link-building/`, `/ai-search-visibility/`, `/seo-training/`).

Verified across all 8 service pages × 5 viewports (`1440`, `1024`, `768`, `390`, `320`) with `../.checks/service-pages-check.cjs` (`failures: []`): 0px horizontal overflow, 0 clipped headings/buttons, ≥44px interactive touch targets, verified `Bricolage Grotesque` + `Inter` font rendering, working interactive FAQ toggles, full no-JS rendering on sampled pages, zero `.fill` placeholders, zero mojibake, zero inline styles, zero console/network errors, and visual screenshot review across desktop fold and mobile captures. Local preview only; not published.


## Site-Wide Verification & `_site/` Preview Rebuild — December 14, 2026

Updated `scripts/build-pages.mjs` to clean `_site/` before rebuilding and prefix/verify `data-lightbox-src` attributes for `/seo-expert-kathmandu/` preview paths, and registered `assets/contact-page.css`, `assets/contact-page.js`, `assets/pricing-page.css`, `assets/pricing-page.js`, and `assets/service-page.css` with `git add -N` so `git ls-files` includes them in preview builds. Also resolved a `22px` horizontal overflow on `/reviews/` at `320px` in `assets/reviews-page.css` (`flex-wrap: wrap` on `.rv-gbp-top` and `.rv-platform-top`, `minmax(0, 1fr)` on single-column mobile grids).

Rebuilt `_site/` via `node scripts/build-pages.mjs` (`Built 24 preview pages; verified 943 internal references`) and verified all 24 published routes plus 11 `_site/` preview routes with `../.checks/site-wide-check.cjs` (`failures: []`): 1:1 `sitemap.xml` coverage across all 24 pages, 616 verified internal links and `#fragment` targets, zero UTF-8 mojibake, zero `.fill` placeholders, valid JSON-LD with zero `Review`/`Rating`/`AggregateRating`/`Course` `@type` nodes, `0px` horizontal overflow and `0` clipped headings/buttons across `1440`, `390`, and `320px`, full image loading, and verified `/seo-expert-kathmandu/case-studies/` lightbox image opening (`naturalWidth: 1617`). Local preview only; not committed or pushed.


## Single-Source Unified Header & 4-Column Footer Rollout — December 14, 2026

Replaced duplicated per-page header/footer markup and styling drift with one build-time single source of truth across all 25 HTML files (24 published pages + `blog/_template.html`):

- **Master Partials**: Created `includes/header.html` (top contact strip, sticky Harmony header, 7-link main nav, unified `Request an SEO Audit` CTA linking to `/contact/#audit`) and `includes/footer.html` (4-column deep-green footer: Brand + 5 social profiles | `Services` linking all 8 service pages | `Explore` linking Case studies, Client reviews, SEO pricing, Professional background, SEO insights, and Contact | `Start a conversation` linking Email, Phone, Book consultation, and Request audit).
- **Canonical Chrome Stylesheet**: Created `assets/site-chrome.css` (loaded last in `<head>` across all 25 files) so every page renders pixel-identical header spacing, colors, sticky desktop behaviour, `<=680px` stacking, 4→2→1 footer columns, and `≥44px` interactive targets down to `320px`.
- **Automated Sync (`scripts/sync-chrome.mjs`)**: Syncs `<!-- SITE:HEADER:START/END -->` and `<!-- SITE:FOOTER:START/END -->` blocks across all 25 files, preserves `<div class="bp-progress">` on blog posts, automatically assigns `aria-current="page"` for each route's active nav and footer links, provides `--check` validation (`Chrome in sync across all 25 files`), and runs automatically inside `scripts/build-pages.mjs` (while excluding `includes/` from `_site/`).

Rebuilt `_site/` preview (`Built 24 preview pages; verified 1183 internal references`) and verified with `../.checks/site-wide-check.cjs` (`failures: []`): identical computed `.site-header` and `.site-footer` geometry/colors across all 24 source routes, 832 verified internal links/fragments, `≥44px` chrome touch targets, `0px` overflow and `0` clipped text at `1440`, `390`, and `320px`, 11 verified `_site/` preview routes, and visual screenshot comparison across homepage, service page, and blog post captures. Local preview only; not committed or pushed.
