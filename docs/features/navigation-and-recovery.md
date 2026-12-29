# F4: Home, navigation and route recovery

Reviewed: 2026-12-29 (footer contact channels; other source/evidence boundaries reviewed 2026-12-28). Runtime: `ui`. Product role: `surface`.
Supports **F1, F2, F3, F5 and F6**, all active customer-outcome features.

Home and shared route handling make the service, company and inquiry outcomes
reachable. This record is retained as a supporting surface, not promoted into
a separate customer result because it has tests.

## Entry points and current behavior

All twelve routes listed in the [index](README.md) and [shared inventory](features.json),
including `/offertberakning/` and `/draneringsberakning/`, share Header. Desktop navigation
links home, services (with five service links), the Kalkyler group with the two
calculator links, about, the staffing inquiry and contact, plus the Boka möte
action owned by [F3](project-inquiry.md). Desktop navigation starts at `lg`
(1024px); narrower widths use the mobile menu. The desktop nav links, Tjänster
trigger, Kalkyler summary and Boka möte button carry `py-2` vertical padding
inside a `min-h-16` header row. These source classes do not establish rendered
tap height. The desktop
Tjänster trigger is a focusable link declared with `aria-haspopup`, and its
dropdown panel keeps the five service links in registry order; keyboard focus on
the trigger reveals that panel through the existing `group-focus-within`
styling. The Kalkyler entry is a native `details`/`summary` disclosure from the
registry's `chrome.calcMenu`; the focusable summary toggles the two direct
calculator links (Dränering to `/draneringsberakning/`, Uppfart to
`/offertberakning/#uppfart`) with keyboard or pointer activation. The mobile
button toggles its menu, which nests the same Kalkyler disclosure and the
calculator links after the service links. Escape from a menu descendant
or the focused toggle closes an open menu and returns focus to the toggle;
the menu can reopen.
Tab/Shift+Tab events are not cancelled; Escape elsewhere in the header leaves
both menu and focus unchanged. Subpages have a Hem breadcrumb.
Footer repeats page and service links, linus.svardd@outlook.com and
070-214 67 83 on ready routes, including in-app not-found. The contact links use
`mailto:` and `tel:+46702146783`; opening either link does not establish sending,
delivery or a connected call. Page/service and email links use `inline-flex`;
the telephone link uses `flex` on its own row. All carry `py-2` vertical padding
inside the footer grid and list layout. These classes do not establish rendered
target dimensions.

Desktop and mobile header navigation and the footer's page and service lists
derive from the typed route registry: each page or service destination's
Swedish label, href and link order is declared once in
[typed content](../../src/data/siteContent.ts), and adding or renaming a page or
service route updates its header and footer links without parallel markup edits. The
shared chrome labels around them are declared in the same registry's
`content.chrome` block: the Hoppa till innehåll skip link, the Huvudnavigation
and Mobilnavigation nav names, the Öppna meny and Stäng meny toggle labels, the
Kalkyler disclosure with its Dränering and Uppfart links, the Brödsmulor
breadcrumb with its Hem link, the Sidan finns inte, Okänd sida and Genvägar
not-found texts, the Nästa steg and Kontakta oss service contact band, the
footer's Sidor, Tjänster and Kontakt headings with the Sidfotsnavigation nav
name, and the Inget innehåll ännu empty state with its Kontakta oss action. A chrome copy edit is one
registry declaration instead of a renderer markup edit; the renderer only maps
registry entries to their landmarks.
The route registry orders page and service links; the renderer groups the five
service detail routes under Tjänster and excludes quote routes from the ordinary
header page list. `chrome.calcMenu` separately declares the Kalkyler labels,
order and destinations, including Uppfart's `#uppfart` subsection. A calculator
route or destination change must reconcile both declarations. The footer keeps
the full page list. Boka möte opens a dialog rather than navigating to a route.

The decorative hero images on home and subpages are requested at high
fetch priority without a lazy-loading attribute, so above-the-fold rendering is
not deferred behind below-the-fold imagery; service-card images stay lazy.
Home, services and calculator heroes are photographs, while the staffing, about
and contact heroes are in-tree SVG illustrations. The home, Tjänster index,
four service-photo, garden-planning, rental-calculation and drainage-calculation
heroes declare registry-owned responsive WebP variants, so each rendered img
srcset and that route document's stamped preload link's imagesrcset/imagesizes
describe the same candidates and a narrow viewport fetches one right-sized hero
instead of the full-size base; the drainage calculator's family pairs
dranering-photo-400.webp 400w and dranering-photo-640.webp 640w with its own
draneringsberakning-hero.webp 900w base at sizes 100vw. Only the staffing, about
and contact SVG heroes lack variants.

