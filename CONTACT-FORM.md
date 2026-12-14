# Website enquiry forms

Both the homepage enquiry form (`index.html`, `#enquiry`) and the contact page enquiry
form (`contact/index.html`, `#enquiry-form`) submit to **Web3Forms**
(`https://api.web3forms.com/submit`) using the public access key for
**bishaloli610@gmail.com** (`c088bfc5-1a68-46c6-af5c-8811f522b406`).

## Delivery & behavior

- **AJAX submission (`assets/enquiry-form.js`)**: Intercepts form submission on
  `form[data-web3forms]`, sends a `POST` request with `Accept: application/json` and
  a 15-second timeout, disables the submit button while sending, and displays an
  inline status banner (`[data-form-status]`) only after Web3Forms responds with HTTP
  200 and `"success": true`.
- **Non-JS fallback**: Both forms retain `action="https://api.web3forms.com/submit"`
  and `method="POST"`, so submissions still reach Web3Forms if JavaScript is
  disabled.
- **No false success**: Failed or timed-out submissions preserve the visitor's form
  inputs and surface a clear error message with direct fallback links to
  `bishaloli610@gmail.com` and `+977 9866735560`.

## Fields and safeguards

- **Required fields**: `Name`, `Phone`, `email`, `Service`, and `Message`.
- **Phone**: `tel` input with `minlength="7"` and `maxlength="40"` for international
  formatting (basic input validation, not phone ownership verification).
- **Email**: Lowercase `email` field so Web3Forms sets `Reply-To` to the visitor's
  address.
- **Website (optional)**: `url` input. `assets/enquiry-form.js` normalizes domain-only
  inputs (such as `example.com`) to `https://example.com` on blur, Enter, and before
  validation so valid domains without a scheme do not fail native `type="url"` checks.
- **Subject enrichment**: Submissions include a base `subject` (`New website enquiry — Bishal Oli`
  or `New contact page enquiry — Bishal Oli`) and `from_name` (`SEO Expert Kathmandu Website`);
  when a `Service` is selected, `assets/enquiry-form.js` appends `(<Service>)` to the
  submitted `subject` in `FormData`.
- **Spam protection**: Hidden `botcheck` checkbox honeypot (`enquiry-botcheck` on the
  homepage, `ct-botcheck` on the contact page).
- **Disclosure**: Both forms identify Web3Forms as the delivery processor, link its
  privacy notice (`https://web3forms.com/privacy`), state that no booking is confirmed,
  and keep direct email/phone fallback links. Do not request passwords or confidential
  customer data.

## Verification checklist

1. Confirm `node --check assets/enquiry-form.js` exits cleanly.
2. Run `node scripts/build-pages.mjs` so `_site/` builds and validates all internal
   references (ensure `assets/enquiry-form.js` is tracked by git).
3. Submit a test enquiry from the served homepage and `/contact/` page, verify the
   inline confirmation message appears only after Web3Forms returns `success: true`,
   and confirm inbox delivery (and `Reply-To`) at **bishaloli610@gmail.com**.
4. Repeat a test submission from the live GitHub Pages preview or production domain
   after pushing to `main`.

Documentation: https://docs.web3forms.com/
