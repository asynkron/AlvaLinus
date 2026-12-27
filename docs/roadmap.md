# Product and operation roadmap

Reviewed: 2026-12-27 UTC (fk356). Source baseline:
`956fd5a3f9bbf42839b73c7fa4a88e0e6ef01479`, the prepared task HEAD and
fk339's merge. This identifies source, not an observed deployment.

This refresh supersedes the November 25 roadmap, read in full from this
checkout. Its two priorities are delivered and retired below. Earlier
assessments remain in Git at `0de498e:docs/roadmap.md` and its historical
pointers. Source delivery, effective closure, accepted quality and live
operation remain separate evidence.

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
project text. Validation identifies and focuses invalid fields. Valid submission
prepares an addressed email, attempts the external handoff once, and exposes
selectable recovery plus explicit retry. Every edit discards prepared feedback;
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

Owning `get_task` reads at **19:52 UTC on December 27** confirm these four tasks
closed/done with the following merge receipts. Their changes are present in the
prepared source. These receipts do not accept fk356 or prove deployment.

| Task | Merge / PR | Delivered outcome and disposition |
| --- | --- | --- |
| [fk323](https://app.faktorial.ai/projects/alvalinus/tasks/fk323) | `911171a` / #194 | Test evidence observes the checkout's full revision before/after Vitest; release composition rejects missing, malformed or different revisions. Retire November's source-binding gap. The full-quality completion follow-up below extends its explicitly remaining boundary. |
| [fk324](https://app.faktorial.ai/projects/alvalinus/tasks/fk324) | `e173f6f` / #193 | Prepared calculator fields expose copy/send guidance as accessible descriptions. Retire November's description gap; preserve draft freshness and selectable fields. |
| [fk338](https://app.faktorial.ai/projects/alvalinus/tasks/fk338) | `ae6e2db` / #196 | Single GTM code installation. Retire the missing-bootstrap scope; retain the explicit external configuration/publication/receipt limits in ADR 0008. Do not duplicate the installation. |
| [fk339](https://app.faktorial.ai/projects/alvalinus/tasks/fk339) | `956fd5a` / #197 | Meeting dialog, validation, email handoff, selectable recovery and navigation focus restoration. Retire the absent-meeting-workflow gap; the copy-only preparation follow-up below adds a distinct entry action. |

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
  checksums and retained passing test evidence from the same revision. Failed
  or all-skipped reports are rejected; publication remains a separate host fact.

## What works less well and what to improve

- Meeting recovery requires first attempting an email launch. A webmail user
  cannot choose preparation alone, although the complete selectable draft
  already exists after that attempt. Add an explicit copy-only action at the
  existing dialog boundary, preserving validation, freshness and retry.
- A source-stamped passing test report can come from `coverage` as well as
  `quality`. Release composition has no retained record that all repository
  quality phases completed. The runbook still requires the operator to connect
  canonical acceptance separately. Retaining full repository command completion
  would close a concrete automation gap without claiming native task acceptance.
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
**2026-12-27 19:54:53–54 UTC**, then independently read back open with matching
authored titles/bodies and labels `priority: medium`, `size:medium`:

1. **Retain full repository quality completion —
   [fk358](https://app.faktorial.ai/projects/alvalinus/tasks/fk358).**
   Produce completion only after all quality phases succeed for the same
   observed revision, bind it to the retained test bytes, and require it in
   deterministic release provenance. Reject stale, absent, malformed or
   mismatched completion. Coverage/test-only evidence cannot substitute.
   This extends closed fk323's revision binding; it does not repeat it or
   manufacture a Faktorial acceptance receipt. Review approval and publication
   remain separate. Use injected in-memory lifecycle/composition cases and
   ordinary native quality.
2. **Prepare a meeting request without launching email —
   [fk359](https://app.faktorial.ai/projects/alvalinus/tasks/fk359).**
   Add a Swedish copy-only action using the same validation and composition.
   Valid preparation exposes complete selectable text with guidance and makes
   no external launch; invalid preparation retains existing errors/focus.
   Preserve all field-edit invalidation, existing open-email/retry behavior,
   conditional thanks, native modal behavior and static boundaries. This
   extends closed fk339's recovery with an independent preparation action.
   Extend the existing DOM cases and request ordinary native quality.

The complete pre-creation open inventory at **19:52 UTC** had five records on
one page: this task, [fk355](https://app.faktorial.ai/projects/alvalinus/tasks/fk355)
(active Kalkyler Escape/focus work),
[fk357](https://app.faktorial.ai/projects/alvalinus/tasks/fk357) (active feature
refinement), [fk354](https://app.faktorial.ai/projects/alvalinus/tasks/fk354)
(current-source Main analysis collect-failure notice), and
[fk266](https://app.faktorial.ai/projects/alvalinus/tasks/fk266) (summary-engine
configuration wait). None owns either selected extension. Keep navigation
repair, catalog maintenance and those platform incidents with their existing
owners; this roadmap neither duplicates nor resets them. Bounded closed-task
searches for provenance and meeting/copy-only work supplemented the current
inventory and affected-owner reads; they do not prove all historical work absent.

Implementation belongs to fk358/fk359. This task updates planning documentation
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
   persistence, CRM integration or additional measurement.
4. **Evidence-led cross-product learning.** Compare booking and Asynkron.JsEngine
   only when their source and operation are available. The autonomous factory
   surrounds this static product; factory activity is not website demand.

## Evidence boundaries and update triggers

- Source review: full previous roadmap, recent commits through `956fd5a`,
  release writer/consumer/runner and runbook, meeting source and DOM cases,
  updated project-inquiry/catalog documentation and ADR 0008. Worker-local
  TypeScript LSP returned `state=ok` for MeetingDialog (including submit/launch)
  and composeReleaseProvenance at this baseline. No runtime execution is inferred.
- Exact `../booking` and `../Asynkron.JsEngine` path checks returned false in
  Investigation and again in Build. Cross-repository findings remain unknown.
- Investigation's factory API snapshot at **2026-12-27 19:48:11.954574309 UTC**
  covers **1,493,326 durable calls across 36 endpoints over 30 days**; five
  endpoints were returned, 31 omitted. Task-detail (925,104) and context-check
  (551,593) dominate that population. This is factory usage, not website traffic.
- Its separate volatile reliability population was truncated: **245 selected,
  170 matched, 75 conflicting-route unmatched**, zero matched errors, unknown
  sampling; observed **19:42:49.422917444–19:48:09.512181183 UTC**. Route identity
  is non-comparable. Do not divide this population by durable counts or infer
  full-window reliability or a bottleneck.
- Investigation's DB snapshot at **19:46:54.976401746 UTC** reports **80,301
  calls, zero errors** for the Cloud serving-process collector since reset
  **18:39:13.558805631 UTC** (process start **18:39:13.532717702 UTC**).
  Project attribution, cluster totals and billing remain unknown. Do not
  compare across reset epochs or combine API/DB populations. The site has no DB.
- The refreshed fk356 log summary records Investigation completion and Build
  start only. It supplies no deployment, website traffic, inquiry delivery or
  GTM/Ads receipt evidence. No new privacy/compliance verdict follows.
- No tests, typechecks, builds or quality commands ran in this agent session.
  No runtime/tests changed and no task-specific Runtime Notes section is present.
  Ordinary native quality/review assess the committed candidate; no passing
  result is claimed here.
- Refresh when source, ownership, acceptance, publication or sibling availability
  changes. Re-read affected Done owners before consuming scope, and leave
  supersession or extension reasons visible. Older incident dumps and roadmap
  generations stay in Git; dated observations do not become fresh by repetition.
