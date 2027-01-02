# Feature catalog

2027-01-02 meeting-time reconciliation: the twelve typed routes, five services
and renderer subsections still fit F1–F6. F4 remains a surface supporting F1,
F2, F3, F5 and F6; all capabilities remain `ui`, with empty backend ports and
background relations. The six documents retain concrete friction and bounded
fix/expansion roadmaps. F3 and F3-US1 now distinguish required/native validity
from missing chronological validation: neither meeting preparation path rejects
a preferred time for being past. Recovery requires correcting elapsed preferences
and preparing again before external sending; company confirmation remains
external. F3's roadmap calls for defining valid request times and helpful
correction without inventing a scheduling policy. Only this reviewed F3 boundary
is re-dated. Existing meeting tests map validation and draft handling, not
chronological rejection. These are source-reviewed claims, not browser execution
or delivery evidence; native quality and independent candidate validation remain
required.

2027-01-01 VAT-evidence and roadmap reconciliation: the twelve typed routes,
five services and renderer subsections still fit the six published features.
F4 remains their supporting surface; backend ports and background relations
remain empty. F5-US1 and its structured evidence now include the existing
visible Ej angivet clarification and accessible descriptions for both rate and
VAT selector, matching F5's feature prose. F3's roadmap addresses missing reply
details in the home/contact form; F5's addresses manual webmail transfer while
preserving optional, self-reported VAT status. All six roadmap endings were
reviewed; the other four retain concrete fixes and expansion directions.
Only the F3/F5 reviewed boundaries are re-dated. These are source-reviewed
documentation changes, not executed tests, delivery receipts or implemented
roadmap items; native quality and candidate manifest validation remain required.

2026-12-30 validation-evidence reconciliation: the six feature documents and
inventory still match the twelve typed routes, five services and route renderer.
F4 remains a surface supporting F1, F2, F3, F5 and F6; all capabilities remain
`ui`, with no backend ports or product background components. Existing concrete
limitations and bounded roadmaps remain applicable.

F5-US1 now describes ordered validation-summary links, keyboard activation and
removal of edited errors while remaining targets stay usable. Its required-field
and keyboard-summary DOM declarations map those facets; the current nonnumeric
rate helper maps only its message as technical evidence. The absent predecessor
is no longer mapped. Field-order evidence is limited to the asserted relative
order and control attributes. Only the F5 validation boundary is re-dated;
earlier review notes below retain their historical scope. This is source review,
not test execution or browser/email-handler acceptance. Native quality and
independent manifest-integrity validation remain required.

2026-12-29 contact-channel reconciliation: home, `/kontakt/` and the shared
footer expose both linus.svardd@outlook.com and 070-214 67 83 through native
email and telephone links. F3/F4 summaries and structured records now agree
with their existing telephone evidence. F3-US1/US2 reference the current
parameterized reply-guidance declaration, replacing its absent earlier name.
F3-US2 distinguishes copying an email
address or prepared draft into webmail from choosing telephone contact; a call
does not transmit the draft or establish a website receipt. Only these contact
boundaries were re-dated. The twelve routes, five services and published
identities remain unchanged; external handlers and delivery remain unverified.

2026-12-28 bounded reconciliation: the typed route registry still declares the
same twelve routes and five service records. Footer source/evidence prose and
F4-US1's structured variant now agree that padding classes and retained DOM
declarations do not measure rendered targets. F3 and F5 roadmaps now distinguish
the contact form's missing reply fields, the meeting dialog's explicit contact
fields, and the staffing form's optional self-reported VAT basis. Their inventory
review dates cover these reviewed boundaries; other review dates remain intact.
No published identity, support relation, backend port or runtime behavior changed.

Reviewed against source on 2026-12-27. The twelve-route inventory and six
published features remain current. F4 describes desktop navigation at `lg`
(1024px), the separately declared Kalkyler destinations and the Boka möte
action supporting F3. Header padding is a source observation, not rendered
target-size evidence; the removed header guards are not restored.

This review also reconciles the shared Google Tag Manager installation from
[ADR 0008](../adrs/0008-single-gtm-installation.md). F4 retains that integration
as supporting infrastructure for the existing outcomes, with published container
configuration and actual data receipt explicitly unknown. No new customer
feature, backend port or background job is implied.

Service stories distinguish their shared layout/process from service-specific
suitability text. F5-US2 drops two absent standalone VAT-basis declarations
and a calculator-only stylesheet reference; its existing page-level draft-edit
case covers stated and omitted basis after resubmission. All retained test
reference names were checked against current source text; this does not prove
every assertion's scope or execute any test. Existing route/menu, Kalkyler,
meeting-dialog and calculator coverage remains. No product behavior changes.

