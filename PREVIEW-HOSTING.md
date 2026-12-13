# Client preview on GitHub Pages

Preview URL: https://cartoonq474-cloud.github.io/seo-expert-kathmandu/

Pushes to `main` run `.github/workflows/pages.yml`. The build uses tracked HTML
and website assets only; documentation, local servers, and tooling are not deployed.
Font license files are retained. No paid hosting or custom domain is configured.

Run `node scripts/build-pages.mjs` to build and validate `_site/` locally.
The preview builder prefixes internal URLs with `/seo-expert-kathmandu/` and
adds `noindex, nofollow` to every HTML page. Source pages keep their existing
production URLs and continue to work at localhost. `_site/` is generated and ignored.

The repository and preview are public, not password-protected. Noindex is a
search-engine request, not an access restriction. Preview content may still
contain marked sample reviews or other unfinished content. This deployment is
for client review, not a claim that every page is production-ready.

The enquiry form retains its existing FormSubmit integration. Owner email
activation and actual inbox delivery still need to be confirmed; deployment
does not itself verify email delivery. See CONTACT-FORM.md.
