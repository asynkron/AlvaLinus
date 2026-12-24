# ADR 0006: Static Email Contact Handoff

## Status

Accepted

## Context

Issue gh19 added a contact form to the static `/kontakt/` route. The existing
architecture from ADR 0001 keeps AlvaLinus as a static Vite/React site with
typed content data and no backend runtime, while ADR 0004 keeps declared routes
deployable as static artifacts.

A contact form can easily pull the project toward a server, serverless function,
third-party form endpoint, database, spam-control workflow, or operational
secrets. None of those services were part of the accepted delivery scope for
gh19. The useful product step was to collect the visitor's first inquiry fields
on the contact page while preserving static hosting.

## Decision

Contact capture remains a static mail-client handoff for now. The `/kontakt/`
form is configured through typed site content, renders normal form controls, and
submits through a `mailto:` action using `method="post"` and
`encType="text/plain"`.

The form keeps fallback contact links visible alongside the static handoff. It
does not introduce a backend API, serverless function, third-party form service,
database, authentication, CAPTCHA, or deployment-time secret.

## Consequences

### Meeting requests (fk339)

The Boka möte dialog follows the same static handoff decision. It prepares an
encoded email draft containing name, email, optional phone, preferred date and
time, and the visitor's message to the existing company recipient
`linus.svardd@outlook.com`. The visitor must review and send it themselves.
Selectable addressed text provides recovery when there is no configured email
handler or a long mailto URL is rejected. Values stay in React memory while the
page remains open; the site does not store or transmit them to a service.

Opening a draft is never treated as sending or receipt. Synchronous opening
errors retain input and offer retry/manual recovery; unavailable handlers and
later delivery failures cannot be detected by the site. The requested
“Tack! Vi kontaktar dig inom 24 timmar!” wording appears only as conditional
guidance after the visitor sends the email, with explicit disclosure that the
site cannot confirm sending or receipt. Preferred times require company
confirmation and are never reserved automatically.

Genuine automatic sending and a verified delivery/receipt confirmation remain
unimplemented. Requiring either needs a separate decision authorizing a
static-compatible delivery service and its operational responsibilities. This
change introduces no such service. The dialog relies on native HTML dialog
modality and focus containment in current browsers, and explicitly restores
focus to the desktop trigger or mobile menu toggle when it closes.

### Existing handoff consequences

- The contact route can continue to ship as static files with the rest of the
  site.
- Form labels, field names, select options, recipient, and subject stay in typed
  site content instead of being scattered through component literals.
- The handoff depends on the visitor's configured mail client and is not a
  reliable submission pipeline.
- A future issue that needs guaranteed delivery, spam handling, analytics,
  CRM integration, stored inquiries, or custom confirmation states should make a
  new runtime/service decision explicitly instead of expanding this static
  handoff by accident.

## Traceability

- Issue: gh19
- Delivery PR: #22
- Delivery commit: `d9dd5dd17d90f0143162b7b5a0bbe146b3fe9d7d`
- Learn branch: `agent-go/task-gh19-learn`
