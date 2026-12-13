# Sitewide typography implementation plan

Date: 13 December 2026
Status: Approved and implemented locally on 13 December 2026. No deployment performed.

## 1. Direction and verified reference

Use **Bricolage Grotesque for headings** and **Inter for body copy and interface text** across all 24 existing HTML pages.

The supplied screenshot corresponds to the SortLens homepage. Its current public HTML and stylesheet declare:

- Heading family: Bricolage Grotesque, optical sizing enabled.
- Hero heading: weight 800; tracking -0.045em; line-height 1.14; responsive size `clamp(2.5rem, 5.6vw, 4.55rem)`.
- Body family: Inter. The introductory paragraph uses 16.5–18px text and 1.64 line-height.
- Both font families are self-hosted variable WOFF2 files with `font-display: swap`.

These are verified CSS declarations, not an exact pixel-size inference from the screenshot, which may be scaled. Our recommendation adopts the font pairing and hierarchy, not the reference's orange palette, centered hero composition or button design.

Sources:

- Reference website: https://usesortlens.com/
- Inspected reference stylesheet: https://usesortlens.com/assets/index-eNtNp8WB.css
- Bricolage Grotesque upstream: https://github.com/ateliertriay/bricolage
- Inter upstream: https://github.com/rsms/inter

## 2. Current website audit

| Page group | Current styling | Typography issue |
| --- | --- | --- |
| Homepage | `landing.css`, `home-harmony.css`, plus three section stylesheets | Segoe UI headings at weight 650, with several local size/weight overrides |
| About, Pricing, Contact | `landing.css` | Arial headings and Segoe UI body copy; separate Georgia treatments |
| Other 20 pages, including services and blog | `style.css` | System sans headings, serif body stack and monospace labels |

There are no actual font binaries in `assets/fonts/`; its README records the historical font setup. Merely changing a font name would therefore leave the site rendering fallback fonts.

## 3. Proposed typography system

Sizes below are starting targets at a normal 16px browser root size, implemented with rem-based responsive rules. Final values will be checked inside the existing layout, not copied indiscriminately from a full-width reference hero.

| Role | Font / weight | Desktop target | Mobile target | Treatment |
| --- | --- | --- | --- | --- |
| Homepage hero H1 | Bricolage Grotesque 800 | 64–72px | 38–44px | Line-height 1.10–1.14; tracking about -0.045em |
| Inner-page H1 | Bricolage Grotesque 800 | 44–56px | 32–40px | Same character, scaled for narrower content columns |
| Main section H2 | Bricolage Grotesque 700 | 38–46px | 28–34px | Line-height about 1.15; tracking about -0.03em |
| Card and subsection H3/H4 | Bricolage Grotesque 650–700 | 20–26px | 19–23px | Line-height 1.2–1.3; mild negative tracking |
| Introductory copy | Inter 400 | 18–20px | 17–18px | Relaxed line-height, approximately 1.6 |
| Long-form body copy | Inter 400 | 17–18px | 16–17px | Line-height 1.6–1.7; readable line length |
| Card body and form inputs | Inter 400 | 16px or larger | 16px or larger | No tight heading-style tracking |
| Buttons, navigation, form labels | Inter 500–600 | 14–16px | 14–16px | Existing control dimensions and usable hit areas retained |
| Secondary metadata | Inter 400–500 | 12–14px | 12–14px | Never use tiny metadata sizing for important instructions |
| Results, prices, large statistics | Bricolage Grotesque 700 | Retain current component scale | Retain current responsive scale | Do not enlarge cards to accommodate a font change |

The legacy pages will adopt Inter for body copy and ordinary labels, replacing the current serif/monospace mixture. Actual code, URLs where needed, and technical preformatted examples may retain a system monospace face. Existing semantic emphasis and italics must remain legible; supply a licensed italic face if the content audit requires one.

## 4. Implementation sequence after approval

### A. Establish one shared font source

1. Obtain the font binaries from their legitimate upstream distributions, not by copying the reference website's hosted assets.
2. Save optimized variable WOFF2 files under `assets/fonts/`, along with their license notices and version/source information.
3. Add `assets/typography.css` for the shared `@font-face` rules and tokens such as `--font-display` and `--font-body`.
4. Use `font-display: swap`, verified fallback stacks and optical sizing. Measure actual file sizes; do not reuse the old unverified “40KB” promise.
5. Preserve required punctuation, symbols and accented characters when selecting subsets. Check any Nepali-script content and its fallback separately.

### B. Migrate both stylesheet systems

