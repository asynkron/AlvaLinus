# F3-US2: Use the contact address without the form

Feature: [F3 — Prepare an initial project inquiry](../../project-inquiry.md)  
Status: current  
Reviewed: 2026-12-29 (contact channels and written-email recovery)

As a project visitor, I want to find the visible company email address so I can make contact with a working email tool.

## Preconditions

- The page has loaded enough to render the contact section or footer.

## Flow

1. Read linus.svardd@outlook.com in the contact section, the in-form handoff explanation or footer.
2. Use its email link or copy the address into an email tool.
3. Describe the project and a way to reply.

## Variants

- Footer contact is available on every ready routed page and not-found.
- ContactLinkBand on about and index leads to /kontakt/ and on service pages to /kontakt/?tjanst=<service id>, rather than embedding another form; neither band submits anything itself.
- The in-form fallback email link includes the configured subject; the footer email link contains only the recipient.
- Home and /kontakt/ contact sections and the shared footer also offer 070-214 67 83 as `tel:+46702146783`, alongside the email address. This separate contact choice is documented and mapped to the existing phone declaration in [F3-US1](F3-US1.md); it does not send a prepared written draft.

## Expected outcome

The visitor has the company email address; no website receipt is implied.

## Failure and recovery

The mailto link still depends on the user's email handler.

Copy the address into a working client or webmail. To retain entered project
details, use the form's selectable addressed draft and copy it manually into
that email tool. Sending the written inquiry still happens outside the site.
Alternatively, use the visible telephone number for a separate discussion;
the telephone link does not transmit the draft or confirm that a call connected.

## Source and evidence

- [src/data/siteContent.ts](../../../../src/data/siteContent.ts)
- [src/pages/SiteHomePage.tsx](../../../../src/pages/SiteHomePage.tsx)

- vitest, [src/pages/SiteHomePage.test.tsx](../../../../src/pages/SiteHomePage.test.tsx), declaration `renders accessible reply guidance and a static email handoff on %s` (direct): Checks the in-form fallback mailto recipient and subject and the footer's recipient-only email link on home and /kontakt/; does not exercise email software or copying.
- vitest, [src/pages/SiteHomePage.test.tsx](../../../../src/pages/SiteHomePage.test.tsx), declaration `keeps the index and about inquiry actions generic while service pages carry service identity` (direct): Checks that index and about band links keep the generic /kontakt/ destination.

Backend entry-point references: none (frontend-only). Test mappings were reviewed as source declarations; this document is not an execution receipt.
