# Product and operation roadmap

Reviewed: **2026-12-30 UTC (fk383)**. Source baseline:
`837574f46d017cd7c8be764bb0ebb8b038c3e57b`, the prepared task HEAD.
This identifies source, not a deployment. The December 28 roadmap was read
in full; its selection history and older receipts remain in Git at
`bfd2b7e:docs/roadmap.md`. Its two selected guidance tasks are delivered and
retired below. Source delivery, effective closure, native acceptance,
publication and real operation remain separate facts.

Post-merge reconciliation: **2026-12-30 03:29 UTC**. The prepared candidate
now includes main through `df31192d49e1d710c083064b15c1e2a30ed2e26c`
(merged into this branch as `6c85cca`). Fresh owning reads below reconcile
fk382's delivery and preserve the two selected follow-up owners. Earlier
selection observations remain dated; they do not accept this newer candidate.

## Where we are

AlvaLinus is the static Swedish Svärd Entreprenad React/TypeScript/Vite site.
Its twelve routes are `/`, `/offertberakning/`, `/draneringsberakning/`,
`/tjanster/`, `/inhyrning/`, `/om-oss/`, `/stensattning/`, `/markarbete/`,
`/gravjobb/`, `/dranering/`, `/tradgardsplanering/` and `/kontakt/`.
[Typed content](../src/data/siteContent.ts), [types](../src/types/site.ts)
and [the renderer](../src/pages/SiteHomePage.tsx) own routes, Swedish text,
navigation and page assets. There is no backend, database, authentication or
serverless runtime ([ADR 0001](adrs/0001-static-react-frontend-foundation.md)).

Visitors choose services, assess the company, prepare project/staffing inquiries
and meeting requests, and calculate/share preliminary driveway and drainage
estimates. Contact remains `linus.svardd@outlook.com` and `070-214 67 83`
(`tel:+46702146783`). Email needs external review and sending. Telephone is a
separate contact choice; neither link establishes successful contact or sends
a prepared written draft.

The [calculators](features/quote-calculators.md) retain these contracts:

- Driveway pricing uses area, optional asphalt and a fixed cost; no load field
  or charge remains, and legacy `lass` is ignored.
- Native Inkl. moms / Exkl. moms radios default to inclusive. Exclusive amounts
  derive from the unrounded inclusive total / 1.25; result, email and print
  retain the label, and reset restores inclusive.
- Positive finite measurements through 100 m² or 100 löpmeter yield an estimate.
  Above 100, Kontakta oss för en individuell offert replaces the price; drafts
  carry scope/notes without estimated prices, and print is disabled. Invalid
  input has a separate alert and disables actions.
- Explicit sharing carries measurements, options, optional `anteckning` and
  exclusive `moms=exkl`; old links default to inclusive. Swedish guidance
  explains recipient visibility. Edits/reset/invalidation discard feedback;
  obsolete clipboard results cannot revive it, even after input restoration.
  Editing alone does not publish or copy a URL.
- Explicit preparation exposes separately selectable recipient, subject and
  body with accessible copy/send help. Edits discard the draft, including
  price-free VAT edits above 100. Preparation needs no clipboard permission.

[Project inquiries](features/project-inquiry.md) on home and `/kontakt/` and
[staffing inquiries](features/staffing-inquiry.md) offer complete selectable
addressed drafts. Service context and optional self-reported staffing momsstatus
are retained; edits discard text even after restoring old values. Project
guidance now explains including reply details; staffing guidance explains
clarifying an unspecified VAT basis.

**Boka möte** opens the native [MeetingDialog](../src/components/MeetingDialog.tsx)
from desktop/mobile navigation. It collects name, email, optional phone,
preferred date/time and project text. Validation identifies errors and focuses
the first invalid field. Visitors prepare complete selectable text without
opening email, or prepare and attempt the external handoff once. Recovery
offers explicit opening/retry; both preparation actions stay disabled until
an edit, which discards feedback. Closing retains values in page memory.
The desired time needs company confirmation; thank-you wording is conditional
on external sending, with no automatic booking or receipt.

