# seoexpertkathmandu.com

> **Current implementation — 13 December 2026:** the supplied landing-page copy is
> implemented across Home, About, Pricing and Contact using `assets/landing.css`.
> The homepage now adds the approved Harmony-inspired layout via `assets/home-harmony.css`;
> its scoped styles do not change the other pages.
> See [LANDING-IMPLEMENTATION.md](LANDING-IMPLEMENTATION.md) for the current design,
> contact flow, asset checklist and verification. The older landing-page measurements,
> `.home`/rail layout instructions, missing-font requirements, placeholder counts and
> contact-form instructions below are historical and do not describe these four pages.
> Existing service/blog content and its editorial rules remain in place. Shared phone,
> email and audit links have been updated across all 24 pages.

Twenty-four pages of hand-written static HTML. No build step; existing homepage enhancements remain in their own scripts.
The homepage's user-approved Kathmandu map loads OpenStreetMap's interactive iframe;
the enquiry form uses a native email-draft handoff, not a hosted submission endpoint.
`landing.css` serves the four rebuilt pages; `home-harmony.css` adds the homepage design;
`style.css` serves existing documents.
All 24 pages share self-hosted Bricolage Grotesque headings and Inter body/interface text via
`assets/typography.css`. Actual font files and license notices are in `assets/fonts/`;
there are no third-party runtime font requests. See `TYPOGRAPHY-PLAN.md` for the approved scope.
This is a local preview, not publication approval: authentic evidence and other
page-specific placeholders still need review before upload.

Twenty-two of the twenty-four currently permit indexing. This is their existing
technical configuration, not a declaration that all content is publication-ready.
Two structural shells carry `noindex` until their evidence is supplied.

```
PUBLISHABLE — in the nav or footer, in the sitemap, indexable
  index.html               SEO Expert in Kathmandu              ~1,640 words  ← landing page
  seo-audit/               SEO Audit                            ~2,500 words
  local-seo/               Local SEO & Google Business Profile   ~2,500 words
  technical-seo/           Technical SEO                        ~2,500 words
  content-seo/             Content & On-Page SEO                ~2,500 words
  ecommerce-seo/           Ecommerce SEO                        ~2,500 words
  link-building/           Link Building                        ~2,400 words
  ai-search-visibility/    AI Search Visibility                 ~2,500 words
  seo-training/            SEO Training                         ~2,200 words  ← see warning
  pricing/                 SEO Pricing                          ~1,500 words
  about/                   About Bishal Oli                     ~1,200 words
  contact/                 Contact                                ~500 words
  blog/                    Writing — curated index of the nine posts below

BLOG POSTS — nine Tier-2 posts, three clusters of three, ~1,300-1,700 words each.
The arrow is the one commercial page each post links up to; that is the whole cluster design.
  blog/traffic-but-no-enquiries/              -->  /seo-audit/
  blog/common-seo-mistakes-nepali-websites/   -->  /seo-audit/
  blog/what-seo-audit-checks/                 -->  /seo-audit/
  blog/not-showing-google-maps-kathmandu/     -->  /local-seo/
  blog/how-kathmandu-customers-search/        -->  /local-seo/
  blog/how-google-ranks-local-businesses/     -->  /local-seo/
  blog/seo-cost-nepal/                        -->  /pricing/
  blog/how-long-seo-takes/                    -->  /            (the only one to the homepage)
  blog/measure-seo-results/                   -->  /seo-audit/

UNPUBLISHED SHELLS — noindex, not in the nav, not in the footer, not in the sitemap
  case-studies/            full structure, every fact a placeholder
  reviews/                 full structure, every quote a placeholder

SUPPORT
  assets/style.css         the whole design system
  assets/fonts/README.txt  the two font files to add, and where to get them
  robots.txt
  sitemap.xml              twenty-two URLs
  serve.bat                local preview only — does not need uploading
  serve.ps1                the server serve.bat runs
```

The homepage word count is the one to read twice. **1,640 words are visible; 2,224 are in the
DOM.** The difference is not padding — it is roughly 580 words of prose that moved bodily into
collapsed `<details>` during the landing-page pass. A crawler reads all 2,224, the `FAQPage`
schema still claims every one of those answers, and a reader scrolling for a price does not
have to walk through them. Nothing was deleted to hit that number. If you ever "tidy up" by
removing a `<details>`, you are deleting indexable copy, not whitespace.

The two shells are reachable only by typing the URL. That is deliberate, not an
oversight: an empty page linked from the navigation is a promise you have not kept.

---

## Viewing it on your computer

**Double-click `serve.bat`.** It starts a small web server in this folder and opens
`http://localhost:8181/` in your browser. Leave the console window open while you browse;
Ctrl+C there stops it. It needs nothing installed — `serve.ps1` uses only what already
ships with Windows.

The port is 8181 rather than the more obvious 8000 because Windows had 8000 in an excluded
port range on the machine this was set up on, and `http.sys` refuses to bind an excluded
port. If 8181 is ever taken too, change `$port` at the top of `serve.ps1`. To see what is
excluded on your machine: `netsh int ipv4 show excludedportrange protocol=tcp`.

That window logs every request, which is the closest thing here to a link checker. A red
`404` line means something on the site points at a file that does not exist. Clicking
through all twenty-two publishable pages and seeing no red is a real check worth doing, and
it takes about ten minutes. The blog is the part worth clicking hardest: every post links up
to exactly one commercial page, and a typo in one of those is invisible on the page itself.

