SELF-HOSTED TYPOGRAPHY — 13 December 2026
========================================

Approved reference pairing:
  Bricolage Grotesque — headings, wordmarks and display figures
  Inter — body text, navigation, buttons, forms and ordinary labels

All 24 pages load ../typography.css. That stylesheet owns the @font-face
declarations and --font-display / --font-body / --font-mono tokens.
landing.css and style.css retain their respective layouts and use these roles.
There are no browser-time requests to Google Fonts or another font CDN.

FILES AND ACTUAL TRANSFER SIZES
------------------------------
bricolage-grotesque-latin.woff2   77,836 bytes
inter-latin.woff2                72,920 bytes
inter-latin-italic.woff2         79,716 bytes

The two upright files total 150,756 bytes (147.2 KiB), before HTTP overhead.
Both are preloaded because headings and body text appear above the fold.
Inter italic is not preloaded; it downloads only when used, including the
existing emphasis in the Local SEO and E-commerce SEO pages.

All faces use font-display: swap. Fonts are variable with the declared
400–800 weight range; optical sizing is automatic. Font sizes use rem and
responsive clamps. Browser/system fallback remains available if fonts fail.
Real code/preformatted examples retain a system monospace stack.

PROVENANCE AND LICENSES
----------------------
Downloaded from the official Google Fonts distribution, not from SortLens:
  Bricolage Grotesque distribution v10
  Inter distribution v21
The binary URLs, original declarations and SHA-256 hashes are in sources.json.

Upstream projects:
  https://github.com/ateliertriay/bricolage
  https://github.com/rsms/inter

Keep Bricolage-OFL.txt and Inter-OFL.txt with the files when distributing
the website. Both are the providers' SIL Open Font License notices.

CHARACTER COVERAGE
------------------
The official Latin subsets include common accented Latin characters,
typographic punctuation, currency marks and mathematical minus.
Symbols outside the subsets use system fallback. Nirmala UI is included
for Devanagari fallback on Windows; other platforms may use their own
available script fonts. The current HTML does not contain Devanagari text.
For a future Nepali-language page, audit the real copy and add a licensed
Devanagari webfont if consistent cross-platform shaping is required.

MAINTENANCE
-----------
Do not restore the historical Source Serif or nonexistent Inter-var files.
Do not add a second font declaration in a component stylesheet.
Do not copy fallback metric percentages from a different font release.
Run the checks from the workspace root:
  node .checks/typography-check.cjs after
  node .checks/typography-resilience.cjs

The original pre-change HTML and CSS are outside the served website:
  ../../../.checks/typography/original/
Current image/evidence requirements remain in ../../LANDING-IMPLEMENTATION.md.


