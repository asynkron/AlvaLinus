# Feature catalog

fk339 adds the shared Boka möte dialog under F3's initial-inquiry outcome,
available through desktop/mobile navigation on every existing route. It prepares
an email with preferred date/time and selectable recovery text; visitors send it
themselves, and the company confirms the time. No sending or receipt is observed.
The dialog declarations in [MeetingDialog.test.tsx](../../src/components/MeetingDialog.test.tsx)
are mapped under F3-US1. Native quality owns execution.

The header source-string guards and hard-coded Tailwind arithmetic were removed
in fk339: they pinned implementation spelling without exercising rendered target
sizes. Existing route/menu interaction coverage remains; new dialog tests cover
both entry actions, native cancel events and responsive focus restoration. These
in-memory tests do not establish browser modality or actual rendered tap sizes.

F6 sharing feedback and disclosure reconciled on 2026-11-25 against the current
source. The newer base already contains all three clipboard outcome mappings;
this review retains them, aligns F6-US4's structured disclosure flow with its
Markdown, and names `QuoteResultAside` and its internal `QuoteShareControls`
beside the registry-owned Swedish status copy. The inventory now describes
copy confirmation and manual-copy recovery explicitly. This source review does
not establish real clipboard, screen-reader, print or email execution.
Other feature review dates and all published identities remain unchanged.

F4 static recovery and F5 selectable draft recovery reviewed
on 2026-11-22; other records retain their own review dates.

The twelve-route registry and F4 calculator inventory already agree on the
current base. F4 recovery now distinguishes missing bundled content from a
retryable request. F5 capability metadata includes the shipped selectable draft
for manual copying into webmail, matching its story and page implementation.
F6's existing pre-share note disclosure and current test mappings are retained.
No route, feature/story identity or runtime boundary changes in this review.

F6 selectable-email recovery reviewed on 2026-11-23: both calculators explicitly
prepare the complete addressed draft for manual webmail copying. Input changes
discard it, invalid input disables it and above-100 scope remains price-free.
F6-US5 and its structured metadata map the in-memory declarations; published IDs,
twelve routes and the separate sharing lifecycle remain unchanged. This is source
review, not a runtime or delivery receipt.

The current review retains the twelve-route F4 coverage and the existing F6
clipboard confirmation/fallback mappings already reconciled on the newer base.
F6-US4 now carries the selected VAT label and the shareable individual-contact
state through its primary flow and failure/recovery prose. F5-US2 maps the
shipped form-edit invalidation of draft feedback to the existing page tests.
These are source-reviewed mappings, not email, clipboard or test execution receipts.