Every emitted document head also preloads the bundled woff2 fonts, independently
of the per-route hero preloads above. During the build, the post-order
`transformIndexHtml` handler in [vite.config.ts](../../vite.config.ts) calls
`injectFontPreloadLinks` with `bundleFontPreloadHrefs(ctx.bundle)` from
[route-artifacts.mjs](../../scripts/route-artifacts.mjs), so the home document,
every stamped subpage artifact and `dist/404.html` each gain one
`<link rel="preload" as="font" type="font/woff2" crossorigin />` per emitted
`.woff2` asset directly before `</head>`, in sorted root-relative href order.
Font requests are CORS-mode even same-origin, so the `crossorigin` attribute
keeps the preload fetch matched to the `@font-face` request instead of being
discarded as mismatched. Selection covers emitted asset entries only — chunks
never carry fonts — and is a deterministic no-op when a build emits no woff2
assets, for example when fonts fall below Vite's asset-inline limit.
[assert-static-routes.mjs](../../scripts/assert-static-routes.mjs) derives the
expectation from the built `dist/assets` listing with `distFontPreloadHrefs`
and requires every emitted document, including the not-found artifact, to carry
exactly those font preload tags byte-for-byte.

[F4-US1](user-stories/F4/F4-US1.md) covers navigation from the home hero's two
actions, route shortcuts and shared chrome. The inventory's six shortcuts
are not the complete registry. Pool and reference-project pages are not active.
The historical pageCount 58 is not a rendered route count.

[F4-US3](user-stories/F4/F4-US3.md) covers the Swedish Hoppa till innehåll
link before Header. It is visually hidden until focused and targets one
`#content` destination in every rendered state. Ready home, subpage and
not-found bodies use a focusable wrapper (`tabIndex={-1}`) with scroll margin.
The empty-services section keeps the anchor but has no explicit tabIndex.
DOM evidence checks order and destination structure; it does not establish
browser scrolling, anchor focus transfer or focus-only CSS visibility. This
keyboard aid is not a compliance certification.

The renderer normalizes query/hash suffixes and trailing slashes before matching
typed routes. Vite emits an HTML entry document per declared subpage plus the
`dist/404.html` not-found recovery artifact; React then selects the
route-specific view. Static artifacts are not separate backend handlers. See
[route inventory](../current-public-route-inventory.md).

## States, failures and recovery

[F4-US2](user-stories/F4/F4-US2.md) covers the shared states:

| State | Visible behavior | Recovery and ceiling |
| --- | --- | --- |
| Empty services | Header plus Inget innehåll ännu and its Kontakta oss action | Applies to the service-dependent home and services-index bodies. About and contact keep their own bodies; a service route without its record and an unknown route use not-found recovery. |
| Ready known route | Typed route view plus footer | Missing joined service record goes to not-found. |
| Ready unknown route | Sidan finns inte, route shortcuts and footer | Follow a declared shortcut. The build also emits `dist/404.html` carrying the same SPA document with the Swedish not-found title and description, so a static host that serves it at unknown paths boots the app, which renders this recovery with the requested URL; whether the host does so stays unknown. |
| Photo error | Service card switches to the route SVG; if that fallback also errors, the card image is removed with no retry loop. Subpage hero and home hero hide their images. | Title, summary and Läs mer link remain. A hidden home hero keeps the navy section, gradient overlay, headline, intro, actions and stats. |

The header stays during the empty-services state, but the footer does not. Partners
is omitted independently when its list is empty. The empty-services section
also renders StaticState's optional action: the registry-declared
`chrome.emptyStateActionLabel` "Kontakta oss" links to the contact route,
giving visitors a next step. Services come from the bundled registry, not a
retryable request; correcting missing service content requires a source change
and static redeployment.

## Sources and evidence

[SiteHomePage](../../src/pages/SiteHomePage.tsx) owns Header, ContentSurface,
route normalization, NotFound and Footer; its desktop, mobile and footer
navigation derive page and service links from the typed registry instead of
parallel markup arrays. [Typed content](../../src/data/siteContent.ts) owns the
registry and inventory shortcuts and is the single declaration source for
navigation destinations; the renderer boots ready content directly from that
bundled registry on first paint, with no separate loader module.
[StaticState](../../src/components/StaticState.tsx)
renders the empty-services availability state. [Vite config](../../vite.config.ts) emits route
artifacts and injects the font preloads described above;
[route-artifacts.mjs](../../scripts/route-artifacts.mjs) owns the shared document-emission
helpers both use, and existing route and visual scripts check deployable paths.

