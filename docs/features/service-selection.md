# F1: Choose a suitable groundworks service

Reviewed: 2026-12-27. Runtime: `ui`. Product role: `customer_outcome`.

Visitors need to identify which service fits a property or construction project
before asking for a discussion. The current result is service understanding and
a route to inquiry preparation, not an instant price or confirmed booking.

## Entry points and current behavior

Home `/` and `/tjanster/` list the five typed service records with summaries,
tags and visible Läs mer links. Each card link has the accessible name
`Läs mer om <service title>` so its destination is identifiable outside the
surrounding card on both home and the index. Home also supplies hero actions and route shortcuts.
The index adds trust cards and a contact link band. Its partners section is
currently absent because the list is empty.

| Detail view / story | Distinct job and content |
| --- | --- |
| [F1-US2: Stensättning](user-stories/F1/F1-US2.md), `/stensattning/` | Assess entrances, paths, courtyards, paving and stone walls; tags Marksten Örebro, Stenmurar, Finplanering. |
| [F1-US3: Markarbete](user-stories/F1/F1-US3.md), `/markarbete/` | Scope broad groundworks for private, business or municipal projects; tags Schakt, Tomt, Anläggning. |
| [F1-US4: Grävjobb](user-stories/F1/F1-US4.md), `/gravjobb/` | Locate excavation for foundations, sewage, utilities, plots and pools; tags Grävning, Husgrund, Poolgrävning. Pool has no separate route. |
| [F1-US5: Dränering](user-stories/F1/F1-US5.md), `/dranering/` | Understand moisture protection around foundations, walls and basements; adds a specific paragraph on assessment, excavation and restoration; carries a registry-declared calculator link band to the drainage quote ([F6](quote-calculators.md)); tags Dränering, Mur, Fuktskydd. |
| [F1-US6: Trädgårdsplanering](user-stories/F1/F1-US6.md), `/tradgardsplanering/` | Connect levels, surfaces, planting and practical outdoor use; tags Tomtplanering, Utemiljö, Finish. |

[F1-US1](user-stories/F1/F1-US1.md) covers comparing these offers on home/index.
Every detail view has a page hero, summary, tags, När tjänsten passar aside,
four-step process, contact link band and footer. Each detail view's band
inquiry action targets `/kontakt/?tjanst=<service id>` with that view's typed
service id, so the contact form opens with the matching option preselected
(F3 owns that resolution and its defaults). Service cards use photographs
with typed route SVG fallback; if the fallback SVG also errors, the card image
is removed with no retry loop while title, summary and Läs mer remain. Page hero
photographs are requested at high fetch priority while service-card images stay
lazy, and photograph errors hide the image and retain text. The services-index
hero declares 640w/960w registry variants of its 1672w base so narrow viewports
fetch a right-sized hero once; a declared variant file missing from the build
fails the route visual asset gate instead of blanking the hero. These decorative
backgrounds are not project case-study evidence.

## Outcome and support

The visitor can select a matching service for a stated project and reach
`/kontakt/` from that detail page with that service preselected in the
inquiry form, still changeable. Those are observable task checks; no
service-conversion event is authored in the application. The shared GTM loader
and unverified container configuration are documented under
[F4](navigation-and-recovery.md#shared-external-tag-integration); this is not
evidence of measured service conversion. F4 supplies navigation/recovery. F2 explains
the shared process and company claims; F3 owns inquiry preparation. The
drainage page's calculator band links to the visitor-driven preliminary
estimate, which [F6](quote-calculators.md) owns; no service page creates an
estimate by itself. There are no service APIs, background jobs or booking
records.

## Source, states and evidence

[Typed content](../../src/data/siteContent.ts) owns routes, sourceId joins,
summaries and tags. [SiteHomePage](../../src/pages/SiteHomePage.tsx) owns
ServicesIndexPage, Services, ServicePage and the route branching.
[Types](../../src/types/site.ts) define the content contract.

A missing service for a known service route renders not-found. An empty
services list blocks the home and services-index bodies with the empty state.
Empty-services and not-found handling
and recovery ceilings are described in [F4](navigation-and-recovery.md).
A content defect requires source correction and static redeployment.

Existing Vitest declarations directly check representative home tags,
Stensättning and Dränering per-service guidance plus the absence of the retired
shared template sentence, Dränering/Grävjobb detail text, and the drainage
page's calculator band link with calculator-free sibling services. The six story documents
and identity manifest carry exact names and the limited assertion scope.
No dedicated Markarbete or Trädgårdsplanering render test is mapped.
The parameterized declaration `names every service-card link by its destination on %s`
renders both home and the services index and checks all five accessible link
names, destinations and unchanged visible Läs mer text. It does not establish
the index hero, trust section, layout or a complete assistive-technology flow.
Metadata tests do not prove displayed image fallbacks;
F1-US1 maps deterministic rendered image-error declarations for the home
service-card photo→SVG fallback, terminal removal with content/link retention,
and isolation from neighboring cards. The five service-page band inquiry
destinations are each checked by the parameterized F3-US1 declaration listed in
[project-inquiry.md](project-inquiry.md). These mappings do not establish
services-index image fallback behavior and are not test execution receipts;
above-the-fold hero fetch priority and subpage-hero image hiding are mapped
once through [F4-US1](user-stories/F4/F4-US1.md). The 2026-11-11 review also
maps the token-level declaration in
[styles.primary-contrast.test.ts](../../src/styles.primary-contrast.test.ts)
that pins the `--primary` accent against the white `--card` surface at WCAG AA
to F1-US1, where the service cards' primary Läs mer links render that pairing.
The 2026-11-12 `fk198` repair then pinned those links' hover to the AA-enforced
`--primary-hover` token: F1-US1 now maps the className declaration
`pins every service-card link hover to the AA-enforced primary-hover token on
home and the services index`, the token-level `keeps the primary hover shade
readable on white card surfaces at WCAG AA` in
[styles.primary-contrast.test.ts](../../src/styles.primary-contrast.test.ts),
and the generated-utility declarations in
[tailwind.primary-hover-utility.test.ts](../../src/tailwind.primary-hover-utility.test.ts).
These are source-reviewed class, token and compiled-utility checks; no browser
hover state is rendered or measured. The 2026-11-13 `fk205` change (PR #140,
`eb2711d`) then added
[styles.read-more-hover-contrast.test.ts](../../src/styles.read-more-hover-contrast.test.ts),
whose two declarations this 2026-11-14 review maps into F1-US1 as technical
evidence: they read the read-more anchor's className from the SiteHomePage
source text, resolve the hovered utility to a styles.css HSL token and pin it
against the white card surface at WCAG AA, and require the hovered color's
luminance to sit below the resting color's. They inspect source text and token
math only and do not render a browser hover.

## What Works Less Well

Except for the drainage paragraph, detail views repeat a summary, per-service
suitability guidance and the same process. Visitors cannot inspect a completed
example here. Grävjobb covers several very different needs in one short
summary, so a pool owner has little guidance on what to provide before asking
for a visit.

## Roadmap

- Fix: add service-specific prerequisites and inquiry preparation guidance,
  starting with excavation/pool needs and drainage assessment; keep claims owner-reviewed.
- Expand: add concrete completed-project examples to the appropriate service
  views when approved media and descriptions exist.
- Coverage: when those pages change, protect the distinct rendered
  Markarbete/Trädgårdsplanering and remaining index contracts at the page
  boundary; retain the existing home/index accessible-link coverage.

