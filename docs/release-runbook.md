# Static Release and Rollback Runbook

This runbook describes how an operator publishes a revision-traceable release
of the static site and restores a previously accepted artifact. It is
host-neutral: it names no provider, no credentials, and no deployment tooling.
Publication itself always happens through whatever procedure the current
hosting owner supports.

The static-only baseline (ADR 0001) means there is no runtime to restart: a
release is the complete `dist/` artifact tree, and a rollback is publishing a
previously accepted artifact the same way.

## Known unknowns

The following operational facts are unknown today. The steps below are written
so these facts can be filled in later without changing the procedure:

- **Production host.** No hosting platform is selected or recorded, so this
  runbook cannot name a console, CLI, API, or deploy hook.
- **Publishing access.** Who can publish, from which machine, and with what
  credentials is not recorded.
- **Retention capability.** Whether the host keeps previous artifacts, for how
  long, and how they can be restored is unknown. Rollback therefore depends on
  artifacts that someone retained deliberately, not on the host (see
  [Rollback](#rollback)).

## Release provenance

Every release must stay traceable to four identities. Record them as you go
(a ticket note or text file kept outside the artifact is enough):

| Identity | What to record | Where it comes from |
| --- | --- | --- |
| Source revision | Full commit SHA of the released checkout | `git rev-parse HEAD` in the prepared checkout |
| Accepted quality identity | Identifier of the canonical `make quality` session that accepted the revision, plus its `quality-evidence.v1` test report and `repository-quality-completion.v1` completion record under `FAKTORIAL_QUALITY_EVIDENCE_DIR` (default `.faktorial/quality`, outside Git) | The quality gate that accepted the revision |
| Artifact identity | A checksum manifest of the exact `dist/` tree that was published, generated and verified with `scripts/write-artifact-manifest.mjs` and `scripts/verify-artifact-manifest.mjs` | The checksum manifest commands in section 1 |
| Publication identity | Deployment ID, timestamp, and publisher as the host records them | The hosting owner's supported publication procedure |

Without all four identities, a live artifact cannot be connected back to the
source that produced it and a rollback cannot prove what it restored.

### One composed command

The checkout revision, artifact identity, retained test evidence and full
repository quality completion are
composed into a single repo-owned command. The accepted canonical quality
session must still be recorded separately:

```sh
node scripts/write-release-provenance.mjs
# or: make release-provenance (macOS/Linux), make.cmd release-provenance (Windows)
```

The command runs from a prepared checkout and, in order: refuses to run on a
dirty working tree and captures the full source revision (`git status
--porcelain`, `git rev-parse HEAD`); rebuilds `dist/` fresh from that clean
revision (the same pipeline as `make build`); writes the checksum manifest to
`artifacts/release.manifest.json` and verifies it against the built tree; reads
the retained `quality-evidence.v1` session under `FAKTORIAL_QUALITY_EVIDENCE_DIR`
(default `.faktorial/quality`, outside Git) and requires it to be a complete
session with at least one passed test and zero failed tests (skipped tests
alongside passing tests are allowed) whose `source_revision` exactly matches
the clean checkout's full revision; requires matching successful repository
quality completion bound to the exact test-report bytes; then writes
`artifacts/release-provenance.json` — a deterministic
`release-provenance.v1` record joining the source revision, the artifact
manifest's path and sha256 digest, and the quality evidence's digest, schema,
producer, status, observed source revision, and test counts, plus the quality
completion identity. It fails closed:
if any precondition is
unmet (dirty tree, failed build, manifest verification mismatch, missing,
malformed, incomplete, failed, empty, all-skipped, unstamped, or different-revision
test evidence; absent, malformed, incomplete, failed, different-revision or
different-digest completion; or a checkout changed during composition), it exits
nonzero with a descriptive message and writes no new provenance record.
Re-running it on identical inputs
yields a byte-identical record with no timestamps or machine paths.

`status: complete` means the test report is terminal, not that its tests
passed. The command accepts that report only after validating its counts and
requiring positive passed and zero failed counts. The retained test evidence's
source stamp binds it to the observed checkout revision, but does not contain
the full canonical-gate verdict. A passing stamped report can also come from
`make coverage`. Composition therefore also requires the repository completion
record described below. That record describes repository command success; it
is not an authenticated Faktorial acceptance receipt, review approval,
deployment or publication. The operator must still connect the accepted
canonical quality session to the released revision before publication. The
provenance command does not run quality or supply that acceptance evidence.

### Full repository quality completion

Only `make quality` / `make.cmd quality` publishes
`repository-quality.completion.json` alongside the retained test report. Before
Git observation or any phase (including dependency preparation), it removes
stale completion and temporary completion files. It observes the full checkout
revision, runs strict TypeScript, the production build, static-route checks,
visual-asset checks and one Vitest session, validates the retained test report,
and observes Git again. Any failed phase, unavailable Git or changed revision
prevents completion. Successful publication uses a temporary file and atomic
rename; failed publication removes temporary output.

The `repository-quality-completion.v1` JSON contains `status: complete`,
`source_revision`, the SHA-256 of the exact retained test-evidence bytes as
`test_evidence_sha256`, and the ordered successful `phases`: `typecheck`,
`production-build`, `static-routes`, `visual-assets`, `tests`. `make coverage`
clears completion before starting; standalone build never creates it. Replacing
the test report with different bytes invalidates an older completion even when
its revision and counts are unchanged. Keep the evidence directory outside
`dist/` and Git; the quality lifecycle rejects an evidence directory inside
`dist/`. Commit observation does not attest to the absence of uncommitted edits
during quality; release composition separately requires a clean checkout.

The additive `quality_completion` field in `release-provenance.v1` retains the
SHA-256 `digest` of the raw completion bytes and its `schema`, `status`,
`source_revision`, `test_evidence_sha256` and `phases`. Existing provenance
fields, test envelope/payload schemas and publication placeholders are
unchanged. Consumers that ignore additive fields remain compatible; release
composition itself rejects older evidence lacking completion. Fixed key order
and no timestamps or machine paths keep identical inputs byte-identical.

If either retained file is missing, invalid or mismatched, rerun full canonical
quality on the intended revision (Faktorial agents request native verification),
retain both files with its acceptance identity, and retry composition. Do not
hand-edit completion, copy a test-only report into a release record or relabel
old evidence. Neither coverage nor rebuilding alone repairs missing completion.

### Retained test evidence contract and recovery

The `vitest-tests` producer retains the `quality-evidence.v1` envelope and
`test-results.v1` payload. Its additive top-level `source_revision` field is
the lowercase full Git commit SHA (40 characters for SHA-1 repositories or
64 for SHA-256 repositories). `scripts/make.js` observes `HEAD^{commit}` in
the actual repository root before Vitest starts, after removing stale report
and evidence files. The writer observes Git again before atomic publication,
validates the full SHA, and rejects a changed session revision. Neither an
environment variable nor a supplied revision label can replace this observation.
Unavailable Git or malformed identity aborts production without publishing
replacement evidence or reusing a prior identity. This is commit identity,
not an attestation that uncommitted source was absent during the test session.

Release composition requires this field and compares it with the clean artifact
checkout revision. The deterministic `release-provenance.v1` record retains it
as `quality_evidence.source_revision`, alongside the SHA-256 digest of the exact
raw evidence bytes and the original counts. Existing envelope and payload
schema identifiers remain unchanged; older evidence consumers may ignore the
additive field, but release composition rejects legacy unstamped documents.

For missing, malformed, different-revision, or legacy unstamped evidence,
regenerate evidence through canonical `make quality` on the intended release
checkout (Faktorial agents request native verification). Keep its evidence
directory with that revision's acceptance record, then retry composition.
Do not repair evidence by inserting a SHA manually, relabel evidence from
another revision, or mistake a successful provenance command for full-gate
acceptance. Runtime reports and provenance records stay outside Git.

Optional positional arguments override the defaults:
`node scripts/write-release-provenance.mjs [dist-root] [manifest-path]
[record-path]`. The manifest and record paths must be written outside the
`dist/` root; `artifacts/` is ignored by Git, so the record is an operator
retained or published artifact, never committed source.

The record's `publication` field stays a placeholder (`deployment_id`,
`timestamp`, and `publisher` all `null`). Publication identity remains an
operator-recorded host fact: fill those fields in from the hosting owner's
records after publishing. The command never invents them.

The manual steps below remain the underlying contract and the way to recover
when the composed command reports a precondition failure.

## 1. Connect an accepted revision to an artifact

1. Check out the exact commit the quality gate accepted (`git checkout
   <full-sha>`) and confirm `git status` is clean.
2. Install the locked dependencies with `make workspace` (macOS/Linux) or
   `make.cmd workspace` (Windows). Node.js 24 or newer is required.
3. Build the artifact with `make build` / `make.cmd build`. This type-checks,
   runs the Vite production build into `dist/`, emits the physical subpage
   `index.html` files (ADR 0004), and asserts that every declared route
   artifact and page visual exists before it succeeds.
4. Never publish a leftover `dist/` from an unrelated working state. A stale
   folder may not match the accepted revision. Either capture `dist/`
   directly from the accepted `make quality` session — it builds and
   route-validates the same artifact in one session — or rebuild from the
   accepted commit as above, and record that artifact's checksum manifest as
   the artifact identity with
   `node scripts/write-artifact-manifest.mjs dist artifacts/release.manifest.json`
   (see [Recording the artifact checksum manifest](#recording-the-artifact-checksum-manifest)).

Steps 2–4 compose into the single command
`node scripts/write-release-provenance.mjs`, which additionally verifies the
manifest and records the joined provenance; see
[Release provenance](#release-provenance). The individual steps above remain
the underlying contract.

Faktorial task agents do not run quality themselves; they request verification
and Faktorial's canonical gate executes `make quality`. Human operators run the
commands above themselves. The acceptance requirement is the same gate either
way; do not bypass it to publish.

### Recording the artifact checksum manifest

The artifact identity is a deterministic manifest produced by two Node.js 24
standard-library commands. Run both from the repository root against an
already built tree; they never build, typecheck, test, publish, touch the
network, or read credentials, and they work identically on Windows, macOS, and
Linux:

```sh
node scripts/write-artifact-manifest.mjs dist artifacts/release.manifest.json
node scripts/verify-artifact-manifest.mjs dist artifacts/release.manifest.json
```

`artifacts/` is ignored by Git: release manifests are operator records kept
outside the repository, never committed source. The generator refuses to
write the manifest inside the artifact root.

Checksum semantics:

- Every regular file under the artifact root is hashed with SHA-256 over its
  raw bytes: the root `index.html`, every nested subpage `index.html`, hashed
  `/assets/` bundles, self-hosted fonts, page visuals, and the logo. The tree
  itself is the inventory; no route list is copied into the manifest.
- Entries are recorded under normalized root-relative paths with `/`
  separators, sorted, and serialized as stable JSON without timestamps,
  absolute machine paths, or host facts. The same byte-for-byte tree always
  produces a byte-for-byte identical manifest on any platform.
- Generation rejects missing, empty, or non-directory roots and refuses
  symlinks anywhere in the tree. Verification re-walks the tree under the same
  rules and fails, listing every missing, added, and byte-changed file. It
  also rejects malformed manifests: invalid JSON, an unsupported schema or
  hash algorithm, duplicate paths, escaping or non-normalized paths, and
  digests that are not 64 lowercase hexadecimal characters.

Boundary: a matching checksum manifest establishes artifact integrity only —
that two trees contain identical bytes. It does not establish accepted
quality (the quality identity above), publisher identity (the publication
identity above), or live activation (whether the host is currently serving
those bytes; check that with the post-publication requests in section 3).
Verify the built tree before publication, and verify a retained artifact
again with `node scripts/verify-artifact-manifest.mjs <artifact-root>
<manifest-path>` before using it as a rollback candidate.

## 2. Publish

Publish the complete `dist/` tree using the actual hosting owner's supported
procedure. Replace the whole artifact; do not merge a new `dist/` over an old
one, because removed hashed files from the previous release would otherwise
linger or go missing inconsistently.

The complete tree is the deployment contract. Per ADR 0004 every declared
subpage route is emitted as a physical `index.html` inside its route directory
alongside all hashed bundles, fonts, and page visuals, and the deployment
contract does not assume host rewrite rules. A root-only upload — publishing
just the root `index.html` or only the `assets/` folder — leaves direct
subpage URLs such as `/tjanster/` returning 404 even though in-browser
navigation from the home page still appears to work.

## 3. Post-publication checks

Verify the live site with direct requests, not only by clicking through the
home page:

- **Declared routes.** For every route declared in `src/data/siteContent.ts`
  (`routes[].href`, for example `/tjanster/` and `/kontakt/`), request the
  published URL directly and expect HTTP 200 with HTML. ADR 0004 ships each
  subpage as a physical `index.html` inside its route directory; the deployment
  contract does not assume host rewrite rules, so any missing route file shows
  up as a direct-request 404 even though client-side navigation from the home
  page still works.
- **Page visuals.** Request at least the `visual.assetPath` for each published
  route (for example `/page-visuals/svard-entreprenad-home.svg`) and the photo
  and logo files under `public/page-visuals/` that the routes reference. Expect
  HTTP 200.
- **Hashed bundles and fonts.** From the live HTML of a subpage, request the
  hashed JavaScript and CSS bundle names under `/assets/` that the page
  references, plus one bundled webfont file (the site self-hosts variable
  fonts, emitted with hashed names into `dist/assets/`). Expect HTTP 200.

Record the check results together with the publication identity.

**The contact form is not a release check.** Per ADR 0006 the `/kontakt/` form
hands off to the visitor's mail client through a `mailto:` action, so a
submission proves nothing about inquiry delivery. Never use production form
submissions as a release or rollback acceptance signal.

## Rollback

Rollback means republishing a previously accepted artifact through the same
host-supported procedure, then rechecking it like a new release.

Prerequisites:

- A previously accepted artifact is still available. Today that can only be an
  artifact someone retained deliberately outside the host, because the host's
  own retention capability is unknown.
- The artifact's provenance is recorded: source revision, accepted quality
  identity, and checksum manifest, with the restored tree rechecked using
  `node scripts/verify-artifact-manifest.mjs <artifact-root> <manifest-path>`
  before republishing.
- Working publication access exists (currently an unknown).

Procedure:

1. Select the most recent artifact whose provenance shows it was accepted by
   the quality gate and whose post-publication checks passed when it was
   released. Never restore an artifact without provenance; an unverifiable
   memory of "what was live before" is not a rollback candidate.
2. Republish that artifact completely, using the same supported procedure and
   the same whole-artifact replacement as a forward release.
3. Rerun the full [post-publication checks](#3-post-publication-checks)
   against the restored release: every declared route by direct URL, page
   visuals, and hashed bundles and fonts.
4. Record a new publication identity that references the restored artifact's
   identity and the rollback reason.

What cannot be promised until the host, access, and retention facts are known:
how far back a rollback can reach, whether the host can serve a prior artifact
at all, and how quickly restoration completes. These stay open operational
facts; fill them in here once a hosting owner is chosen.