Story documents carry reviewed Vitest declarations for links, empty and
not-found feedback. Swedish-character assertions protect representative
UTF-8 text. The route visual test is technical metadata evidence; rendered
service-card image-error behavior, including the terminal fallback failure, and
the home hero photo's success and failure declarations are covered by
deterministic in-memory tests in the home page test file.
F4-US1 maps the deterministic mobile-menu declaration for expanded state,
Escape from a link and the toggle, focus restoration, reopening and click
dismissal, uncancelled Tab/Shift+Tab events and Escape outside the menu/toggle,
plus the decorative home hero photo's success and failure declarations and the
above-the-fold fetch-priority declaration whose about-hero error case also
covers subpage hero image hiding. F4-US1 also maps the shared-page-chrome
declaration that checks the brand, not-found, breadcrumb, service-band and
footer texts against `content.chrome`. The home page test file also carries the
deterministic desktop dropdown declaration: the Tjänster trigger keeps its
`aria-haspopup` declaration and takes focus, its Tab/Shift+Tab events stay
uncancelled, and the dropdown panel holds the five service links in registry
order with their distinct Swedish accessible names.
JSDOM does not move focus on Tab, so those event assertions do not establish
actual browser tab order, and DOM evidence does not establish the panel's
focus-only CSS reveal. The 2026-11-11 review adds two stylesheet-level
technical mappings: F4-US1 maps the `--primary-on-dark` and brand-hue token
declarations in
[styles.primary-contrast.test.ts](../../src/styles.primary-contrast.test.ts)
for the navy header, hero and footer accents, and F4-US3 maps the two
reduced-motion declarations in
[styles.reduced-motion.test.ts](../../src/styles.reduced-motion.test.ts),
which pin the smooth-scroll default and its single
`prefers-reduced-motion` override in styles.css. F4-US3 maps the two
skip-link declarations separately from menu behavior. Neither mapping
establishes responsive CSS or browser anchor activation. Normalization variants and production-host fallback remain
unmapped, not claimed as executed acceptance. The 2026-11-16 review adds the
build-time woff2 font-preload emission mappings: F4-US1 maps the
`bundleFontPreloadHrefs` selection, exact tag composition, head-close
injection and the exactly-those-tags artifact gates in
[route-artifacts.test.mjs](../../scripts/route-artifacts.test.mjs) as
technical evidence — in-memory fixture declarations over helper composition
and emitted-document text; they do not establish browser font-fetch
scheduling or rendered font timing. F1-US1 owns the service-card
failure mappings; this supporting surface points to F1 rather than duplicating
those story references. fk339 removed the header's source-string guards and
hard-coded Tailwind arithmetic: neither checked rendered target sizes. Existing
route/menu interaction declarations remain, and the meeting dialog's navigation
tests cover both menu entry points and responsive focus restoration. Desktop
navigation now starts at 1024px to leave room for Boka möte; narrower widths use
the mobile menu. Native dialog focus containment is browser-owned, not simulated
by the in-memory fixture. fk356 also removed the footer and inventory
source-string guards and
hard-coded utility arithmetic. Those checks did not measure rendered targets.
Existing route-registry and footer email/telephone DOM cases remain in SiteHomePage.test.tsx;
actual rendered tap sizes remain unverified.

## Shared external tag integration

[index.html](../../index.html) installs the `GTM-KB8XRDDL` Google Tag Manager
bootstrap in the head. It preserves an existing `dataLayer`, queues `gtm.start`
with `event: 'gtm.js'`, then inserts the asynchronous external loader. Static
route emission preserves the same bootstrap in home, subpages and `404.html`.
This shared integration supports the existing F1–F3, F5 and F6 surfaces through
F4; it is not a new customer outcome, backend port or scheduled background job.

[ADR 0008](../adrs/0008-single-gtm-installation.md) separates that installed code
from published container configuration. The repository adds no separate
`gtag.js` loader, React page-view event or conversion event. Ads destination
`AW-18598872567`, container tags/triggers/consent settings, production loading
and Google's receipt remain unverified. Do not infer measured conversions,
personal-data handling or compliance from the bootstrap.

F4-US1 maps the existing `GTM document bootstrap` and static-artifact rejection
declarations in [route-artifacts.test.mjs](../../scripts/route-artifacts.test.mjs)
as technical evidence. They intercept loader insertion and use in-memory HTML
fixtures; they do not contact Google. There is no product backend, persistent
storage or report here. Outcome signals remain proposed checks under F1–F3, F5
and F6, with no standalone conversion claim for the route inventory.

## What Works Less Well

An empty bundled services list prevents service comparison on home and the
services index. Visitors can still reach contact through Kontakta oss or the
header, but navigation cannot restore the missing offerings; maintainers must
correct and redeploy the static content. Production-host recovery for unknown
paths remains unverified, so the in-app shortcuts cannot establish recovery
before React mounts. The installed GTM loader alone cannot tell maintainers
whether the intended Ads destination receives data; that requires the separate
container and published-site review in ADR 0008.

## Company telephone contact (fk274, 2026-11-19)

The home contact section, /kontakt/ and shared footer display 070-214 67 83
as a native `tel:+46702146783` link alongside linus.svardd@outlook.com.
The footer derives the telephone item from the same typed contact items as
the contact section. Its link occupies its own row with vertical padding;
existing responsive columns remain in place.

The direct SiteHomePage.test.tsx declaration
`offers the company phone contact with native keyboard access on %s`
checks the home, contact and both calculator footers, literal telephone
href/text, focusability and the retained email; it also checks the contact
section on home and /kontakt/. It does not exercise a phone handler or render
mobile/desktop layout. The footer stylesheet test no longer counts identical
color substrings, which would incorrectly forbid adding another contact link.
fk356 removed the footer source-string and utility-arithmetic guards. Retained
navigation and contact DOM declarations check destinations, labels and native
focusability; they do not establish rendered layout or tap height.

## Roadmap

- Fix: review the published GTM container, destination and consent settings using
  ADR 0008 before claiming measurement; record the observed configuration and receipt.
- Expand: document the actual production-host unknown-path behavior when known.
