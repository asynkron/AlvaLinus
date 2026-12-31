# F5-US1: Prepare a staffing inquiry with company and assignment details

Feature: [F5 — Prepare a company staffing inquiry](../../staffing-inquiry.md)  
Status: current  
Reviewed: 2027-01-01 (optional VAT guidance and evidence; validation recovery reviewed 2026-12-30)

As a company representative, I want to enter company details, needed help, offered hourly rate, duration and a description in the staffing inquiry form so the company receives a useful basis to reply.

## Preconditions

- The /inhyrning/ route document has loaded.
- The typed Inhyrning route is declared in the registry.

## Flow

1. Open /inhyrning/ from the header Inhyrning link (desktop, mobile or footer) or a not-found shortcut.
2. Read Söker ni en F-skattare? and the En tydlig start aside.
3. Enter Företagets namn, Kontaktperson and E-post; Telefon and Organisationsnummer are optional.
4. Enter what help is needed and the offered hourly rate; optionally select Momsstatus för timpriset (inklusive moms or exklusive moms), then enter how long the assignment runs.
5. Describe the assignment in Beskriv ärendet.
6. Submit; if validation blocks the handoff, follow an error-summary link to its control, edit the named fields and submit again.

## Variants

- Submitting with missing required fields shows a role="alert" summary with links in field order and one Swedish message per missing field, marks each field with aria-invalid and aria-describedby, and moves focus to the first invalid field. Activating a summary link, including with Enter, focuses the named control.
- An email without a valid shape gets "Ange en giltig e-postadress, till exempel namn@foretag.se.". Editing a field removes its message and summary link while other error targets remain available; a fresh submit validates the current values.
- A negative, non-numeric or missing rate gets its own Swedish message; the rate input carries min="0" and the VAT note as its description.
- Phone and organization number stay optional and never enter the error set.
- The additional momsstatus select follows the rate field, defaults to Ej angivet and is optional. The rate hint invites stating the basis in the list or description and visibly explains before submission that the recipient needs to clarify whether VAT is included when Ej angivet is retained. The hint is the accessible description of both the rate input and VAT selector; leaving the basis unspecified does not block submission or imply a basis.

## Expected outcome

The visitor can complete every required staffing detail or learn in Swedish exactly which field blocks the handoff; no draft is opened while input is invalid.

## Failure and recovery

The page cannot verify company details beyond shape checks. Read the per-field messages or use the summary links by keyboard or pointer to focus the named inputs, edit them and submit again. Removing one error leaves the other summary targets available; invalid input prepares no draft or confirmation. The guidance aside lists what to include.

## Source and evidence

- [src/data/siteContent.ts](../../../../src/data/siteContent.ts)
- [src/pages/InquiryPage.tsx](../../../../src/pages/InquiryPage.tsx)
- [src/pages/SiteHomePage.tsx](../../../../src/pages/SiteHomePage.tsx)
- [src/styles.field-border-contrast.test.ts](../../../../src/styles.field-border-contrast.test.ts)

- vitest, [src/pages/InquiryPage.test.tsx](../../../../src/pages/InquiryPage.test.tsx), declaration `collects the nine fields in mockup order with required and optional marks` (direct): Checks that company precedes description, required/optional attributes, company/person autocomplete hints, email/phone types, the rate minimum, the VAT note association, the guidance aside and the handoff note. Does not establish every field's order or visual layout.
- vitest, [src/pages/InquiryPage.test.tsx](../../../../src/pages/InquiryPage.test.tsx), declaration `renders the declared optional momsstatus select after the rate field with registry copy` (direct): Checks that the additional select follows the rate field, is not required, defaults to the empty value and offers the registry-declared empty option and VAT bases. Independently checks the visible pre-submit Ej angivet clarification and its accessible association with both the rate input and VAT selector. Does not establish visual layout or verify the visitor's stated basis.
- vitest, [src/pages/InquiryPage.test.tsx](../../../../src/pages/InquiryPage.test.tsx), declaration `explains every missing required field in Swedish and focuses the first invalid field` (direct): Checks the seven summary links in field order, per-field Swedish messages, aria-invalid/aria-describedby wiring, optional phone/organization controls staying unmarked, focus on the first invalid control and every clicked link's target, and no draft or confirmation for invalid input.
- vitest, [src/pages/InquiryPage.test.tsx](../../../../src/pages/InquiryPage.test.tsx), declaration `supports keyboard summary navigation and removes cleared errors without losing other targets` (direct): Checks Shift+Tab to the description error link, Enter focusing its control, removal of edited description/email links and description aria-invalid, remaining email/company focus targets and five remaining links after those edits, with no draft or confirmation. In-memory DOM interaction does not establish a full browser or assistive-technology flow.
- vitest, [src/pages/InquiryPage.test.tsx](../../../../src/pages/InquiryPage.test.tsx), declarations `explains an invalid email address and clears the error when the address is corrected` and `rejects a negative offered hourly rate with a Swedish message` (direct): Check the specific Swedish messages and that no draft opens for invalid input.
- vitest, [src/pages/InquiryPage.test.tsx](../../../../src/pages/InquiryPage.test.tsx), declaration `rejects nonnumeric rate values at the validation boundary` (technical): Checks only that validateInquiry returns the declared nonnumeric-rate message for rate "abc". Does not render the input, inspect other errors or exercise the draft handoff.
- vitest, [src/styles.field-border-contrast.test.ts](../../../../src/styles.field-border-contrast.test.ts), declaration `keeps quote and inquiry form field boundaries at WCAG AA non-text contrast on white` (technical): PostCSS stylesheet check independently checks the inquiry input and textarea base boundary colors at at least 3:1 non-text contrast on white, alongside the quote-page equivalents, regardless of whitespace or selector-list order. It reads the page CSS only and does not render the form.

Backend entry-point references: none (frontend-only). Test mappings were reviewed as source declarations; this document is not an execution receipt.