The footer guards were removed in fk356: source-string pins and hard-coded
utility arithmetic did not measure rendered targets. Existing navigation DOM
coverage remains; actual rendered tap sizes are unverified.

This catalog maps the static Swedish Svärd Entreprenad site to visitor outcomes.
It is product-development input, not a claim of completed construction work,
email delivery or measured conversions.

| Stable ID | Maintained feature | Runtime | Product role | Supports |
| --- | --- | --- | --- | --- |
| F1 | [Choose a suitable groundworks service](service-selection.md) | ui | customer_outcome | — |
| F2 | [Assess the company and working approach](company-confidence.md) | ui | customer_outcome | — |
| F3 | [Prepare an initial project inquiry](project-inquiry.md) | ui | customer_outcome | — |
| F4 | [Home, navigation and route recovery](navigation-and-recovery.md) | ui | surface | F1, F2, F3, F5, F6 |
| F5 | [Prepare a company staffing inquiry](staffing-inquiry.md) | ui | customer_outcome | — |
| F6 | [Calculate a preliminary quote](quote-calculators.md) | ui | customer_outcome | — |

## Route and subsection reconciliation

The route registry has **twelve** active routes. `inventory.pageCount = 58` is a
historical inventory number, not a count of active pages. The
`inventory.primaryRoutes` shortcuts are a subset; header (desktop and mobile)
and footer navigation derive their page and service links from the same typed
registry. Header quote links instead use `chrome.calcMenu`: Dränering targets
`/draneringsberakning/`, and Uppfart targets `/offertberakning/#uppfart`.
Desktop navigation uses `lg` (1024px); narrower widths use the mobile menu.
All five service pages and the staffing inquiry page remain reachable. Boka möte
opens F3's shared dialog on every route rather than adding a route. The renderer
is the authority for visible sections.

| Route/view | Outcome documentation and stories | Relevant sections |
| --- | --- | --- |
| `/` | F1-US1; F2-US1/US2; F3-US1/US2; F4-US1 | Header; decorative photo hero and two actions; quality/trust/sustainability statements; route shortcuts; five service cards; four process steps; trust cards; contact form with email and telephone links; footer. |
| `/tjanster/` | F1-US1; F2-US1; F4-US1 | Hero and breadcrumb; five service cards; trust cards; conditional partners; contact link band; footer. |
| `/stensattning/` | [F1-US2](user-stories/F1/F1-US2.md) | Hero; service summary; paving/wall tags; suitability aside; process; inquiry band; footer. |
| `/markarbete/` | [F1-US3](user-stories/F1/F1-US3.md) | Hero; broad groundwork summary; excavation/site tags; suitability aside; process; inquiry band; footer. |
| `/gravjobb/` | [F1-US4](user-stories/F1/F1-US4.md) | Hero; foundation/utility/pool excavation summary and tags; suitability aside; process; inquiry band; footer. |
| `/dranering/` | [F1-US5](user-stories/F1/F1-US5.md) | Hero; drainage summary and dedicated moisture-protection paragraph; tags; suitability aside; process; calculator link band to [F6](quote-calculators.md); inquiry band; footer. |
| `/tradgardsplanering/` | [F1-US6](user-stories/F1/F1-US6.md) | Hero; levels/surfaces/planting summary and tags; suitability aside; process; inquiry band; footer. |
| `/om-oss/` | [F2-US1](user-stories/F2/F2-US1.md) | Hero and breadcrumb; company paragraphs; contact link band; footer. |
| `/inhyrning/` | [F5-US1](user-stories/F5/F5-US1.md), [F5-US2](user-stories/F5/F5-US2.md) | Hero and breadcrumb; staffing inquiry form with Swedish validation and ordered summary links to invalid controls, including keyboard activation; editing a field removes its error while other targets remain; VAT note, optional momsstatus select and mail-draft handoff carrying a stated basis beside the rate while omission preserves the declared body; selectable addressed draft and reopen link after valid submit, discarded on edits; guidance aside; footer. |
| `/kontakt/` | [F3-US1](user-stories/F3/F3-US1.md), [F3-US2](user-stories/F3/F3-US2.md) | Hero; quote/site-visit prompt; email and telephone links; native form; footer. |
| `/offertberakning/` | [F6-US1](user-stories/F6/F6-US1.md), [F6-US2](user-stories/F6/F6-US2.md), [F6-US3](user-stories/F6/F6-US3.md), [F6-US4](user-stories/F6/F6-US4.md), [F6-US5](user-stories/F6/F6-US5.md); [F4-US1](user-stories/F4/F4-US1.md) | Hero; breadcrumb; calculator choice (`#uppfart` selects the driveway calculator) with preliminary total, share link carrying the measurements and any written note, email handoff and print; footer. |
| `/draneringsberakning/` | [F6-US1](user-stories/F6/F6-US1.md), [F6-US2](user-stories/F6/F6-US2.md), [F6-US3](user-stories/F6/F6-US3.md), [F6-US4](user-stories/F6/F6-US4.md), [F6-US5](user-stories/F6/F6-US5.md); [F4-US1](user-stories/F4/F4-US1.md) | Hero; breadcrumb; drainage length calculator with preliminary total, share link carrying the measurements and any written note, email handoff and print; footer. |
| Keyboard bypass on all rendered states | [F4-US3](user-stories/F4/F4-US3.md) | Hoppa till innehåll precedes Header and points to one #content target; ready bodies have tabindex=-1, availability sections do not. |
| Shared empty/not-found | [F4-US2](user-stories/F4/F4-US2.md) | Header remains; the empty-services message replaces the service-dependent home/index bodies; ready not-found provides declared-route shortcuts and footer. |