1. Reference the shared typography stylesheet from all 24 HTML documents before their existing stylesheets.
2. Replace explicit Arial/Segoe UI/Georgia typography rules where they conflict with the chosen roles.
3. Map legacy `--head`, `--body` and ordinary `--util` usage to the new roles; retain true technical monospace exceptions explicitly.
4. Update homepage-specific overrides so they cannot silently reinstate Segoe UI or weight 650 on the hero.
5. Review process, industry and review-section rules, including H4, buttons, metadata and form controls. Resolve typography conflicts in their owning rules rather than layering repeated overrides.
6. Treat text-based wordmarks deliberately; preserve any actual logo artwork. Text embedded in supplied screenshots/photos is not editable website typography and remains untouched.

### C. Tune within the existing design

1. Check the homepage hero first, followed by the compact e-commerce evidence card, services, approach, pricing, FAQs and enquiry form.
2. Check About, Pricing and Contact, then the narrower service and blog layouts.
3. Preserve grid columns, containers, image dimensions, card padding, section order, colors, border radii and content.
4. Font changes naturally alter line wrapping. Resolve problems with appropriate role sizing, line-height and tracking—not wider cards, clipped text, forced fixed heights or smaller-than-readable body text.
5. Keep existing heading semantics, links, anchor IDs, schema, accessibility labels and interactions intact.

### D. Optimize and verify

- Confirm actual font loading, correct weight ranges and zero missing font requests; a computed family name alone is not proof the font rendered.
- Preload only above-the-fold font files that are used, with correct paths and crossorigin attributes. Do not add a third-party font CDN or new JavaScript.
- Measure font transfer size and font-swap layout shift under slow and failed font loads. Derive any fallback metric adjustments for our own font files rather than copying another site's percentages.
- Inspect all 24 pages, including H1–H4, navigation, buttons, labels, tables, body copy and footer text.
- Compare screenshots at 1440, 1024, 768, 390 and 320px; test 200% zoom and user text enlargement.
- Check no horizontal overflow, missing glyphs, clipped headings, overlapping controls or unreadable metadata.
- Recheck sticky-header anchor clearance, FAQ expansion, service navigation, enquiry behavior and original-size evidence links.
- Compare the featured evidence card with its approximately 496px desktop baseline at 1440px. Keep its compact two-thumbnail composition; disclose material height changes rather than hiding them with clipping.
- Present desktop and mobile previews for visual review before considering the rollout finished. No deployment is included.

## 5. Files in scope

- New: `assets/typography.css`; licensed font files and notices under `assets/fonts/`.
- Typography edits: `assets/landing.css`, `assets/home-harmony.css`, `assets/style.css`, and relevant rules in `process-methodology.css`, `industries.css`, `client-reviews.css`.
- Shared font/style references in all 24 existing HTML documents.
- Documentation: `assets/fonts/README.txt` and `LANDING-IMPLEMENTATION.md`.

## 6. Explicitly unchanged

Brand green and accent colors; existing layout and section composition; all supplied images and their cropping; the compact evidence-card design; copy, business claims and statistics; SEO structure; URLs; current functionality. This is a typography rollout, not another website redesign.

Approval decision: proceed with **Bricolage Grotesque + Inter**, applied across the whole website using the role-based sizing above.

## 7. Implementation and verification outcome

- All 24 pages now load the shared self-hosted typography. Browser font inspection confirmed actual Bricolage Grotesque heading glyphs and Inter text, not just CSS family names.
- 120 viewport checks passed (24 pages × 1440/1024/768/390/320px); no horizontal overflow or clipped headings/controls was detected. Representative desktop and mobile screenshots were visually reviewed.
- Seven representative routes passed the 200% zoom-equivalent viewport check and doubled-root-font-size check (14 checks). Industry panel heights now use equivalent rem values so enlarged labels remain readable; their normal-size dimensions are unchanged.
- Delayed and blocked fonts were tested on the homepage and an inner page. Fallback text remained visible with no overflow. Observed layout-shift sums in the delayed local tests were approximately 0.0085 and 0.0002; these are lab observations, not a field Core Web Vitals guarantee.
- Both upright fonts together transfer 150,756 bytes (147.2 KiB). The additional 79,716-byte Inter italic file loads only where used; real italic rendering was confirmed on the two pages containing emphasis.
- The featured evidence card measures 494.625px at 1440px, versus approximately 496px before. Captures remain uncropped and byte-identical, with working original-size links.
- HTML content hashes, excluding the new stylesheet/preload links, match the pre-change copies on all 24 pages. Copy, metadata, schema, existing scripts, anchors and link destinations were preserved.
- FAQ opening, anchor clearance, industry selection, evidence links and enquiry validation were checked. The test prevented form navigation; no email was sent. Third-party map content was excluded from these typography-specific tests.
- Reports and screenshots: `../.checks/typography/after.json`, `resilience.json`, `interactions.json`, and the `after-*.png` files. Original HTML/CSS copies: `../.checks/typography/original/`.