The catalog introduced in `f7b481f` already covers the current route inventory.
The maintained catalog retains its published identities, including F4-US3 for
the shipped keyboard bypass. This review also reconciles the distinct Swedish
service-card link names shipped in `8c9af38` with F1-US1 evidence on home and the
services index. F5 was added on 2026-11-04 for the company staffing inquiry
route without changing any retained identity. F6 was added on 2026-11-06 for
the two interactive quote calculators, which previously appeared only as
navigation targets under F4-US1. After the 2026-11-06 13:43 review, `fk140`
(calculator pages) and `fk144` (home chrome) moved Swedish page text into the
typed registry without changing any route, section, job or published identity.
`fk135` then consolidated the quote pages' shared structure into the
[QuotePageShared](../../src/components/QuotePageShared.tsx) shell, and the
2026-11-08 `fk162` reconciliation named that shell and the registry-owned quote
copy in the F6 records. `fk164` re-pointed the about and contact heroes to
in-tree SVGs; this 2026-11-10 review re-verified the F2/F4/F6 records against
that base and corrected the remaining hero wording. The 2026-11-10 `fk176`
reconciliation then re-stamped the F5 staffing-inquiry records from a fresh
source read, naming the registry-declared Swedish inquiry copy in
`content.inquiry` (`fk154`) beside the inquiry page's remaining runtime
ownership. The 2026-11-11 reconciliation then mapped the three source-pinned
styles accessibility tests — the field-border contrast test introduced by
PR #125's WCAG AA form-field repair, the primary-contrast token test and the
reduced-motion test — and the quote helper declarations in `quote.test.ts`
into the touched story records, and re-stamped the F1, F4, F5 and F6 records
from that fresh source read. `fk185` (PR #130) then gave the drainage-calculation
hero the same registry-owned responsive WebP variant family as the other photo
heroes, and `fk189` mapped its new page-accent stylesheet declaration into the
F6-US5 and F5-US2 story records; this 2026-11-12 reconciliation folded that
drainage hero into the F4 variant prose, named both quote routes' declared
`heroPhotoSrcSet`/`heroPhotoSizes` in the F6 record, and re-stamped the F4 and
F6 records from a fresh source read, with `fk188`'s per-route og:image artifact
emission leaving the route table unchanged. `fk195` then kept the contact form
controls at the 16px base size on home and `/kontakt/` by removing `sm:text-sm`
from `CONTACT_FIELD_BASE_CLASS`, and `fk199` pinned the quote pages' select and
textarea at the same 16px iOS focus-zoom floor, while `fk198` pinned the service
cards' Läs mer hover to the AA-enforced `primary-hover` token. This
2026-11-13 reconciliation maps the three new declarations into the F3, F6 and
F1 story records and re-stamps the F1, F3 and F6 records from a fresh source
read, with the route table unchanged. `fk205` (PR #140, `eb2711d`) then added
the read-more hover-contrast test, `fk207` (PR #141, `c1051ec`) refreshed
[docs/roadmap.md](../roadmap.md) to the 2026-11-13 `eb2711d` baseline without
changing the feature catalog, and `fk208` (PR #142, `2dddae4`) tokenized the
quote and inquiry focus-visible outlines and the quote text-selection accents
while keeping the existing send-CTA declaration byte-identical. This
2026-11-14 reconciliation maps those five new declarations into the F1, F5 and
F6 story records and re-stamps the F1, F5 and F6 records from a fresh source
read, with the route table unchanged. `fk215` (PR #145, `c3f9ede`) then moved
keyboard focus to the revealed view's heading on `/offertberakning/` hash
switches. This 2026-11-15 reconciliation maps its new direct declaration into
the F6-US1 records and re-stamps the F6 records from a fresh source read, with
the route table unchanged. `fk232` (PR #153, `326125a`) then moved the
calculators' prices and tier amounts into the typed registry,
`fk233` (PR #154, `6fd8aa7`) added the measurements-bearing share links,
`eb4dd27` (PR #155, the fk238 tap-target change) enlarged the desktop header
nav targets, and `fk237` (PR #156, `c0e17d2`) documented the build-time woff2
font-preload emission under F4. The interim `fk242` reconciliation (PR #159)
already folded the registry-owned pricing claims, the renamed quote-helper
declaration names and the tap-target mappings into the records; this
2026-11-17 review completes the reconciliation from a fresh source read: it
names `fk232` in the F6 evidence narrative, refreshes the F6 description and
code-path notes for the share links and the injected pricing, maps the
share-URL creation, restore-on-load and invalid-shared-input declarations plus
the quote-share helper declarations into the F6-US2, F6-US3 and F6-US4 records,
adds the share control to the quote route rows, adds
[quote-share.test.ts](../../src/lib/quote-share.test.ts)
to the test-reference list, and re-stamps the F4 and F6 records. `fk253`
(PR #162, `de05fa5`) then carried the optional quote note through the share
links, updating the F6 feature document in the same commit, while `fk251`
(PR #163) refreshed [docs/roadmap.md](../roadmap.md) and `fk252` (PR #164)
recompressed the three largest hero WebPs in place without catalog impact, and
`fk257` (PR #165, `0a5964d`) enlarged the footer nav and email tap targets.
This 2026-11-18 review completes the reconciliation from a fresh source read:
it folds the note-carrying share prose into the F6 records with the eight new
note declarations mapped into the F6-US2 and F6-US4 records, maps the three
footer tap-target declarations into F4-US1, adds
[styles.footer-tap-targets.test.ts](../../src/styles.footer-tap-targets.test.ts)
to the test-reference list, and re-stamps the F4 and F6 records.

The 2026-11-19 F5 review reconciles the shipped optional momsstatus selection
and its stated/omitted draft variants across the retained capability and
F5-US1/US2 records. It maps the three existing selector/draft declarations in
InquiryPage.test.tsx as source-reviewed evidence, without claiming email-client
execution or delivery. The six-feature inventory and published identities remain.

This catalog maps the static Swedish Svärd Entreprenad site to visitor outcomes.
It is product-development input, not a claim that construction work, email delivery
or analytics runs inside the site.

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
registry, so all five service pages and the staffing inquiry page are exposed
there too. The renderer is the authority for visible sections.

| Route/view | Outcome documentation and stories | Relevant sections |
| --- | --- | --- |
| `/` | F1-US1; F2-US1/US2; F3-US1/US2; F4-US1 | Header; decorative photo hero and two actions; quality/trust/sustainability statements; route shortcuts; five service cards; four process steps; trust cards; contact form/address; footer. |
| `/tjanster/` | F1-US1; F2-US1; F4-US1 | Hero and breadcrumb; five service cards; trust cards; conditional partners; contact link band; footer. |
| `/stensattning/` | [F1-US2](user-stories/F1/F1-US2.md) | Hero; service summary; paving/wall tags; suitability aside; process; inquiry band; footer. |
| `/markarbete/` | [F1-US3](user-stories/F1/F1-US3.md) | Hero; broad groundwork summary; excavation/site tags; suitability aside; process; inquiry band; footer. |
| `/gravjobb/` | [F1-US4](user-stories/F1/F1-US4.md) | Hero; foundation/utility/pool excavation summary and tags; suitability aside; process; inquiry band; footer. |
| `/dranering/` | [F1-US5](user-stories/F1/F1-US5.md) | Hero; drainage summary and dedicated moisture-protection paragraph; tags; suitability aside; process; calculator link band to [F6](quote-calculators.md); inquiry band; footer. |
| `/tradgardsplanering/` | [F1-US6](user-stories/F1/F1-US6.md) | Hero; levels/surfaces/planting summary and tags; suitability aside; process; inquiry band; footer. |
| `/om-oss/` | [F2-US1](user-stories/F2/F2-US1.md) | Hero and breadcrumb; company paragraphs; contact link band; footer. |
| `/inhyrning/` | [F5-US1](user-stories/F5/F5-US1.md), [F5-US2](user-stories/F5/F5-US2.md) | Hero and breadcrumb; staffing inquiry form with Swedish validation, VAT note, optional momsstatus select and mail-draft handoff carrying a stated basis beside the rate while omission preserves the declared body; selectable addressed draft and reopen link after valid submit, discarded on edits; guidance aside; footer. |
| `/kontakt/` | [F3-US1](user-stories/F3/F3-US1.md), [F3-US2](user-stories/F3/F3-US2.md) | Hero; quote/site-visit prompt; email address; native form; footer. |
| `/offertberakning/` | [F6-US1](user-stories/F6/F6-US1.md), [F6-US2](user-stories/F6/F6-US2.md), [F6-US3](user-stories/F6/F6-US3.md), [F6-US4](user-stories/F6/F6-US4.md), [F6-US5](user-stories/F6/F6-US5.md); [F4-US1](user-stories/F4/F4-US1.md) | Hero; breadcrumb; calculator choice (`#uppfart` selects the driveway calculator) with preliminary total, share link carrying the measurements and any written note, email handoff and print; footer. |
| `/draneringsberakning/` | [F6-US1](user-stories/F6/F6-US1.md), [F6-US2](user-stories/F6/F6-US2.md), [F6-US3](user-stories/F6/F6-US3.md), [F6-US4](user-stories/F6/F6-US4.md), [F6-US5](user-stories/F6/F6-US5.md); [F4-US1](user-stories/F4/F4-US1.md) | Hero; breadcrumb; drainage length calculator with preliminary total, share link carrying the measurements and any written note, email handoff and print; footer. |
| Keyboard bypass on all rendered states | [F4-US3](user-stories/F4/F4-US3.md) | Hoppa till innehåll precedes Header and points to one #content target; ready bodies have tabindex=-1, availability sections do not. |
| Shared empty/not-found | [F4-US2](user-stories/F4/F4-US2.md) | Header remains; the empty-services message replaces the service-dependent home/index bodies; ready not-found provides declared-route shortcuts and footer. |

`Partners` is called on home and the services index but currently renders
nothing because `partners` is empty. About copy is on the dedicated about page;
home has process and trust sections instead. No separate Pool or Referensobjekt
route is declared.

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
- [Static email decision](../adrs/0006-static-email-contact-handoff.md) and
  [visual metadata decision](../adrs/0007-route-visual-inventory-contract.md).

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

Outcome signals are proposed observable acceptance/usability checks. No
telemetry collector or conversion measurement is installed or implied.
Certification, guarantees and sustainability statements are authored claims;
the site does not perform compliance verification. Names and project details
go to external email only when the visitor completes that handoff; the site
does not provide persistence, delivery assurance or a privacy/compliance verdict.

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
  [styles.footer-tap-targets.test.ts](../../src/styles.footer-tap-targets.test.ts)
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
  other index sections, desktop dropdown interaction and actual email sending
  remain outside the mapped assertions.
- Required proof: `feature-manifest-integrity`, runner
  `native-feature-validation`, command `validate-features`, terminal `passes`.
  Use Faktorial's native validator for the three manifests; it does not prove
  prose accuracy, test execution, symbols or historic ID non-reuse.
  Ordinary quality and independent candidate proof acceptance belong to
  Faktorial's native verifier.

Each feature ends with a bounded roadmap. Those items are intended future work,
not implemented stories or authorization to add a backend in this documentation change.