**Three 404s are expected right now, and only three.** They are missing assets, not broken
links, and every one of them is a file you need to add:

```
/assets/fonts/inter-var-latin.woff2         see assets/fonts/README.txt
/assets/fonts/source-serif-var-latin.woff2  see assets/fonts/README.txt
/favicon.ico                                any 32x32 .ico in the site root
```

Until the two fonts are added, every page renders in the fallback stacks and nothing is
broken — `font-display: swap` means text paints on the first frame regardless. A fourth red
line, or a 404 for anything ending `.html` or `/`, is a real fault. Add these three and the
log goes clean, which is what makes it useful as a check.

**Do not just double-click `index.html`.** It will load, but it will look broken: no
styling, and every link dead. That is not a bug in the site. The pages use root-relative
paths — `/assets/style.css`, `/seo-audit/` — which is what you want on a real host, because
they keep working no matter how deep a page sits. Opened as a `file://` document the
browser resolves that leading `/` against `C:\`, finds nothing, and renders naked HTML.

Serving over HTTP is also the more useful test: it exercises the exact paths production
will use, so if a link or the stylesheet is wrong you find out now rather than after
launch. Two things to confirm while you click around — every nav item loads a real page,
and the placeholders you need to replace show up with a red dashed underline.

If PowerShell is blocked on your machine and you have Python, this is equivalent — run it
in this folder, then open `http://localhost:8181/`:

```
python -m http.server 8181
```

---

## Before you publish — do these in order

Anything you must supply yourself is marked in the pages with a red dashed underline. That
is the `.fill` class. It renders **visibly** on purpose: an invented price or credential
should be impossible to publish by accident.

**There are 184 of them.** Forty-eight are the phone and email in the footer, repeated across
all twenty-four pages, so the real count of distinct things you need to know is closer to a
hundred and forty. They are not evenly spread:

```
case-studies/            35     shell — nothing in it is real yet
index.html               31     ← 26 of these are in the proof band; see below
pricing/                 17     no figure on the page is real
seo-training/            17     no date, format or fee is real
reviews/                 16     shell — every quote is a placeholder
about/                   10     your own history and credentials
contact/                  9     phone, email, hours, reply time
seo-audit/                8     the four audit fee bands
technical-seo/            2     footer phone + email only
content-seo/              2     footer phone + email only
ecommerce-seo/            2     footer phone + email only
link-building/            2     footer phone + email only
ai-search-visibility/     2     footer phone + email only
local-seo/                2     footer phone + email only
blog/                     2     footer phone + email only
nine blog posts           3     each — publish date, footer phone, footer email
```

**Count occurrences, not lines, if you check this yourself.** `index.html` matches
`class="fill"` on 25 lines but carries 31 placeholders, because the growth strip puts two on
a line (`FROM → TO`). Every other file has one per line, so a line count gives the right
answer everywhere except the homepage — which is exactly the file where being wrong matters.

**The homepage jumped from 5 placeholders to 31, and that is the single most important line
in this file now.** The landing-page pass added section `05 · Proof` — a three-column growth
strip and a four-badge certification row — because a page arguing for expertise entirely in
prose has nothing for a reader to look at. You told me the categories are true: you *do* hold
SEO certifications and you *do* have client growth cases. So the modules are built at full
size, with real layout and real labels, and **every number, client name and badge image in
them is a marked placeholder.** Twenty of the 31 fills are in that one band.

That was a deliberate choice over dummy content that looks real. This page tells the reader,
twice, to go and verify the numbers in their own Search Console. A plausible-looking fake
figure on it is the one lie that would cost you the sale, and it is exactly the kind of thing
that ships by accident three weeks later because it looked finished. Read the long comment
above band 05 in `index.html` before you fill any of it in. **Twenty-six of the 31 fills are
in that one band**; only five sit outside it — three in the contact band, two in the footer.

Read that bottom block again, because it is the useful fact in this file: **six of the eight
service pages, and all nine blog posts, need nothing but a phone number and an email
address.** Everything else on them is already written and already true. If you want the site
live this week, fill in the NAP and publish those fifteen pages plus the blog index.

**The homepage now needs one more decision before it can go with them.** It is no longer a
fill-in-the-NAP page — band 05 holds 20 placeholders. You have two honest options and both are
fine:

1. **Supply the real figures** and the four certification verification links.
2. **Delete the whole band** from `index.html`, then renumber `06`–`09` down to `05`–`08` in
   the same edit. Nothing outside that band refers to it — no body copy, no nav item, no schema
   node, verified by grep — so the page stays coherent without it. The renumbering is the only
   consequence, and it is not optional: that numeral column is the one element on the page
   claiming to be exact, so a gap in it reads as breakage.

**What you must not do is publish it with the placeholders still showing**, and the crimson
underline exists precisely so that mistake is impossible to make quietly. Leave the rest of the
site for when you have the numbers.

When you replace a placeholder, delete the whole `<span class="fill">…</span>` wrapper, not
just the text inside it. On `case-studies/` watch for `<b class="fill">` too — the headline
figure uses `<b>` because of a CSS specificity quirk documented in `assets/style.css`.
Do not "fix" it into `<b><span class="fill">`; that shrinks the number to caption size.

