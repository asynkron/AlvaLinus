# Product and operation roadmap

Reviewed: 2026-12-28 UTC (fk371). Source baseline:
`2e68a6d71990e9a1732e5a0d000b7edda7ea8ddd`, the prepared task HEAD and
fk369's merge. This identifies source, not an observed deployment.

This refresh supersedes the December 27 roadmap, read in full from this
checkout. Its two priorities are delivered and retired below. Earlier
assessments remain in Git at `6faff2d:docs/roadmap.md` and its historical
pointers. Source delivery, effective closure, accepted quality and live
operation remain separate evidence.

Post-merge reconciliation: **2026-12-28 23:35 UTC**. The candidate now includes
main through `6da20841168bcc052b7e35a4f88b788d4e6fd424`. Owning reads at 23:18 UTC
confirm fk373 closed/done with merge `4f19f89` / #206, and fk374 closed/done
with merge `915e6bd` / #207. Source includes the staffing VAT guidance and
fk374's staffing validation-focus changes. A fresh owning read at 23:35 UTC
confirms fk372 closed/done with merge `6da2084` / #205, also included here.
Both selected guidance improvements are now delivered; do not duplicate them.
The dated original
selection and two issue links below remain the planning record. The original
candidate `eb90d47` passed native quality (452 tests); that receipt does not
accept these subsequent merges or establish deployment.

## Where we are

AlvaLinus is the static Swedish Svärd Entreprenad React/TypeScript/Vite site.
Its twelve routes are `/`, `/offertberakning/`, `/draneringsberakning/`,
`/tjanster/`, `/inhyrning/`, `/om-oss/`, `/stensattning/`, `/markarbete/`,
`/gravjobb/`, `/dranering/`, `/tradgardsplanering/` and `/kontakt/`.
[Typed content](../src/data/siteContent.ts), [types](../src/types/site.ts)
and [the renderer](../src/pages/SiteHomePage.tsx) own routes, Swedish text,
navigation and page assets. There is no backend, database, authentication or
serverless runtime ([ADR 0001](adrs/0001-static-react-frontend-foundation.md)).

Visitors can choose services, assess the company, prepare project/staffing
inquiries and meeting requests, and calculate/share preliminary driveway and
drainage estimates. Contact details remain `linus.svardd@outlook.com` and
`070-214 67 83` (`tel:+46702146783`). Email handoffs require the visitor to
review and send externally; the website cannot establish sending or receipt.

The current [calculators](features/quote-calculators.md) retain these behaviors:

- Driveway pricing uses area, optional asphalt and a fixed cost. Loads are
  absent from fields, prices, mail and generated URLs; legacy `lass` is ignored.
- Native **Inkl. moms / Exkl. moms** radios default to inclusive. Exclusive
  amounts derive from the unrounded inclusive total / 1.25. Result, email and
  print carry the selected label; reset returns to inclusive.
- Positive finite measurements through 100 m² or 100 löpmeter yield an estimate.
  Above 100, **Kontakta oss för en individuell offert** replaces the price;
  email carries scope and notes, print is disabled, and sharing restores that
  state. Invalid input has its own alert state.
- Explicit sharing carries measurements, asphalt where applicable, optional
  `anteckning` and `moms=exkl` for exclusive VAT. Older links default to inclusive.
  Swedish guidance explains the information visible to recipients. Edits,
  changed-value reset and invalidation discard sharing feedback; obsolete
  clipboard results cannot revive it, including after returning to old inputs.
  Editing alone does not publish a URL or copy anything.
- Both calculators explicitly prepare selectable recipient, subject and body
  for webmail. VAT/notes and price-free individual quotes remain correct;
  edits/reset/invalidation discard the draft. Each field now exposes the
  manual-copy/send guidance as its accessible description.

[Project inquiries](features/project-inquiry.md) on home and `/kontakt/` and
[staffing inquiries](features/staffing-inquiry.md) offer complete selectable
addressed drafts. Project service context and staffing momsstatus are retained;
edits discard prepared feedback even when old values are restored. Recovery
does not require clipboard permission or a working email handler.

**Boka möte** now opens the shared native
[MeetingDialog](../src/components/MeetingDialog.tsx) from desktop and mobile
navigation. It collects name, email, optional phone, preferred date/time and
project text. Validation identifies and focuses invalid fields. Visitors can
prepare complete selectable text without opening email, or prepare and attempt
the external handoff once. The prepared section offers explicit opening/retry.
Both preparation actions stay disabled until an edit, which discards feedback;
closing retains values in page memory. The requested time needs company
confirmation. The thank-you message is conditional on the visitor sending the
email, with no automatic booking, sending or receipt assurance.