A single **GTM-KB8XRDDL** bootstrap is installed in static HTML, including
subpages and 404, preserving dataLayer and queuing GTM start before its loader.
[ADR 0008](adrs/0008-single-gtm-installation.md) separates this code from unknown
container configuration for **AW-18598872567**, consent settings, publication
and Google's receipt. There is no parallel standalone Ads loader or proven
website telemetry.

## Recent deliveries and ownership reconciliation

Fresh owning `get_task` reads at **00:03:23 and 00:05:06 UTC on December 30**
confirm these affected owners closed/done with the following merge receipts.
Their source is included in the baseline. Provider PR state is not loaded by
these local snapshots; closure and merge receipts do not accept fk383 or prove
deployment. Older unrelated Done inventories remain historical in Git.

| Task | Merge / PR | Delivered scope and disposition |
| --- | --- | --- |
| [fk371](https://app.faktorial.ai/projects/alvalinus/tasks/fk371) | `bfd2b7e` / #204 | Previous roadmap and serialized-fork reconciliation; superseded by this current source/ownership refresh, not reopened. |
| [fk372](https://app.faktorial.ai/projects/alvalinus/tasks/fk372) | `6da2084` / #205 | Shared project reply-detail guidance. Retire the previous first priority; no replacement reply-field work is selected. |
| [fk373](https://app.faktorial.ai/projects/alvalinus/tasks/fk373) | `4f19f89` / #206 | Optional staffing VAT-basis explanation. Retire the previous second priority; preserve optional capture and stated/omitted output. |
| [fk374](https://app.faktorial.ai/projects/alvalinus/tasks/fk374) | `915e6bd` / #207 | Staffing summary links focus current invalid fields. The meeting follow-up extends a different form owner. |
| [fk380](https://app.faktorial.ai/projects/alvalinus/tasks/fk380) | `837574f` / #208 | Reconciles existing email/telephone contact and written-draft recovery in the catalog. Retire that documentation drift; no new channel or delivery service. |
| [fk312](https://app.faktorial.ai/projects/alvalinus/tasks/fk312) | `eb72074` / #191 | Selectable calculator recovery and freshness. Preserve it; the new item reduces copying effort rather than recreating recovery. |
| [fk324](https://app.faktorial.ai/projects/alvalinus/tasks/fk324) | `e173f6f` / #193 | Calculator fields expose instance-local copy/send help. Preserve those fields and descriptions. |
| [fk339](https://app.faktorial.ai/projects/alvalinus/tasks/fk339) | `956fd5a` / #197 | Meeting dialog, validation, draft recovery and navigation focus restoration. Preserve these while extending error navigation. |
| [fk359](https://app.faktorial.ai/projects/alvalinus/tasks/fk359) | `a8d3d1b` / #202 | Copy-only meeting preparation. Preserve validation, explicit handoff and every-edit invalidation. |

**Delivered since the original assessment:**
[fk382](https://app.faktorial.ai/projects/alvalinus/tasks/fk382) is closed/done
at the **03:29:39 UTC** owning read, with merge receipt `df31192` / PR #209,
now included in this candidate. Retire the desktop Tjänster Escape dismissal
and focus-return gap without replacement scope. The earlier 00:03 read showed
unresolved work; the current owning state and merged source supersede that
disposition. Provider PR state and deployed browser behavior remain unobserved.

## What works well

- Typed content centralizes Swedish copy, prices, routes, assets and templates.
  Shared calculator controls keep feedback consistent; native modal and form
  behavior supplies the meeting and inquiry foundations.
- Static checks cover route documents, page assets, responsive hero and font
  preloads, social images and single GTM installation. They establish artifact
  contracts, not production serving, browser timing or Google receipt.
- Existing in-memory coverage owns calculation, share restoration/lifecycle,
  validation, actual-page edits, print handoff and selectable drafts. Meeting
  fixtures cover preparation, retry, edits and navigation focus restoration;
  modeled open/close does not prove browser top-layer focus containment.
- F1–F6 and story identities remain stable. The latest catalog distinguishes
  telephone contact from written-draft transmission, customer outcomes from
  supporting surfaces, and source mappings from execution receipts.
- [The runner](../scripts/make.js) defines Node 24+, locked dependencies, strict
  TypeScript, build, static-asset checks and one Vitest session.
  [Release composition](release-runbook.md) requires clean source, rebuilt
  artifact checksums, retained test evidence and full repository quality
  completion bound to the same revision and exact test-report bytes. This
  boundary remains separate from native acceptance and publication.

## What works less well and what to improve

- Calculator webmail recovery requires copying three separate fields. One
  complete addressed selection would reduce effort while preserving separate
  fields and permission-free manual recovery.
- Meeting validation focuses the first invalid field but its summary is text
  only, without direct access to a later error. Staffing already supplies
  summary navigation; extend that pattern at the meeting owner.
- Project contactability still depends on external email and included reply
  details; guidance adds no separate reply field. Staffing VAT basis remains
  optional and self-reported, not verified tax status. Guidance does not
  establish sending, receipt or compliance.
- Drainage is length-only; soil, depth and access need company assessment.
  All estimates remain preliminary and non-binding.
- Approved photography is separate work in [image requests](image-requests.md);
  placeholders do not establish approved garden, About, Contact or staffing
  photography. Hosting, access, retention, rollback and unknown-path serving
  remain unobserved, as do inquiry delivery, demand and satisfaction.

## Short-term priorities and issue ownership

Exactly two next-step issues were created through the owning API on
**December 30 at 00:07:40 and 00:08:07 UTC**, then independently read back at
**00:08:08 UTC**, both open with matching titles, scope and labels
`priority: medium`, `size:medium`:

Fresh owning reads at **03:29:39 UTC** confirm both fk384 and fk385 remain
open/waiting. Their implementation commits are not included in this candidate;
retain these owners and do not describe either extension as delivered.

1. **Prepare calculator email recovery as one selectable addressed draft —
   [fk384](https://app.faktorial.ai/projects/alvalinus/tasks/fk384).**
   Add complete Till/Ämne/body text usable in one manual selection, retaining
   separately labeled fields and accessible help. Reuse composed mailto data
   and typed Swedish content. Preserve VAT/notes, price-free >100 drafts,
   edit/reset/invalidation, independent sharing and print exclusions. No
   clipboard permission, automatic copying or email launch is needed. This
   implements the [F6 direction](features/quote-calculators.md#roadmap), extending
   closed fk312/fk324 rather than replacing their recovery contracts.
2. **Navigate meeting validation errors from the dialog summary —
   [fk385](https://app.faktorial.ai/projects/alvalinus/tasks/fk385).**
   Add keyboard-operable current-error links in existing field order, focusing
   each control without submission, email opening or dialog closure. Remove
   obsolete entries on edits; retain visible focus, first-invalid focus,
   inline descriptions and both preparation actions. Source:
   [MeetingDialog](../src/components/MeetingDialog.tsx) renders a text-only alert;
   [InquiryPage](../src/pages/InquiryPage.tsx) demonstrates the existing pattern.
   This extends F3 meeting recovery at a separate owner from closed fk374's
   staffing work and preserves fk339/fk359.

Both briefs require focused rendered interactions at the existing in-memory
owner, reusing adequate coverage rather than duplicate matrices or prose-shape
tests, followed by ordinary native quality. Implementation belongs to those
issues; fk383 delivers planning only. No new runtime, service, dependency,
persistence, tracking, compliance assurance or task-specific proof script is
part of this refresh.

The complete pre-creation open inventory at **00:07 UTC on December 30** had
**20 records, one page**: fk383, fk382, Main analysis collect-failure notices,
[fk266](https://app.faktorial.ai/projects/alvalinus/tasks/fk266)'s summary-engine
configuration wait, and [fk367](https://app.faktorial.ai/projects/alvalinus/tasks/fk367)'s
system-volume capacity wait with question notice fk368. No other owner covered
the selected extensions. Bounded closed searches for `meeting` (10 records,
complete), `copy` (first 100 of 160) and `calculator` (first 100 of 133) informed
affected-owner reads; incomplete searches do not prove historical absence.
Reconcile newer unresolved overlap before implementation. Preserve incident
owners and operator holds; disk causality for analysis failures remains unknown.
This roadmap authorizes no cleanup, restart or incident reset.

## Long-term goals

1. **Trustworthy autonomous development.** Refresh source and owning task state,
   select distinct work, implement at its owner, and obtain native quality and
   review. Keep unresolved work and incident holds with their actual owners;
   maintain useful planning rather than accumulate stale Done lists.
2. **Repeatable product operation.** Join accepted revision, retained artifact
   and actual publication identity, then demonstrate recovery when hosting and
   access facts exist. Record served routes/assets, unknown-path behavior and
   GTM version/receipt separately, without speculative infrastructure.
3. **Resilient customer journeys.** Extend manual recovery and keyboard error
   navigation while preserving Swedish copy, preliminary pricing and feedback
   freshness. Define inquiry outcomes, privacy and service requirements before
   automatic submission, persistent inquiries, CRM or new measurement;
   [ADR 0006](adrs/0006-static-email-contact-handoff.md) retains the static boundary.
4. **Evidence-led cross-product learning.** Compare booking and Asynkron.JsEngine
   only when source and operation are available. The autonomous factory
   surrounds this static product; factory activity is not website demand.

## Evidence boundaries and update triggers

- Source review: full previous roadmap, recent commits through `837574f`,
  reply/VAT guidance, staffing summary navigation, latest F3/F4 catalog changes,
  F6 documentation and current calculator/meeting recovery source. The Build
  TypeScript LSP overview for MeetingDialog timed out with effects=none;
  no semantic success or execution is inferred. Explicit file contents support
  the briefs; no shared source symbols were changed.
- Exact `../booking` and `../Asynkron.JsEngine` path checks were false in
  Investigation and again in Build on December 30. Cross-product source and
  operational findings remain unknown; no similarly named checkout was substituted.
- Investigation's retained factory API snapshot at
  **2026-12-29 23:55:04.297712822 UTC** covers **389,902 durable calls across 28
  endpoints over seven days**. Three endpoints were returned, 25 omitted:
  task detail 240,413, canvas context-check 144,241, worker settings 1,351.
  These are development-platform calls, not site traffic or customer demand.
- Its separate truncated reliability population has **275 selected, 176 matched,
  99 conflicting-route unmatched**, zero matched errors and unknown sampling,
  observed **23:48:02.020375850–23:55:04.166592766 UTC on December 29**. Route
  identity is non-comparable. Do not combine denominators, infer full-window
  reliability or diagnose a bottleneck from those counts.
- Investigation's retained DB snapshot at **2026-12-29 23:55:04.203402137 UTC**
  reports serving-process collector **301,874 calls, zero errors and 52,645,209
  received protocol bytes** since reset **19:54:49.326750394 UTC** (process start
  **19:54:49.285796367 UTC**). Project-exclusive attribution, cluster totals,
  billing and external receipts are unavailable. Do not compare reset epochs
  or combine API/DB populations. The website has no database. Build reused these
  dated Investigation observations rather than presenting them as remeasured.
- The refreshed fk383 native log summary records Investigation completion and
  Build start. It supplies no deployment, website traffic, inquiry receipt or
  GTM/Ads operation evidence. Installed tags and authored certification/guarantee
  text are not privacy or compliance verification.
- No tests, typechecks, builds or quality commands ran in this agent session.
  No runtime/tests changed and no task-specific Runtime Notes section is present.
  Ordinary native quality/review assess the committed candidate; no passing
  acceptance is claimed here.
- Refresh when source, ownership, acceptance, publication or sibling availability
  changes. Re-read affected Done owners before consuming scope, and leave
  extension/supersession reasons visible. Older receipts stay historical in Git.