### 1. Blocking — the site loses enquiries without these

**The contact form has no destination.** `contact/index.html` has `action=""`. Point it
at a form endpoint (Formspree, Web3Forms, Netlify Forms, or your host's handler) and
**send yourself a test submission**. An unconfigured form fails silently, which is worse
than having no form at all.

**Phone and email.** Search every file for these five strings and replace all of them:

```
ADD PHONE                            visible footer text, 24 pages
ADD EMAIL                            visible footer text, 24 pages
tel:+977ADDPHONE                     the dead click-to-call link, contact/ only
+977-ADD-PHONE-NUMBER                inside JSON-LD, index.html and contact/ only
ADD-EMAIL@seoexpertkathmandu.com     inside JSON-LD, index.html and contact/ only
```

The last two are the ones that bite. A leftover placeholder inside JSON-LD is not visible
text a reader will point out to you — it is invalid structured data that sits there
quietly. Only two files declare the phone in schema; the other twenty-two reference the same
entity by `@id`, which is why there are fewer places to fix than you might expect.

**Viber / WhatsApp rows.** Fill them in or delete the rows. For Nepali SMB buyers these
usually convert better than email, which is why they are listed above email — but an empty
row is worse than no row.

### 2. `seo-training/` — do not publish this page yet

This is the one page in the site that is actively harmful in its current state. It has 17
placeholders and six of them are in the Format table: dates, duration, class size, delivery
mode. A training page with no dates and no fee tells a reader you are not really running
this, which is worse for you than having no training page at all.

Either fill in sections 03 and 07, or delete both `seo-training/` and its `<url>` block from
`sitemap.xml` before you upload. Do not publish it half-finished and plan to come back.

The `Course` schema at the foot of that file is commented out on purpose. It requires real
dates, a real fee and a real delivery mode, and Google's course rich results are one of the
easier things to get a warning over. Uncomment it on the same day you fill in the tables,
not before. Section 05 also publishes no salary figures — leave it that way unless you have
a source you would be willing to name on the page.

### 3. Pricing — the page is a skeleton until you set numbers

`pricing/index.html` has 17 placeholders. Nothing on that page is a real figure. You need:

- Audit fees by site size (four bands) — these live on **`seo-audit/`**, section 07
- One-off project fees: GBP fix, technical sprint, migration protection, hourly rate
- Three retainer bands: Foundation / Growth / Competitive
- Minimum term, notice period, deposit percentage, payment methods, tax treatment
- Whether you offer a long-commitment discount (there is a FAQ answer waiting for it)

**One rule that matters:** the audit fee appears on `seo-audit/` and is *referenced* from
`pricing/` rather than repeated. Keep it that way. Two copies of a price drift apart, and
that is exactly what the topical map's intent-collision fix was designed to prevent. The
same rule applies to the planned `/blog/seo-cost-nepal/` post — it must link to `/pricing/`
rather than restate the ranges.

**Second rule:** the JSON-LD on `pricing/` and `seo-audit/` deliberately carries no price
numbers yet. When you add `price` / `minPrice` / `maxPrice`, they must match the visible
tables character for character. Schema that disagrees with the on-page price is a real
manual-action risk, not a cosmetic one.

**`priceRange` is omitted from the schema on every page.** It expects a range a reader
could act on — `"NPR 25,000 - NPR 150,000"` — not a bare currency code. Add it to the
`ProfessionalService` block on `index.html` and `contact/index.html` once the retainer
bands are real, and keep it consistent between the two.

### 4. About — this is your E-E-A-T page, and it is currently hollow

Ten placeholders in `about/index.html`. The important one is the second paragraph: your
own origin story, specific, with a year in it. Google and human readers both use that
paragraph to decide whether you are a real practitioner with a history.

**Delete rather than soften.** Any row in the Experience table you cannot evidence to a
stranger should be removed entirely. An empty row is neutral; a vague one invites a check
that it will fail. This applies hardest to client counts and certifications.

**`sameAs` is an empty array in the JSON-LD.** Add real profile URLs only — LinkedIn is
the single most valuable one for confirming you as an entity. An empty array is fine; a
fabricated URL is not. The array appears on both `index.html` and `about/`, and both
describe the same `#person` node, so fill in both or neither.

### 5. Contact — hours and address

`openingHoursSpecification` is commented out of the schema. Fill in real hours and
uncomment, or leave it out. Published hours you do not keep are worse than none.

**Do not add `streetAddress` to any JSON-LD block** unless you are publishing a
verifiable Kathmandu address. Every page is currently set up as a service-area business:
`addressLocality: Kathmandu`, `addressCountry: NP`, plus `areaServed`. That is legitimate
and safe. A fabricated address is grounds for removal of your Google Business Profile.

If you do get a verifiable address, the phone number in the schema must match your Google
Business Profile character for character. That is the whole point of NAP consistency, and
your own `local-seo/` page sells it.

### 6. The three shells — how to bring each one live

Each has a numbered `BEFORE PUBLISHING` comment at the foot of the file. Read it before you
touch the page; it is longer and more specific than this summary.

**`case-studies/`** — 35 placeholders across one full case template and two stubs. You can
publish with **one** case filled in; one real, named, dated case study beats three vague
ones. Every case demands a "what else changed at the same time" section and a "what did not
work" section, and those are not optional decoration. They are the reason the page is
credible. Never present a percentage without the absolute numbers behind it: 2 clicks to 8
is a 300% increase and reads as dishonest the moment anyone asks.

**`reviews/`** — 16 placeholders across five quote blocks. Do not write a review for anyone,
not even as a draft for them to approve. The fifth block uses `.quote--unverified` for a
reviewer who will not be named, and it renders with a grey rule instead of an ink one, so an
anonymous review visibly reads as weaker evidence than a named one. Keep that distinction.
When it goes live, link it from `contact/` or the footer — **not** from the main nav. A
"Reviews" tab in a one-person consultant's nav sets an expectation of volume you cannot meet.

**`blog/`** — 11 placeholders, one per cluster. The index is organised by cluster rather
than reverse-chronological, and each section carries an HTML comment listing that cluster's
planned URLs and titles from the topical map. Publish the section as soon as it has one post
in it. Note that the index does not link to any service page: the posts do that. An index
linking to eight money pages spreads its authority across all of them and concentrates none.

Two planned posts are flagged in the topical map as approved *with restrictions*, and the
restrictions are recorded in the `blog/` comments: `/blog/seo-cost-nepal/` must quote no
market-wide figures beyond your own rates, and `/blog/agency-freelancer-in-house/` must not
name or characterise any local agency and must state plainly the cases where an agency or an
in-house hire beats a freelancer. A comparison that always concludes "hire me" is not a
comparison.

**When any shell goes live:** remove its `noindex`, add its `<url>` block to `sitemap.xml`,
and add the link to the footer. All three steps, same day.

### 7. After it goes live

- Upload everything **except `serve.bat`, `serve.ps1`, `README.md` and
  `assets/fonts/README.txt`.** The first two are local conveniences. The two README files are the
  reason this line changed: served over HTTP they both return **200**, which means that after
  upload anyone could read `https://seoexpertkathmandu.com/README.md` and get your unset pricing
  strategy, every placeholder you have not filled, and the list of pages you decided not to
  publish. Nothing in them is secret, but none of it is for customers either. `robots.txt` will
  not help — it discourages crawling, not reading. Just do not upload them.
- Add the two font files to `assets/fonts/` before or with the upload, and confirm the
  preview log is clean. `assets/fonts/README.txt` lists them, where to get them, and the
  other assets still missing — favicon, og:image, your photograph, certification badges, logos
- Submit `sitemap.xml` in Google Search Console
- Request indexing for the twelve URLs in the sitemap
- Check all twelve in the Rich Results Test — every one carries JSON-LD, and the eight
  service pages each carry `Service` plus `FAQPage`
- Set up 301 redirects from any old URLs if this replaces an existing site
- Confirm HTTPS and that `http://` and the `www.` variant both redirect to one canonical host
- Create the Google Business Profile if it does not exist, and make its name, phone and
  category match this site exactly

---

## Rules the site is built on — keep these when you add pages

**Internal links are capped at 2–3 per page**, counted as unique targets rather than raw
instances. Not 10–20. A page with twenty outbound internal links declares nothing about what
matters. Every publishable page currently sits at or under one or two body links, and the
audit was done by hand — see the counts below.

**The homepage services section is the one deliberate exception.** It links to all eight
money pages from body copy, and the reason is written into the file as a comment: Model 1
forbids a `/seo-services/` page, so the homepage *is* the services hub, and it is the only
real internal link path into each service. The footer links there too, but footer links are
sitewide boilerplate. A hub with a link cap is not a hub. The compensation is that no
*topical* target on the homepage is linked twice — every one of the eight services is linked
exactly once from the card grid at `#services`. Each card is a single `<a>` wrapping the icon,
the service name, what it covers and a "start here when" line, so the anchor text is the whole
description rather than two words; the grid replaced a three-column table in the design pass
without losing anything a crawler was using.

**Conversion links are counted separately from topical links.** The homepage links
`/contact/` **five times**, and a raw count of five looks like over-linking until you split it:

| Kind | Where | Count |
|---|---|---|
| Navigation | the "Contact" nav item, the footer link | 2 — sitewide boilerplate, on all fifteen pages |
| Conversion | masthead `Get a read` button, hero button, ink CTA at `#start` | 3 |

`/seo-audit/` is linked twice for the same reason — once from the services grid as a topical
link, once from the ink CTA, which offers the audit as the next step.

A promotional block is a different class of element from body copy — the design notes already
say promotional elements must not blend into informational copy — so a link inside one does
not spend the topical link budget. Do not "fix" any of these by deleting one; the whole point of
a landing page is that the conversion link is the one link you repeat. The rule that still holds
without exception is the topical one: **no service page is linked more than once from homepage
body copy.**

**The homepage links thirteen unique internal targets, and eleven of them are pages.** The other
two are `/` (the wordmark and the "Home" nav item) and `/#services` (the "Services" nav item).
That nav href keeps its leading slash even here on the homepage, where a bare `#services` would
also work, because the masthead markup is byte-identical on all fifteen pages and on the other
fourteen the path is required. A fragment-only difference is a same-document navigation, so it
does not reload the page.

**`/case-studies/` is deliberately not linked from the proof band** while it is a `noindex`
shell. `/seo-training/` *is* linked twice — from the services grid and the footer — and that is
correct: it is an indexable page. The `noindex` set is exactly `case-studies/`, `blog/` and
`reviews/`, and none of the three is linked from anywhere.

**The homepage is the landing page, and it is laid out differently from every other page.**
Fourteen pages are documents: one column of running text with the `.rail` of section numbers
down the left. The homepage is **twelve full-bleed `.band` sections**, each carrying its own
`.wrap` inside. It dropped the rail because a narrow tick column fights a full-width band, and a
page alternating between the two reads as two half-finished designs. The numbers moved into
`.sechead__n`, which is the same information in a place that survives a grid.

```
      hero                 paper + green block    828px   min-height 92% of the fold
      proof strip          sunk grey              104px   four checkable claims
  01  Start                paper                  872px   the free read, offer table
  02  Causes               sunk grey             1003px   six cause cards   #causes
  03  Services             FULL BRAND GREEN      1237px   eight service cards   #services
  04  Process              paper                  822px   four stages
  05  Proof                sunk grey              903px   ← 20 placeholders, see above
  06  Fit                  paper                  961px   portrait slot, poor-fit list
  07  Cost                 sunk grey              468px
      CTA                  ink                    633px   #start
  08  Questions            paper                  621px   eight <details>
  09  Contact              brand green, flush     574px   NAP
```

**Two of the twelve carry no number, and both omissions are deliberate.** Heroes are not
numbered, which is why the count starts at `01` rather than `00`. The proof strip and the ink
CTA are not sections of an argument — they are a claim bar and a conversion block — so numbering
them would assert a sequence that isn't there. **If you insert a numbered section, renumber every
one below it in the same pass.**

**Section `02` has six cause cards, and the number six is asserted in two other places** — the
lead sentence of that section and the offer table in section `01`. (It was section 03 before the
landing-page pass; if you find a stale "section 03" reference anywhere, that is what it meant.)
It had five cards at one point while both of those sentences already said six; the sixth card,
wrong language form, restates what the FAQ answer *"Should my website be in English or Nepali?"*
already says lower down the same page, so it introduced no new claim. If you ever remove it, fix
both sentences in the same edit.

**The causes are numbered by CSS counters, not by hand.** `counter-increment` on the card and
`counter(cause, decimal-leading-zero)` in the label, so the numbering cannot desync from the card
order however you reorder or delete them. The services beside them are iconed rather than
numbered on purpose: eight services are a menu you pick from, six causes are a list checked in
order, and numbering both would say they are the same kind of list.

**`docHeight` is 9,604px at 1440×900.** That is 10.7 screens, down from 12 — a smaller win than
the compression suggests, because the page also *gained* the proof band. Twelve bands at ~80px
of padding top and bottom is already 1,900px before a single word, which is the floor a banded
layout has and a document layout does not.

**The landing components, used on the homepage and nowhere else.** `.band` and its five
variants, `.sechead` / `.sechead__n`, `.cards` / `.card`, `.stats`, `.flow`, `.split`, `.duo`,
`.ctaband`, `.mini`, `.boxed`, `.photo`, `.hero__act`, `.proof`, and the four added in the
landing-page pass: `.imgslot`, `.results`, `.creds` and `.bignum`. `.hdr__act` is the one
exception — it is the masthead CTA and it is on all fifteen pages.

Five carry rules rather than just styling:

- **`.proof`** — four things a reader can confirm without taking anyone's word for it. **It is
  its own band now, directly under the hero, not inside it.** It was moved out during the 360
  pass: the first screen carried 20 elements of near-equal weight and had no focal point, and
  this strip was four of them. Every line restates a claim argued in full further down the page,
  which is why none of it needs a `.fill`. **Do not put client counts, percentages or
  testimonials there.**
- **`.stats`** — four large green figures under section 01. Every one counts something
  visible on the page: six causes, four stages, eight service areas, NPR. A fabricated number
  set in 32px green is the single most damaging edit available on this site. The same rule
  governs `.figure`.
- **`.results`** — the three-column growth strip in band 05. Every value is a `.fill`. Two rules
  when you fill it: **never show a percentage without the absolute numbers behind it** (2 clicks
  to 8 is a 300% increase and reads as dishonest the moment anyone asks), and **say which months
  the range covers.** A result with no timeframe is not a result.
- **`.creds`** — the four-badge certification row in band 05. **Each badge must link to the
  issuer's verification page.** If a certificate has no public verification URL, delete that
  `<li>` rather than linking a JPEG of it. An unverifiable badge is worse than no badge on a
  site whose entire pitch is that you can go and check things yourself.
- **`.imgslot`** — the one reusable marked image placeholder, five on the page: one portrait in
  band 06 and four certification badges in band 05. Each prints its own target path and exact
  pixel size inside a crimson dashed frame, so you cannot mistake it for a styled image and you
  do not have to come back here to look up the dimensions.

**Six changes from the landing-page pass reach all fifteen pages, and only these six.**
Everything else is scoped under `.home`. This list is the contract — if you find a landing-page
style on a document page that is not on it, that is a leak and it is a bug:

| | Change | Where to check |
|---|---|---|
| 1 | **Masthead is `position: sticky`** — pure CSS, no JS | measures 90px tall on every page |
| 2 | **Masthead CTA button** — `.hdr__act`, one line after `</nav>` | adds one `/contact/` link per page |
| 3 | **Buttons** are squarer, heavier and 52px tall | was 49px |
| 4 | **Document type lifted modestly** — h1 to 54px, h2 to 32.8px | was 48.8 / 29.6 |
| 5 | **Radii tightened** — `--r` 3→2px, `--r-lg` 5→3px | hard edges, sitewide |
| 6 | **Card shadows** moved to a 1px rule plus `--shadow-1` | was `--shadow-2` |

Two coupled numbers live in that list and nothing enforces the coupling: **the masthead measures
90px, and `section { scroll-margin-top: 6rem }` (96px) is what keeps an anchored heading from
landing underneath it.** Three homepage anchors are linked from all fifteen pages' navigation or
from the hero — `#causes`, `#services`, `#start`. It was 5.25rem before it was measured, which put
every anchored heading 6px behind the bar. **If the masthead ever changes height, re-measure this.**

Below 40rem the masthead stops being sticky and drops to two rows — wordmark and CTA on the first,
nav on the second. At 375px the three items cannot share a row, and wrapping to three rows made the
bar 185px, which on an 812px phone is 23% of the viewport permanently, because it was sticky. That
block also sets `padding-block: .75rem` on the nav links to bring the tap targets from a measured
24px up to 50px, against the 44px minimum. Padding, not line-height — line-height does not grow the
hit box of an inline-level box.

**Money pages do not link to each other.** The topical map permits exactly three
exceptions, all audited, and **all three now exist**:

| From | To | Direction | Why |
|---|---|---|---|
| `/seo-audit/` | `/technical-seo/` | reciprocal | an audit whose fix list is mostly indexing and speed work *is* a technical engagement |
| `/content-seo/` | `/ai-search-visibility/` | one-way | citable content is the input to AI visibility, not the reverse |
| `/pricing/` | `/seo-audit/` | one-way | `/seo-audit/` owns audit-cost queries; the fee lives there and is referenced from here |

This is why `/seo-audit/` does not link to `/local-seo/` even though both are services and
it would feel natural. The pages have adjacent intent, and an internal link between
competing pages actively weakens the target. The one-way directions are one-way on purpose —
do not "balance" them.

The current state, verified by hand across all fifteen files: `seo-audit/`, `technical-seo/`,
`content-seo/` and `pricing/` each carry exactly one money-page link. `local-seo/`,
`ecommerce-seo/`, `link-building/`, `ai-search-visibility/` and `seo-training/` carry none.
The homepage carries eight. If a grep for service-page hrefs ever returns more than nine on
a single page, something has been added that should not have been.

**Never put a city token in a service path.** `/local-seo/`, never
`/local-seo-kathmandu/`. The domain already carries the geo signal in the strongest
possible position. Keeping paths clean is also what makes the future upgrade to
multi-city cheap: you would add `/kathmandu/` and `/lalitpur/` hubs *beneath* the
service pages, and no existing URL moves.

**No `/seo-services/` page, ever.** The homepage is the services hub in this model. A
separate services page competes with it for the same intent. The `id="services"` anchor on
the homepage is load-bearing — the "Services" nav item on all fifteen pages points at
`/#services`. Do not rename it.

**No page per neighbourhood.** Twenty near-identical pages differing only by a place
name are doorway pages. Google names the pattern as spam, and `local-seo/` says so
publicly — publishing them would contradict your own page.

**The nav is five items and does not grow.** Home, Services, Pricing, About, Contact.
Services is an anchor to the homepage hub, not a page. Everything else reaches its
destination through the footer or through body copy. A nav that grows with the site becomes
a site map, and a site map in the header tells a visitor nothing about what to do next.

**Every page carries `BEFORE PUBLISHING` notes as HTML comments.** They explain *why* a
thing was left out, not just that it was. Read the comment before you undo the decision.

---

## What was deliberately left out

- **No `/seo-services/` page** — see above.
- **No `aggregateRating` in any schema, anywhere.** Rating markup without real reviews on
  the page is a structured-data violation and one of the faster ways to lose rich results.
- **No `Review`, `Rating` or `AggregateRating` schema on `case-studies/` or `reviews/`
  either** — and this one is worth understanding rather than just obeying. Google's
  structured-data documentation excludes self-serving reviews, meaning a business's reviews
  of itself, from review rich results. Marking them up earns you no stars and carries real
  risk. Case studies are not reviews at all. The reasoning is written into both files so
  nobody can add stars without first reading the argument against it.
- **And none on the homepage proof band, which is now the most tempting place to add it.**
  Band 05 shows growth figures and certifications, so `Review` or `aggregateRating` markup
  will look like the natural next step the moment you fill in real numbers. It is not. Growth
  figures are not ratings, a certification is not a review, and the band is `.results` and
  `.creds` markup with no schema attached on purpose. The `@graph` in `index.html` carries
  `WebSite`, `WebPage`, `Person`, `ProfessionalService` with an eight-item `hasOfferCatalog`,
  and `FAQPage` with eight entries. Nothing else belongs in it.
- **No `Blog` or `ItemList` node on `blog/`** while it has no posts. Add it with the first
  post, not before.
- **No `Course` schema active on `seo-training/`** — it sits commented out until the dates
  and fees are real.
- **No competitor names anywhere.** The redaction bars in the hero blocks stand in for the
  pages that do rank. They are CSS, weigh nothing, and cannot be wrong.
- **No salary figures on `seo-training/`**, no market-wide price claims on `pricing/`, and
  no client count on `about/` unless you can defend it.

---

## Design notes

**The brand colour is deep green `#1f5c4d`.** It was already in the stylesheet as `--verify`,
the colour marking *"something the reader can go and check for themselves."* Promoting it to
the brand was not a collision, it was the right answer: verification is what this practice
sells. So green now means one thing everywhere — brand, tick and confirmation are the same
idea. `--verify` survives as an alias, which is why the other fourteen pages needed no edit.

Green fills appear only on a button or a band, never behind body copy, where a tint starts to
read as a highlight. **There are exactly two gradients in the stylesheet** — `.band--brand` at
162deg and the hero's green block at 155deg — and they are never allowed to touch, because two
gradients meeting at different angles reads as a rendering fault rather than a decision. That is
one of the reasons the proof strip sits between the hero and band 01 as flat sunk grey.

**Colour-bearing height is now 30% of the page, against 7% before the 360 pass.** That number is
the whole fix for "it looks generic": eight of eleven bands were grey or white, all the green was
in the hero, and grey-on-white with a coloured header is the default look of every template ever
shipped. Two bands are full brand green now — `03 Services`, the mid-page anchor, and `09 Contact`
— plus the ink CTA and the hero block. **Do not add a third green band without checking its
neighbours.** Green against the ink CTA puts two near-black grounds of different hue at one band
edge, which reads as a seam, not a decision.

**Crimson `--signal` is support only, and it is never decoration and never a button.** It
marks a problem, a gap, or a fact that has not been supplied: the `.fill` underline, the
`.serp__gap` box, the "who I am a poor fit for" list, and the five dashed `.imgslot` frames.
Keeping it to that one meaning is the only reason it still reads as a warning rather than as an
accent colour.

Be honest about the current state, though: **there are 31 crimson markers on the homepage and 20
of them are in band 05.** That is more than the colour can carry indefinitely, and it is a
temporary condition by design — the count drops back to single figures the moment you fill that
band in or delete it. It is not a licence to add more. If crimson ever appears on this site for a
reason other than "this is missing or this is a problem", it stops working everywhere at once.

One consequence worth knowing before you move a band's background: **`.fill` carries its own pink
ground**, so it reads as a marker on paper and on sunk grey. On brand green it does not — crimson
on pink on green is a violent pairing. That is the reason band 09 is the second green band and band
05 is not, and the reasoning is written into `index.html` above band 09 so nobody re-decides it by
eye.

**Two webfonts, self-hosted, latin subset, about 45KB together.** Inter and Source Serif 4.
Self-hosted rather than pulled from Google's CDN for exactly the reason the copy argues: a font
request to a third-party host is a DNS lookup plus a TLS handshake before a headline can paint,
and on a mobile connection in Kathmandu that lands in Core Web Vitals. Browsers stopped sharing
font caches across sites in 2020, so the old "your visitor already has it cached" argument is
dead. `font-display: swap` and a `<link rel=preload>` on the homepage. **The files are not here
yet** — until they are, the fallback stacks render immediately and every page is complete. See
`assets/fonts/README.txt`.

**How the two fonts divide is a deliberate signal: the landing page is sans, the documents are
serif.** The homepage sets its body copy in Inter at 17px/1.55; the fourteen document pages keep
Source Serif at 19px/1.62. That split is the highest-leverage single change in the 360 pass, and
the reasoning is worth keeping. 19px serif at 1.62 line-height is *literally* the Medium and
Substack body setting — it was the strongest single "this is an article" cue on the homepage, and
it is why the page still read as a blog after it had already been given a brand, a grid and a
component library. Editorial sites separate a cover from an article this way. The serif survives
on the homepage only in pull quotes and the one or two long passages that remain.

The type scale carries the rest of it. Measured on the homepage: h1 **92px**, h2 **48px**, body
17px — so **h2 is 2.8× body**, against 1.56× before. Editorial design lives on ratios of 3–5×;
a flat scale is most of what "generic" actually means. The document pages got a modest lift only,
h1 to 54px and h2 to 32.8px, because they are documents and a 92px headline on an audit
workpaper would be absurd.

One thing that looks like a bug and is not: **`h1` and `h2` are exempt from `--measure`.** A
measure limit is for reading paragraphs; at 48px it is just a wrap point. Every h2 on the page
was breaking to two or three lines inside a 544px column while 1088px of shell sat beside it, so
landing headings get their own wider limit of 44rem. Widening it took about 300px off the page
and cost nothing.

**Still no JavaScript. None.** No animation, no transitions, no carousels, no counters, no
scroll effects. Every interactive element on the site is a native HTML element, which is why
all of it works with JS disabled and none of it can break. The FAQ is `<details>`, so every
answer sits in the DOM whether or not it is open — which matters, because the `FAQPage` schema
claims those answers are on the page, and with a JS accordion that claim would depend on a
script the crawler may not run.

That is also why the homepage could be compressed without losing anything. **The FAQ went from
six entries to eight**, and the two added ones are the prose sections that used to run in the
open: *"What does an SEO expert actually do?"* (251 words, and it holds a real query) and the
coverage question from the cost section. They are still on the page, still crawlable, still in
the schema — just not occupying 2,000px of scroll. The eight `<summary>` texts and the eight
`acceptedAnswer` names match in exact DOM order, verified by measurement. **If you add or
reorder a `<details>`, fix the JSON-LD in the same edit** — a `FAQPage` that claims an answer
the page does not contain is the kind of mismatch that costs the rich result.

**There is one site width, `--shell`, and `.wrap` is it.** It is **62rem (992px) on the fourteen
document pages and 68rem (1088px) on the homepage**, and the homepage override is set on `<body>`
rather than per component — see the scope hook below — so the masthead, every band and the footer
widen together. They have to: a masthead narrower than the hero beneath it looks like a mistake at
any width. Inside that shell, `.prose` clamps running text back to `--measure` for readability.
`--measure` is `min(68ch, 42rem)` rather than a bare `68ch` because `ch` depends on which body
serif the device actually has — Charter is narrow, Windows' Sitka Text is wide, and the difference
was swinging the line length by 25% between machines.

**`<body class="home">` is the scope hook, and it is on `index.html` only.** This is the most
important structural fact in the stylesheet. One stylesheet drives fifteen pages, and the classes
the landing page needed to restyle are everywhere on the site: `.eyebrow` has 53 uses across all
fifteen pages, `.lead` 15, `btn` 49, `.checks` 31. Without a scope, giving the hero a display type
scale silently rewrites all fourteen document pages. So every landing-only override — the wider
shell, the harder radii, the display type, the four-across service grid — sits under `.home`, and
the document pages are reached only by the six deliberate shared changes listed in the rules above.

If you add a page that should look like the landing page, put `class="home"` on its `<body>`. If
you add one that should look like a document, do not. **Do not lift a `.home` rule out of its
scope to "clean up" the stylesheet** — that is the one edit that breaks fourteen pages at once,
and it will look fine on the page you were testing.

Two components need the same care for the opposite reason. **`.serp` is shared with
`local-seo/index.html`**, the only other page that uses it, so all of the hero's SERP restyling —
square corners, the hard 10px offset shadow, the `--brand-ink` border — is written under
`.home .hero` and verified by measurement not to leak. **`.cta` is on the other fourteen pages
only**; the homepage uses `.ctaband`, which is homepage-exclusive and free to rebuild.

**The narrow left column of section numbers is the `.rail`** — borrowed from the tick-mark
column of an audit workpaper, where it records what was checked. It carries information, so it
collapses to a left border under 56rem rather than shrinking. It is the layout on the fourteen
document pages. The homepage does not use it; see the landing-page note in the rules above.

**Icons are inline SVG**, 24×24, `aria-hidden`, stroked in `currentColor` with fill and stroke
width supplied by CSS. Eight of them on the homepage — one per service card, and nowhere else.
There were fourteen before the 360 pass; the six on the cause cards were replaced by oversized
CSS-counter numerals, which say something an icon cannot: that these are checked in order. No
extra HTTP request either way, nothing to cache-bust. Each remaining icon reinforces a heading
that already says the thing, which is why hiding them all from assistive technology loses nothing.

CTAs sit in solid ink blocks so promotional elements never blend into informational copy.

`.quote` sets client testimony apart with a left rule in ink rather than a tinted panel,
because a page of tinted panels becomes a wall of coloured boxes. `.quote--unverified`
switches that rule to grey. The page should look like it knows the difference between
verified and unverified testimony.

**No photographs yet, and no stock photographs ever.** There are **five image slots on the
homepage and every one is a crimson dashed `.imgslot` frame rather than an image**: your portrait
in band 06, and four certification badges in band 05. There are zero `<img>` tags on the site, so
nothing is broken and nothing 404s on account of them. Each frame prints its own target path and
exact pixel size, so you do not need to come back to this file to look up dimensions.

Buying a stock portrait for a page whose whole argument is *go and check this yourself* would be
the most self-defeating asset on the site. A stranger's face on an about-the-consultant block is
worse than a marked gap, because the gap is honest and the face is a claim. Replacement markup is
in the comment above the `.imgslot` rules in `assets/style.css`, and every asset still missing is
listed in `assets/fonts/README.txt`.

---

## Still outstanding on the wider project

**The XLSX workbook.** The nine-tab version of the topical map could not be built — the
Linux VM in this environment refuses to start (`VM_DISK_SPACE_INSUFFICIENT`), so openpyxl
and the mandatory recalculation step could not run. A complete build script is saved as
`build_workbook.py`; it runs unchanged once there is disk space. The two sortable tables
shipped as CSV in the meantime.

**Every keyword volume and difficulty figure in the map is an estimate.** The map is built
on intent separation and commercial logic, not measured data. One Google Search Console
export — 16 months, Queries and Pages, unfiltered — would let the whole thing be
re-prioritised against reality.

**One load-bearing assumption worth testing before Wave 4:** that nobody in Nepal credibly
owns AEO/GEO yet. `/ai-search-visibility/` plus its five planned blog posts is roughly a
tenth of the planned build, and it rests on that being true. Note that the page itself does
not assert it — it explains how a reader can check the current state for their own queries
instead, which is why the assumption can be wrong without the page being wrong.

**Forty-six blog posts are planned and none are written.** Every title and URL is recorded
in the HTML comments inside `blog/index.html`, grouped by cluster, so the plan survives even
if the CSVs are lost.