A single **GTM-KB8XRDDL** bootstrap is installed in the static HTML, including
generated subpages and 404. It preserves the dataLayer, queues the GTM start
event before the asynchronous loader, and adds no parallel standalone Ads
loader. [ADR 0008](adrs/0008-single-gtm-installation.md) separates this delivered
code from unobserved container configuration for **AW-18598872567**, consent
settings, publication and Google's receipt. Working website telemetry is unknown.

## Recent deliveries and ownership reconciliation

Owning `get_task` reads at **21:48:51–52 UTC on December 28** confirm these tasks
closed/done with the following merge receipts. Their changes are present in the
prepared source. These receipts do not accept fk371 or prove deployment. The
provider PR state was not loaded by these local owning snapshots.

| Task | Merge / PR | Delivered outcome and disposition |
| --- | --- | --- |
| [fk323](https://app.faktorial.ai/projects/alvalinus/tasks/fk323) | `911171a` / #194 | Test evidence observes the checkout's full revision before/after Vitest; release composition rejects missing, malformed or different revisions. Retire November's source-binding gap; fk358 now supplies the subsequent full-quality completion boundary. |
| [fk324](https://app.faktorial.ai/projects/alvalinus/tasks/fk324) | `e173f6f` / #193 | Prepared calculator fields expose copy/send guidance as accessible descriptions. Retire November's description gap; preserve draft freshness and selectable fields. |
| [fk338](https://app.faktorial.ai/projects/alvalinus/tasks/fk338) | `ae6e2db` / #196 | Single GTM code installation. Retire the missing-bootstrap scope; retain the explicit external configuration/publication/receipt limits in ADR 0008. Do not duplicate the installation. |
| [fk339](https://app.faktorial.ai/projects/alvalinus/tasks/fk339) | `956fd5a` / #197 | Meeting dialog, validation, email handoff, selectable recovery and navigation focus restoration. Retire the absent-meeting-workflow gap; fk359 now supplies the distinct copy-only entry action. |
| [fk358](https://app.faktorial.ai/projects/alvalinus/tasks/fk358) | `5592f23` / #201 | Full repository quality completion is required by release composition and bound to the exact retained test bytes and revision. Retire December 27's first priority: coverage/test-only evidence cannot substitute. This remains repository completion, not authenticated native acceptance or publication. |
| [fk359](https://app.faktorial.ai/projects/alvalinus/tasks/fk359) | `a8d3d1b` / #202 | Validated meeting preparation without opening email, with selectable recovery and explicit opening/retry. Retire December 27's second priority: the independent copy-only action is implemented. External sending and company confirmation remain separate. |
| [fk355](https://app.faktorial.ai/projects/alvalinus/tasks/fk355) | `eff9b2d` / #198 | Kalkyler disclosure handles Escape and focus return. Retire the previously active navigation repair from this roadmap's open inventory. |
| [fk369](https://app.faktorial.ai/projects/alvalinus/tasks/fk369) | `2e68a6d` / #203 | Reconciles feature evidence and F3/F5 roadmap directions in documentation only. Both guidance proposals were unimplemented at the original selection; the issues below own those extensions, with fk373 now delivered in the merged source. |

Earlier contact, staffing, calculator, asset and catalog reconciliation remains
in the prior roadmap and its Git pointers. It is historical context, not a
fresh owning-state read. Refresh affected Done owners before reusing, retiring
or extending their scope; unresolved overlapping work blocks duplicate creation.

## What works well

- Typed content centralizes routes, Swedish copy, prices, assets and templates.
  Shared quote controls keep feedback consistent while calculations stay
  page-specific. The meeting flow reuses typed content and native modal behavior.
- Static artifact checks cover physical route documents, page assets, responsive
  hero and font preloads, social images and single GTM installation. They do not
  establish production serving, browser timing or Google's receipt.
- Existing in-memory coverage protects calculation, encoding/restoration,
  validation, sharing lifecycle, actual-page edits, print state and selectable
  drafts. Meeting cases cover validation, independently expected draft content,
  handoff failure/retry, all field edits and both navigation entry points.
  Their dialog fixture models open/close; real top-layer focus containment,
  mail clients and delivery remain outside those proofs.
- F1–F6 and their story IDs remain stable. The catalog distinguishes customer
  outcomes, support capabilities and source-reviewed test mappings. Active
  feature maintenance owns further catalog changes.
- [The runner](../scripts/make.js) defines Node 24+, locked dependencies, strict
  TypeScript, production build, static-asset validation and one Vitest session.
  [Release composition](release-runbook.md) joins clean source, rebuilt artifact
  checksums, retained passing test evidence and full repository quality
  completion from the same revision. Completion binds the exact test-report
  bytes and ordered successful phases; stale/malformed/mismatched completion
  and failed/all-skipped test reports are rejected. Native acceptance and
  publication remain separate facts.

## What works less well and what to improve

- The shared home/contact project inquiry still collects no separate reply
  email or phone. Merged fk372 now explains including reply details; retire the
  guidance gap. Contactability still depends on the external email and what the
  visitor includes. The meeting dialog separately requires E-post and offers
  optional Telefon. Guidance does not establish sending or receipt.
- Staffing Momsstatus is optional and self-reported. Leaving it at Ej angivet
  still omits the basis from the draft. Merged fk373 now explains beside the
  rate that the recipient must clarify it, with help associated with the
  Momsstatus control. Retire that guidance gap; optional capture and
  stated/omitted output remain. A stated basis is not verified tax status.
- Drainage remains a length-only estimate; soil, depth and access need company
  assessment. Client-visible prices are preliminary and non-binding.
- Approved editorial photography remains separate work in
  [image requests](image-requests.md); placeholders/fallbacks do not establish
  approved Trädgårdsplanering, About, Contact or staffing photography.
- Host, access, retention, rollback and unknown-path serving remain unobserved.
  Inquiry delivery, demand and satisfaction are unmeasured. GTM source installation
  does not resolve its external settings or establish lawful operation.
  Authored certification/guarantee text is not compliance verification.

## Short-term priorities and issue ownership

Exactly two next-step issues were created through the owning API at
**2026-12-28 21:49:46 and 21:50:03 UTC**, then independently read back at
**21:50:13–14 UTC**, open with matching
authored titles/bodies and labels `priority: medium`, `size:medium`:

1. **Clarify reply details for the shared home/contact project inquiry —
   [fk372](https://app.faktorial.ai/projects/alvalinus/tasks/fk372).**
   **Delivered after selection:** owning read at 23:35 UTC confirms closed/done,
   merge `6da2084` / #205, now included in this candidate. Retire this guidance
   gap without creating replacement scope. Original brief:
   add concise Swedish guidance before preparation/submission on both home
   `/#kontakt` and `/kontakt/`, accessible at the shared form boundary. Explain
   how to include reply details in Meddelande or the external email, accurately
   distinguishing the meeting dialog's separate fields. Preserve existing
   controls, native validity, selected service and complete selectable drafts;
   do not add a required reply field or imply sending/receipt or booking.
   This implements the selected [F3 direction](features/project-inquiry.md)
   documented by fk369, rather than repeating delivered recovery or fk359.
2. **Explain unspecified VAT basis beside the staffing rate —
   [fk373](https://app.faktorial.ai/projects/alvalinus/tasks/fk373).**
   **Delivered after selection:** owning read at 23:18 UTC confirms closed/done,
   merge `4f19f89` / #206, now included in this candidate. Retire the selected
   guidance gap without creating replacement scope. Original brief:
   add Swedish help beside the rate/Momsstatus controls on `/inhyrning/`,
   accessible from the relevant control before submission. Explain that
   Ej angivet requires the recipient to clarify the basis. Keep it optional
   and self-reported: no inferred basis, tax verification or changed rate
   encoding. Preserve stated/omitted-basis drafts and edit invalidation.
   This implements the selected [F5 direction](features/staffing-inquiry.md),
   extending closed VAT-capture/recovery work rather than recreating it.

Both briefs retain the static product boundary and external review/send step.
They request observable rendered guidance/accessibility coverage at the existing
owner, reusing sufficient in-memory draft/validation cases, then ordinary native
quality. No new service, persistence, tracking or compliance assurance is implied.

The complete pre-creation open inventory at **21:48 UTC on December 28** had
13 records on one page: fk371; Main analysis collect-failure notices fk354,
fk360–fk366 and fk370; the [fk266](https://app.faktorial.ai/projects/alvalinus/tasks/fk266)
summary-engine configuration wait; and the
[fk367](https://app.faktorial.ai/projects/alvalinus/tasks/fk367) system-volume
capacity human wait with its fk368 question notice. None owns either selected
extension. Preserve those owners and holds; disk causality for the analysis
failures is unknown. This roadmap does not reset incidents or authorize cleanup.

Fresh owning reads at **21:48:51–52 UTC** also confirm staffing fk243, fk304,
fk300 and fk320 closed/done. Source retains optional VAT capture, selectable
recovery and draft invalidation; fk373 adds explanatory guidance only. The
bounded closed-task searches for `reply` (8 records) and `momsstatus`
(21 records) supplement the complete open inventory and affected-owner reads;
they do not prove all historical work absent. Any new unresolved overlap must
be reconciled before implementation.

Implementation belongs to fk372/fk373. This task updates planning documentation
only; no new prose-shape tests or code-proof scripts are warranted.

## Long-term goals

1. **Trustworthy autonomous development.** Reconcile current source and owning
   task state, select nonduplicate work, implement at its owner, then obtain
   native quality/review. Preserve source, closure, acceptance and operation as
   distinct facts. Keep incident holds with their actual owners.
2. **Repeatable product operation.** Join accepted revision, retained artifact
   and real publication identity, then demonstrate restore when hosting/access
   facts exist. Record actual served routes/assets and GTM version/receipt
   separately; avoid speculative infrastructure or duplicated tracking.
3. **Resilient customer journeys.** Preserve accessible navigation, Swedish copy,
   preliminary-price limits, VAT labels and current-action feedback. Extend
   manual recovery without implying delivery. Define inquiry outcomes and
   privacy/service requirements before introducing automatic submission,
   persistence, CRM integration or additional measurement. Preserve the delivered
   reply-detail guidance and VAT explanation without
   expanding the runtime boundary.
4. **Evidence-led cross-product learning.** Compare booking and Asynkron.JsEngine
   only when their source and operation are available. The autonomous factory
   surrounds this static product; factory activity is not website demand.

## Evidence boundaries and update triggers

- Source review: full previous roadmap, recent commits through `2e68a6d`,
  quality lifecycle/release consumer and runbook, meeting preparation source,
  typed contact/staffing content, InquiryPage and updated F3/F5 documentation.
  Investigation's worker-local TypeScript LSP returned `state=ok` for
  MeetingDialog (prepare/launch) and InquiryPage at this baseline. Source and
  declaration review do not establish execution or live delivery.
- Exact `../booking` and `../Asynkron.JsEngine` path checks returned false in
  Investigation and again in Build. Cross-repository findings remain unknown.
- Investigation's retained factory API snapshot at
  **2026-12-28 21:43:30.764825628 UTC** covers **1,499,832 durable calls across
  36 endpoints over 30 days**; three endpoints were returned, 33 omitted.
  Task-detail (928,322) and context-check (554,144) dominate the returned counts.
  This is factory usage, not website traffic; Build did not remeasure it.
- Its separate volatile reliability population was truncated: **245 selected,
  169 matched, 76 conflicting-route unmatched**, zero matched errors, unknown
  sampling; observed **21:37:57.780296429–21:43:30.755957226 UTC on December 28**.
  Route identity is non-comparable. Do not divide this population by durable
  counts or infer full-window reliability or a bottleneck.
- Investigation's retained DB snapshot at **2026-12-28 21:43:30.729046775 UTC**
  reports **90,965 calls, zero errors** for the Cloud serving-process collector since reset
  **20:34:12.516959908 UTC** (process start **20:34:12.472137034 UTC**).
  Project-exclusive attribution, cluster totals and billing remain unavailable.
  Do not compare across reset epochs or combine API/DB populations. The site has no DB.
- The refreshed fk371 log summary records Investigation completion and Build
  start only. It supplies no deployment, website traffic, inquiry delivery or
  GTM/Ads receipt evidence. No new privacy/compliance verdict follows.
- Investigation's bounded quality overview (`days=1`, `limit=2`) returned
  `state=ok`, zero records. This does not establish that historical acceptance
  is absent, nor accept this candidate.
- No tests, typechecks, builds or quality commands ran in this agent session.
  No runtime/tests changed and no task-specific Runtime Notes section is present.
  Ordinary native quality/review assess the committed candidate; no passing
  result is claimed here.
- Refresh when source, ownership, acceptance, publication or sibling availability
  changes. Re-read affected Done owners before consuming scope, and leave
  supersession or extension reasons visible. Older incident dumps and roadmap
  generations stay in Git; dated observations do not become fresh by repetition.
