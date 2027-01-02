# F3: Prepare an initial project inquiry

Reviewed: 2027-01-02 (meeting date/time limitation and roadmap; reply-detail friction reviewed 2027-01-01; company contact channels and written-draft recovery reviewed 2026-12-29; meeting handoff reviewed 2026-12-28). Runtime: `ui`. Product role: `customer_outcome`.

The current outcome is preparing an addressed inquiry with useful project
details. The website cannot establish that an email was sent, delivered or read.

## Entry points and current behavior

Home `/#kontakt` and `/kontakt/` render the same Contact section.
The dedicated route adds a hero and breadcrumb. The quote/site-visit prompt and
visible company contacts sit beside the form: linus.svardd@outlook.com and
070-214 67 83, linked with `mailto:` and `tel:+46702146783`. Every ready page's
footer, including in-app not-found, also shows both contacts. Telephone contact
is a separate choice; it does not transmit a prepared inquiry or confirm a call.
About, index and service pages use a contact link band.
On the five service pages the band's inquiry action targets
`/kontakt/?tjanst=<service id>`, where the id is the typed service record id;
about and index keep the generic `/kontakt/` destination. The parameter is the
only inquiry context mechanism: no additional route, router dependency,
persistence or personal-data field is involved.

[F3-US1](user-stories/F3/F3-US1.md) collects:
Namn; Kundtyp (Privatperson, Företag, BRF eller fastighetsägare);
Tjänst (the five services or Annat); and Meddelande, whose placeholder asks for
project, place and desired timing. No phone/email reply field is collected.
Required controls use native browser validation. Before either inquiry action,
the shared form explains in Swedish that it has no separate email/phone fields
and asks visitors to include how to reach them in Meddelande or their external
email. It distinguishes Boka möte's required E-post and optional Telefon.

The form uses `method="post"`, `encType="text/plain"` and a `mailto:` action
with an encoded subject. It has no custom submit handler, persistent draft,
confirmation screen or backend receipt. A typed note beside the submit action
explains that the visitor reviews and sends the inquiry in their own email
software, that the website cannot confirm delivery, and links the configured
address directly from the form for a failed handoff. The note is associated
with the form through `aria-describedby`. [F3-US2](user-stories/F3/F3-US2.md)
covers using the visible address directly.

Alternatively, Förbered utkast att kopiera checks the form's current native
validity without submitting or opening email. Valid input produces a labeled,
read-only selectable textarea containing Till, Ämne, Namn, Kundtyp, Tjänst and
Meddelande. Values come from the current named controls and typed recipient and
subject, preserving Swedish characters and message newlines. The visitor can
select and copy it manually to webmail without clipboard permission, then review
and send it themselves. Every input or select edit discards the prepared draft;
restoring old values does not restore it without fresh valid preparation.

## Outcome and support

### Meeting request variant (fk339)

Shared desktop and mobile Boka möte actions open the native
[MeetingDialog](../../src/components/MeetingDialog.tsx) without adding a route.
It collects required Namn, E-post, Önskat datum, Önskad tid and Vad har du tänkt?,
plus Telefon (valfritt). Inline Swedish errors identify invalid fields and focus
the first one. The dialog initially focuses Namn, uses native modal keyboard
containment and Escape cancellation, and restores focus to the desktop action
or mobile menu toggle on close. Form values remain in page memory on close.

Förbered mötesförfrågan att kopiera validates the same six fields and exposes
the complete addressed read-only draft for manual copying into webmail without
opening email software or requesting clipboard access (fk359).
Öppna e-postutkast prepares all six values for `linus.svardd@outlook.com` and
attempts to open the visitor's email software. The visitor must review and send
the email themselves. Further form submissions are suppressed until an edit;
both preparation actions stay disabled until an edit. The prepared section
offers explicit email opening, or retry after an opening attempt, alongside
the complete read-only addressed text. Repeated preparation never launches email.
Opening errors preserve input. Every edit, including optional phone, discards
prepared feedback and recovery text. Existing external drafts cannot be retracted.

The desired date/time are preferences for company confirmation. Validation checks
required values and native control validity, but the date/time inputs have no
earliest-value constraints and preparation makes no comparison with the current
time. A preferred time is not rejected for being past, on either preparation
path. This is source analysis, not an executed browser reproduction. If a
preference has elapsed, edit the date/time and explicitly prepare a fresh draft
before sending externally; an already opened external draft must also be
corrected by the visitor. The company still needs to confirm the requested time.
The requested thank-you wording is explicitly conditional on the visitor sending the email;
it is never a sent/received receipt. Missing mail handlers and subsequent
delivery failures cannot be detected. Genuine automatic sending and receipt
remain unavailable without a separate delivery-service decision, as recorded
in ADR 0006. No service or persistent personal-data storage is introduced.

[MeetingDialog.test.tsx](../../src/components/MeetingDialog.test.tsx) covers
validation, independently expected draft content, optional phone, opening
failure, retry, copy-only preparation, repeated submission, every field edit
including edit-and-restore, close/reopen retention and both menu entry
points with focus restoration/native cancel events. Its dialog API fixture
models open/close only: it does not prove browser top-layer focus containment,
responsive layout, chronological rejection, mail-client execution or delivery.
Native quality owns execution; these are source-reviewed mappings.