`Partners` is called on home and the services index but currently renders
nothing because `partners` is empty. About copy is on the dedicated about page;
home has process and trust sections instead. No separate Pool or Referensobjekt
route is declared.

Every ready route and in-app not-found view has the shared footer's email and
telephone links. The empty-services home/index state has no footer; header
navigation and its Kontakta oss action still lead to the contact page.

The 2026-11-19 F6 sharing review maps the already-delivered fk276 shared-control
lifecycle to F6-US4, preserving the later F5 reconciliation and existing F6
print, URL, note, VAT and individual-quote evidence.
[QuoteResultAside.test.tsx](../../src/components/QuoteResultAside.test.tsx)
names Swedish confirmation/fallback, input-change invalidation, obsolete
completion and latest-attempt declarations. Controlled promises and rerendered
props support that shared boundary; they do not establish page edit-event wiring
or real browser/device/clipboard-service execution. Edits discard feedback;
URL and clipboard publication require an explicit share action.

The 2026-11-20 fk292 follow-up extends the two existing page share declarations
through actual measurement, note and VAT edits, driveway asphalt, reset from
changed values and invalid-to-valid recovery. Each edit starts with share
feedback present. Resolved/unavailable clipboard fixtures check feedback removal
and no automatic history/clipboard publication; fresh explicit shares check
current URL fields and clipboard payloads. The separate note-only share cases
were absorbed into these stronger page cases; restore-on-load coverage remains.
F6-US4 and its structured references map these declarations. Native quality
owns execution; these mappings do not claim browser or clipboard-service use.

The 2026-11-20 reconciliation includes both calculator routes in F4's shared
inventory, matching its existing twelve-route capability and supporting role.
It retains the F6 success/rejection/unavailable clipboard mappings delivered
by the later 2026-11-19 review and updates F6-US4 to the current overlapping-attempt
declaration: both completion orders are covered, including an obsolete result
while the latest attempt is pending. These remain source-reviewed mappings.

## Sources and runtime boundaries

- [Typed routes/content](../../src/data/siteContent.ts), [types](../../src/types/site.ts) and
  [renderer](../../src/pages/SiteHomePage.tsx).
- [Route inventory](../current-public-route-inventory.md),
  [static route emission](../../vite.config.ts),
  [static route assertion](../../scripts/assert-static-routes.mjs) and
  [visual asset assertion](../../scripts/assert-route-visual-assets.mjs).
- [Static email decision](../adrs/0006-static-email-contact-handoff.md),
  [visual metadata decision](../adrs/0007-route-visual-inventory-contract.md) and
  [single GTM installation](../adrs/0008-single-gtm-installation.md).

There is no product backend, database, authentication, worker, scheduler,
persistent recurrence, stored inquiry, CRM integration, report or live metric.
The mailto handoff delegates to the visitor's email software. Process steps
describe real-world business work; they are not background components.
Hero values are marketing statements, not measured operational statistics.
Build/quality scripts produce static artifacts and development evidence; they
are not hidden customer features or public incoming ports.

All six capabilities are `ui`. Backend slices, ports, feature/story port
references and background relations are explicitly empty. Frontend paths belong
in `routes` and capability `entry_points`, not the backend-port registry.

Outcome signals are proposed observable acceptance/usability checks. The shared
GTM loader is installed in every static document; F4 documents its source and
the boundary between installation, published container settings and observed
receipt. No feature-specific conversion event is authored in React, and this
review establishes neither working measurement nor the external container's
personal-data handling. Certification, guarantees and sustainability statements
are authored claims; the site performs no compliance verification. Application
forms prepare external email handoffs and keep drafts only in page memory;
there is no delivery assurance or privacy/compliance verdict.

