# Homepage enquiry form

The homepage #enquiry form now posts to FormSubmit, rather than using a mailto
handoff. No email application or client-side JavaScript is required.

## Owner activation (required)

1. Open the served homepage, fill the form with your own test details and press
   **Send request**. Complete any FormSubmit spam check.
2. Check **bishaloli610@gmail.com**, including Spam, for FormSubmit's activation
   email. Confirm it yourself. No password or mailbox credentials belong in this
   project.
3. Submit a second test after activation. Confirm receipt and that Reply addresses
   the visitor's email. Verify Name, Phone, email, Website, Service and Message.
4. Repeat the test from the production domain after deployment. Local browser
   tests cannot establish production delivery or inbox placement.

The service's hosted confirmation/spam-check screens handle the response. There
is deliberately no simulated success notification on the website. Until owner
activation and an inbox receipt are confirmed, delivery remains unverified.

## Fields and safeguards

- Name, Phone, email, Service and Message are required.
- Phone uses tel input with 7–40 characters, allowing international formatting.
  This is basic input validation, not phone ownership verification.
- Website is optional for pre-launch businesses; a supplied URL must include its
  scheme, e.g. https://example.com.
- Native browser validation prevents missing required fields and malformed email
  or URL values before submission. The provider controls server-side validation;
  HTML requirements are not a security boundary.
- The lowercase `email` field enables FormSubmit's Reply-To behavior.
- Default CAPTCHA stays enabled, plus an invisible `_honey` spam field.
- The disclosure identifies FormSubmit as the processor and links its privacy
  document. Do not request passwords or confidential customer data.
- No automatic retry or local storage of enquiry details is implemented.
- Direct email/phone links remain fallback contact options. Separate contact-page
  email links are unchanged; this integration is scoped to the homepage form.

Documentation: https://formsubmit.co/documentation and https://formsubmit.co/help