### Existing project contact outcome

Observable checks are locating the four controls and inspecting the configured
recipient/subject handoff, and explaining the external send step and fallback
before submitting. An actual send must be confirmed outside the site.
The application authors no inquiry-conversion event, delivery tracking or
response-time metric. The shared GTM loader's published container behavior is
unverified; see [F4](navigation-and-recovery.md#shared-external-tag-integration).
F4 supplies navigation. A service-page inquiry action opens `/kontakt/` with
that service preselected in the existing Tjänst select when the typed service
record's title matches a configured option. The visitor can still choose
another option, and the actually selected option is the named `service` value
of the native mail handoff. Direct `/kontakt/` and home `/#kontakt` without
context keep the first option. Unknown or malformed context safely retains the
default and never becomes a new option or form content.

## Source, states and evidence

[Typed contact content](../../src/data/siteContent.ts) owns the recipient,
subject, labels, choices and company email/telephone items.
[Contact and Footer](../../src/pages/SiteHomePage.tsx) render the form and
contact links, resolve the query context against the typed service records and
select options, and build the service-page band destinations.
[ADR 0006](../adrs/0006-static-email-contact-handoff.md) is the accepted
runtime boundary: no server, third-party form endpoint, database, secrets,
authentication or spam-control workflow.

The declaration `renders accessible reply guidance and a static email handoff on %s`
checks the actual form attributes, named controls, submit button, handoff-note
visibility before both actions, meaningful accessible reply guidance on both
entry points, and the in-form fallback link. It does not execute sending, native
required-field validation or email software. The about/contact route
declaration checks the dedicated contact heading. The parameterized
`carries the stable $id service identity in the $path inquiry action`
declaration checks each of the five service-page band destinations.
`follows a service page inquiry action into contact, selects that service and
preserves a later manual change` follows the rendered link's URL into
`/kontakt/`, checks the recognized preselection in the named select and keeps
a manual change. The missing-context, unrecognized-context and
recognized-service-without-option declarations check default retention and
that context text never becomes a new option or form content. The `fk195`
repair then kept every contact form control at the 16px base size on home and
`/kontakt/` by removing `sm:text-sm` from `CONTACT_FIELD_BASE_CLASS`; the new
declaration `keeps every contact form control at the 16px base text size on
home and /kontakt/` maps into F3-US1 as technical evidence. It checks rendered
classNames only — `text-base` on the Namn, Kundtyp, Tjänst and Meddelande
controls and no responsive text-size class that would shrink them below the
iOS Safari 16px focus-zoom floor — and does not execute the iOS zoom behavior
itself.

The declarations `prepares a complete selectable project inquiry without email on %s`,
`blocks manual project preparation until every required control is valid` and
`discards the prepared project inquiry on every %s edit until fresh preparation`
cover both shared entry points, addressed selectable Unicode/multiline content,
actual selected options, required-field invalidity and all four control edits,
including edit-and-restore. These are in-memory DOM proofs, not external email
or operating-system clipboard acceptance.

The existing declaration `offers the company phone contact with native keyboard access on %s`
checks literal telephone destinations and labels, focusability and retained
email in home, contact and both calculator footers, plus home/contact sections.
F3-US1 and F4-US1 retain the mappings. It does not execute a phone handler or
establish that a call connected.

The contact body stays available when
the services list is empty. A mail handler can fail without
a website error state. Recovery is explicitly preparing the complete selectable
draft and manually copying it into a working email tool. There is no persistent
draft recovery or alternate written-draft submission channel. The visible
telephone link offers separate contact without sending that draft; neither
link establishes successful contact. Project details leave through the visitor's external mail
handoff; this catalog makes no privacy-law or compliance assurance claim.

## What Works Less Well

The native submit path depends on a configured compatible email handler; the
selectable draft offers manual webmail recovery, but the visitor still needs
external email software and must send the message themselves. The website
cannot confirm delivery or receipt by design. The home/contact form collects no
separate reply address; its guidance asks visitors to include reply details,
but contactability still depends on the external email and what they include.
The meeting dialog separately requires E-post and offers
optional Telefon, but neither a prepared draft nor an opened email confirms a
meeting time. It does not reject past preferred dates/times, so an elapsed
preference can reach a draft and require correction before external sending or
company confirmation. Earliest acceptable times and required lead time are not
defined in the inspected source.

## Roadmap

- Fix: collect an explicit reply email in the home/contact form and carry it into
  both email handoffs, so a useful inquiry does not depend on visitors remembering
  reply details in Meddelande. Retain the visitor's review/send step; Boka möte
  already collects E-post and is not the missing-field boundary.
- Fix: define the company's valid meeting-request times and lead-time policy,
  then add chronological validation with helpful correction guidance on both
  preparation paths. Keep requested times subject to company confirmation.
- Expand: assess reliable submission, spam handling and
  confirmation only in a separately approved runtime/service decision, as
  required by ADR 0006. Stored inquiries or CRM integration are not implemented here.