## Maintenance and evidence contract

- [Shared inventory](features.json) keeps routes and source ownership separate
  from [stable feature/story identity data](user-stories/features.json).
  [Backend entry points](backend-entry-points.json) records the intentionally
  empty backend boundary.
- IDs F1–F4 and their original twelve story IDs were allocated in `f7b481f`.
  F4-US3 was subsequently added without changing those identities. F5 and
  F5-US1/US2 were added on 2026-11-04 for the staffing inquiry route, and
  F6 with F6-US1–US5 was added on 2026-11-06 for the two quote calculators. Retain
  them and
  the feature-document joins on future edits; leave removed IDs
  absent forever. No earlier IDs were found in the available checkout/history;
  that initial search is not proof of historical non-reuse outside that evidence.
- These are maintained Markdown and JSON files. No existing feature generator
  was found in the inspected scripts/package commands; no generator or duplicate
  validator is introduced. Edit corresponding prose and structured data together.
- When routes, sections or jobs change, reconcile this table, feature documents,
  story files and both feature manifests against the renderer and typed registry.
  Record source review date; do not treat schema validity as product accuracy.
- Test references name reviewed declarations in
  [SiteHomePage.test.tsx](../../src/pages/SiteHomePage.test.tsx),
  [InquiryPage.test.tsx](../../src/pages/InquiryPage.test.tsx), for the
  quote calculators [QuotePage.test.tsx](../../src/pages/QuotePage.test.tsx)
  and [DrainageQuotePage.test.tsx](../../src/pages/DrainageQuotePage.test.tsx),
  the quote helper tests in [quote.test.ts](../../src/lib/quote.test.ts), the
  share-helper tests in [quote-share.test.ts](../../src/lib/quote-share.test.ts),
  and the stylesheet tests
  [styles.field-border-contrast.test.ts](../../src/styles.field-border-contrast.test.ts),
  [styles.primary-contrast.test.ts](../../src/styles.primary-contrast.test.ts),
  [styles.read-more-hover-contrast.test.ts](../../src/styles.read-more-hover-contrast.test.ts),
  [styles.reduced-motion.test.ts](../../src/styles.reduced-motion.test.ts),
  [styles.page-accent-contrast.test.ts](../../src/styles.page-accent-contrast.test.ts),
  [styles.quote-focus-zoom.test.ts](../../src/styles.quote-focus-zoom.test.ts),
  and [tailwind.primary-hover-utility.test.ts](../../src/tailwind.primary-hover-utility.test.ts).
  `direct` means
  the assertion checks the stated user-visible facet, not every step of a story.
  `technical` checks supporting metadata, including the token-level stylesheet
  and quote-helper declarations mapped in the 2026-11-11 reconciliation. No
  test was executed for this source review. F4-US1 maps the mobile-menu
  declaration for Escape from a link
  or the focused toggle, focus restoration, reopening and click dismissal;
  Tab/Shift+Tab are not cancelled and Escape elsewhere in the header leaves
  the menu and focus unchanged. F4-US1 also maps the decorative home hero
  photo's success and failure declarations; a failing photo hides its image
  without a retry loop while the hero content remains. F4-US1 additionally
  maps the above-the-fold fetch-priority declaration, whose about-hero error
  case covers subpage hero image hiding.
  F4-US3 maps the skip-link order and unique
  destination in ready/empty/not-found states. These DOM checks
  do not establish browser anchor focus, scrolling or focus-only CSS visibility.
  F3-US1/US2 map the explanation's accessible association, position before the
  button, lack of a sent confirmation and subject-bearing in-form fallback.
  F1-US1 maps the home service-card photo/SVG failure and neighboring-card
  isolation declarations. These are source-reviewed mappings, not execution
  receipts or proof of responsive layout in a browser. F1-US1 also maps the
  parameterized home/index check of all five service-card accessible names,
  destinations and visible Läs mer labels. This establishes only that link
  facet of the index. Dedicated Markarbete/Trädgårdsplanering rendering,
  other index sections, browser dropdown CSS/tab movement and actual email
  sending remain outside the mapped assertions. Desktop dropdown and Kalkyler
  DOM interactions have their own bounded F4-US1 mappings.
- Required proof: `feature-manifest-integrity`, runner
  `native-feature-validation`, command `validate-features`, terminal `passes`.
  Use Faktorial's native validator for the three manifests; it does not prove
  prose accuracy, test execution, symbols or historic ID non-reuse.
  Ordinary quality and independent candidate proof acceptance belong to
  Faktorial's native verifier.

Each feature ends with a bounded roadmap. Those items are intended future work,
not implemented stories or authorization to add a backend in this documentation change.

