// @vitest-environment node
import { createHash } from "node:crypto";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

import { ARTIFACT_MANIFEST_SCHEMA } from "./artifact-manifest.mjs";
import { runQualityLifecycle } from "./quality-lifecycle.mjs";
import {
  QUALITY_EVIDENCE_FILENAME,
  QUALITY_COMPLETION_FILENAME,
  RELEASE_PROVENANCE_SCHEMA,
  composeReleaseProvenance,
  resolveQualityEvidenceDirectory,
  serializeReleaseProvenance,
} from "./release-provenance.mjs";

const REVISION = "e5f6a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8";
const REPO_ROOT = path.resolve("repo");
const DIST_ROOT = path.join(REPO_ROOT, "dist");
const MANIFEST_PATH = path.join(REPO_ROOT, "artifacts", "release.manifest.json");
const RECORD_PATH = path.join(REPO_ROOT, "artifacts", "release-provenance.json");
const EVIDENCE_DIRECTORY = path.join(REPO_ROOT, ".faktorial", "quality");
const EVIDENCE_PATH = path.join(EVIDENCE_DIRECTORY, QUALITY_EVIDENCE_FILENAME);
const COMPLETION_PATH = path.join(EVIDENCE_DIRECTORY, QUALITY_COMPLETION_FILENAME);

const INDEX_BYTES = Buffer.from("<html>index</html>", "utf8");
const BUNDLE_BYTES = Buffer.from("console.log(\"app\");\n", "utf8");
const FONT_BYTES = Buffer.from([0x00, 0x01, 0x02, 0xfe, 0xff, 0x7f, 0x80]);

const DIST_FILES = {
  "index.html": INDEX_BYTES,
  "assets/index-B1oM8pQ2.js": BUNDLE_BYTES,
  "assets/inter-latin-wght.woff2": FONT_BYTES,
  "tjanster/index.html": INDEX_BYTES,
  "tjanster/kontakt/index.html": BUNDLE_BYTES,
};

const ACCEPTED_COUNTS = { total: 4, passed: 4, failed: 0, skipped: 0 };

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

function expectedManifestText() {
  const files = Object.keys(DIST_FILES)
    .sort()
    .map((relativePath) => ({ path: relativePath, sha256: sha256(DIST_FILES[relativePath]) }));
  return `${JSON.stringify({ schema: ARTIFACT_MANIFEST_SCHEMA, algorithm: "sha256", files }, null, 2)}\n`;
}

function qualityEvidenceBytes(overrides = {}) {
  return Buffer.from(
    `${JSON.stringify(
      {
        schema_version: "quality-evidence.v1",
        producer_id: "vitest-tests",
        kind: "test-results",
        payload_schema: "test-results.v1",
        status: "complete",
        source_revision: "e5f6a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8",
        payload: { counts: { ...ACCEPTED_COUNTS }, failures: [], observations: [] },
        ...overrides,
      },
      null,
      2,
    )}\n`,
    "utf8",
  );
}

function completionBytes(evidenceBytes = qualityEvidenceBytes(), overrides = {}) {
  return Buffer.from(`${JSON.stringify({
    schema: "repository-quality-completion.v1",
    status: "complete",
    source_revision: JSON.parse(evidenceBytes).source_revision,
    test_evidence_sha256: sha256(evidenceBytes),
    phases: ["typecheck", "production-build", "static-routes", "visual-assets", "tests"],
    ...overrides,
  }, null, 2)}\n`);
}

function expectedRecord({ manifestText = expectedManifestText(), evidenceBytes = qualityEvidenceBytes() } = {}) {
  return {
    schema: RELEASE_PROVENANCE_SCHEMA,
    source_revision: REVISION,
    artifact_manifest: {
      path: "artifacts/release.manifest.json",
      sha256: sha256(manifestText),
    },
    quality_evidence: {
      digest: sha256(evidenceBytes),
      schema_version: "quality-evidence.v1",
      producer_id: "vitest-tests",
      status: "complete",
      source_revision: REVISION,
      counts: { ...ACCEPTED_COUNTS },
    },
    quality_completion: {
      digest: sha256(completionBytes(evidenceBytes)),
      ...JSON.parse(completionBytes(evidenceBytes)),
    },
    publication: { deployment_id: null, timestamp: null, publisher: null },
  };
}

function enoent(filePath) {
  return Object.assign(new Error(`ENOENT: no such file or directory, ${filePath}`), { code: "ENOENT" });
}

function memoryFileSystem({
  distFiles = DIST_FILES,
  evidenceBytes = qualityEvidenceBytes(),
  evidenceState = "present",
  completionState = "present",
  completion = undefined,
  mutatedAfterFirstRead = null,
} = {}) {
  const files = new Map();
  const directories = new Set([DIST_ROOT]);
  const children = new Map([[DIST_ROOT, []]]);

  for (const [relativePath, content] of Object.entries(distFiles)) {
    const segments = relativePath.split("/");
    let current = DIST_ROOT;
    for (const segment of segments.slice(0, -1)) {
      const siblings = children.get(current) ?? [];
      if (!siblings.includes(segment)) siblings.push(segment);
      children.set(current, siblings);
      current = path.join(current, segment);
      directories.add(current);
    }
    const name = segments[segments.length - 1];
    const siblings = children.get(current) ?? [];
    siblings.push(name);
    children.set(current, siblings);
    files.set(path.join(current, name), content);
  }

  const readCounts = new Map();

  return {
    lstat: vi.fn(async (filePath) => {
      if (filePath === DIST_ROOT) return { isSymbolicLink: () => false, isDirectory: () => true };
      throw enoent(filePath);
    }),
    readdir: vi.fn(async (directoryPath) => {
      const siblings = children.get(directoryPath);
      if (siblings === undefined) throw enoent(directoryPath);
      return siblings.map((name) => ({
        name,
        isSymbolicLink: () => false,
        isDirectory: () => directories.has(path.join(directoryPath, name)),
        isFile: () => files.has(path.join(directoryPath, name)),
      }));
    }),
    readFile: vi.fn(async (filePath) => {
      if (filePath === COMPLETION_PATH) {
        if (completionState === "missing") throw enoent(filePath);
        return completion ?? completionBytes(evidenceBytes);
      }
      if (filePath === EVIDENCE_PATH) {
        if (evidenceState === "missing") throw enoent(filePath);
        return evidenceBytes;
      }
      const content = files.get(filePath);
      if (content === undefined) throw enoent(filePath);
      const reads = (readCounts.get(filePath) ?? 0) + 1;
      readCounts.set(filePath, reads);
      if (mutatedAfterFirstRead && reads > 1 && filePath === mutatedAfterFirstRead.path) {
        return mutatedAfterFirstRead.bytes;
      }
      return content;
    }),
  };
}

function gitExecutor({ revision = `${REVISION}\n`, status = "" } = {}) {
  return {
    revParseHead: vi.fn(async () => revision),
    statusPorcelain: vi.fn(async () => status),
  };
}

function compose(options = {}) {
  const { git = gitExecutor(), runBuild = vi.fn(async () => {}), fs = {}, ...composeOptions } = options;
  return composeReleaseProvenance({
    root: REPO_ROOT,
    distRoot: DIST_ROOT,
    manifestPath: MANIFEST_PATH,
    recordPath: RECORD_PATH,
    evidenceDirectory: EVIDENCE_DIRECTORY,
    git,
    runBuild,
    ...memoryFileSystem(fs),
    ...composeOptions,
  });
}

describe("composeReleaseProvenance", () => {
  it("joins the clean revision, verified manifest identity, and accepted quality evidence into one record", async () => {
    const git = gitExecutor();
    const runBuild = vi.fn(async () => {});
    const fs = memoryFileSystem();
    const retained = new Map();
    await runQualityLifecycle({
      root: REPO_ROOT,
      directory: EVIDENCE_DIRECTORY,
      observeRevision: async () => REVISION,
      phases: Object.fromEntries(
        ["typecheck", "production-build", "static-routes", "visual-assets", "tests"].map(
          (phase) => [phase, async () => {
            if (phase === "tests") retained.set(EVIDENCE_PATH, qualityEvidenceBytes());
          }],
        ),
      ),
      fs: {
        rm: async (file) => { retained.delete(file); },
        mkdir: async () => {},
        readFile: async (file) => retained.get(file),
        writeFile: async (file, bytes) => { retained.set(file, Buffer.from(bytes)); },
        rename: async (from, to) => { retained.set(to, retained.get(from)); retained.delete(from); },
      },
    });
    const { manifestBytes, record } = await composeReleaseProvenance({
      root: REPO_ROOT,
      distRoot: DIST_ROOT,
      manifestPath: MANIFEST_PATH,
      recordPath: RECORD_PATH,
      evidenceDirectory: EVIDENCE_DIRECTORY,
      git,
      runBuild,
      ...fs,
      readFile: async (file) => {
        if (file === EVIDENCE_PATH || file === COMPLETION_PATH) {
          if (!retained.has(file)) throw enoent(file);
          return retained.get(file);
        }
        return fs.readFile(file);
      },
    });

    expect(record).toEqual(expectedRecord());
    expect(manifestBytes).toBe(expectedManifestText());
  });

  it("accepts passed tests with skips and retains the exact evidence digest and counts", async () => {
    const counts = { total: 5, passed: 3, failed: 0, skipped: 2 };
    const evidenceBytes = qualityEvidenceBytes({ payload: { counts, failures: [], observations: [] } });
    const { record } = await compose({ fs: { evidenceBytes } });

    expect(record.quality_evidence).toEqual({
      digest: sha256(evidenceBytes),
      schema_version: "quality-evidence.v1",
      producer_id: "vitest-tests",
      status: "complete",
      source_revision: REVISION,
      counts,
    });
  });

  it("composes byte-identical records across independent runs", async () => {
    const first = await compose();
    const second = await compose();

    expect(serializeReleaseProvenance(second.record)).toBe(serializeReleaseProvenance(first.record));
    expect(serializeReleaseProvenance(first.record)).toBe(`${JSON.stringify(expectedRecord(), null, 2)}\n`);
  });

  it("records the manifest identity with a normalized repository-relative path", async () => {
    const nestedManifest = path.join(REPO_ROOT, "artifacts", "sub", "release.manifest.json");
    const { record } = await compose({ manifestPath: nestedManifest });

    expect(record.artifact_manifest.path).toBe("artifacts/sub/release.manifest.json");
  });
});

describe("composeReleaseProvenance fail-closed preconditions", () => {
  it("rejects passing test-only or coverage evidence without full quality completion", async () => {
    await expect(compose({ fs: { completionState: "missing" } })).rejects.toThrow(/quality completion is missing/);
  });

  it.each([
    ["malformed JSON", Buffer.from("{broken"), /not valid JSON/],
    ["non-object", Buffer.from("null"), /successful complete quality lifecycle/],
    ["unsupported schema", completionBytes(undefined, { schema: "unknown" }), /successful complete quality lifecycle/],
    ["failed", completionBytes(undefined, { status: "failed" }), /successful complete quality lifecycle/],
    ["incomplete", completionBytes(undefined, { phases: ["tests"] }), /successful complete quality lifecycle/],
    ["repeated phase", completionBytes(undefined, { phases: ["tests", "tests", "tests", "tests", "tests"] }), /successful complete quality lifecycle/],
    ["missing revision", completionBytes(undefined, { source_revision: undefined }), /source revision/],
    ["different revision", completionBytes(undefined, { source_revision: "a".repeat(40) }), /source revision/],
    ["missing digest", completionBytes(undefined, { test_evidence_sha256: undefined }), /digest does not match/],
    ["different digest", completionBytes(undefined, { test_evidence_sha256: "0".repeat(64) }), /digest does not match/],
  ])("rejects %s completion without a composition result", async (_label, completion, message) => {
    await expect(compose({ fs: { completion } })).rejects.toThrow(message);
  });

  it("rejects replacement test bytes even when their revision and counts are unchanged", async () => {
    const original = qualityEvidenceBytes();
    const evidenceBytes = Buffer.concat([original, Buffer.from("\n")]);
    await expect(compose({ fs: { evidenceBytes, completion: completionBytes(original) } })).rejects.toThrow(
      /digest does not match/,
    );
  });

  it("rejects checkout changes during the artifact rebuild", async () => {
    const git = gitExecutor();
    await expect(compose({ git, runBuild: async () => {
      git.revParseHead.mockResolvedValue("a".repeat(40));
    } })).rejects.toThrow(/revision changed during release composition/);
  });

  it("rejects passing evidence observed on a different full checkout revision", async () => {
    const evidenceBytes = qualityEvidenceBytes({ source_revision: "1234567890abcdef1234567890abcdef12345678" });
    await expect(compose({ fs: { evidenceBytes } })).rejects.toThrow(
      /source revision "1234567890abcdef1234567890abcdef12345678" does not match checkout revision/,
    );
  });

  it.each([undefined, null, "", "e5f6a1b", "g".repeat(40), "A".repeat(40), "a".repeat(41), 123])(
    "rejects missing or malformed evidence source_revision %s", async (source_revision) => {
      await expect(compose({ fs: { evidenceBytes: qualityEvidenceBytes({ source_revision }) } })).rejects.toThrow(
        /Quality evidence source_revision must be a full hexadecimal commit SHA/,
      );
    },
  );

  it("accepts matching full SHA-256 revisions and retains the evidence identity", async () => {
    const evidenceBytes = qualityEvidenceBytes({ source_revision: "ab".repeat(32) });
    const { record } = await compose({ git: gitExecutor({ revision: "ab".repeat(32) }), fs: { evidenceBytes } });
    expect(record.source_revision).toBe("ab".repeat(32));
    expect(JSON.parse(serializeReleaseProvenance(record)).quality_evidence.source_revision).toBe("ab".repeat(32));
    expect(record.quality_evidence.digest).toBe(sha256(evidenceBytes));
  });

  it("refuses a dirty working tree before building", async () => {
    const runBuild = vi.fn(async () => {});
    await expect(
      compose({ git: gitExecutor({ status: " M src/main.ts\n" }), runBuild }),
    ).rejects.toThrow(/dirty/);
    expect(runBuild).not.toHaveBeenCalled();
  });

  it("refuses a missing or truncated git revision before building", async () => {
    for (const revision of ["", "abc123", `${REVISION}zz`]) {
      await expect(compose({ git: gitExecutor({ revision }) })).rejects.toThrow(
        /full hexadecimal commit SHA/,
      );
    }
  });

  it("refuses to compose when the build fails", async () => {
    const runBuild = vi.fn(async () => {
      throw new Error("Build failed (exit 2).");
    });
    await expect(compose({ runBuild })).rejects.toThrow("Build failed (exit 2).");
  });

  it("refuses to compose when the manifest no longer matches the artifact tree", async () => {
    await expect(
      compose({
        fs: {
          mutatedAfterFirstRead: {
            path: path.join(DIST_ROOT, "index.html"),
            bytes: Buffer.from("<html>changed</html>", "utf8"),
          },
        },
      }),
    ).rejects.toThrow(/Artifact manifest verification failed/);
  });

  it("refuses an artifact tree with no regular files", async () => {
    await expect(compose({ fs: { distFiles: {} } })).rejects.toThrow(/contains no regular files/);
  });

  it("refuses to compose without retained quality evidence", async () => {
    await expect(compose({ fs: { evidenceState: "missing" } })).rejects.toThrow(
      /Accepted quality evidence is missing/,
    );
  });

  it("refuses malformed quality evidence JSON", async () => {
    await expect(compose({ fs: { evidenceBytes: Buffer.from("{not json", "utf8") } })).rejects.toThrow(
      /is not valid JSON/,
    );
    await expect(compose({ fs: { evidenceBytes: Buffer.from("[]", "utf8") } })).rejects.toThrow(
      /must be a JSON object/,
    );
  });

  it("refuses quality evidence that is not an accepted complete session", async () => {
    await expect(
      compose({ fs: { evidenceBytes: qualityEvidenceBytes({ status: "partial" }) } }),
    ).rejects.toThrow(/is not an accepted complete quality session/);
    await expect(
      compose({ fs: { evidenceBytes: qualityEvidenceBytes({ schema_version: "quality-evidence.v2" }) } }),
    ).rejects.toThrow(/Unsupported quality evidence schema/);
    await expect(
      compose({ fs: { evidenceBytes: qualityEvidenceBytes({ producer_id: "other-producer" }) } }),
    ).rejects.toThrow(/Unsupported quality evidence producer/);
  });

  it("refuses quality evidence with malformed or inconsistent counts", async () => {
    const inconsistent = qualityEvidenceBytes({
      payload: { counts: { total: 5, passed: 4, failed: 0, skipped: 0 }, failures: [], observations: [] },
    });
    const negative = qualityEvidenceBytes({
      payload: { counts: { total: 4, passed: 4, failed: 0, skipped: -1 }, failures: [], observations: [] },
    });
    const fractional = qualityEvidenceBytes({
      payload: { counts: { total: 4.5, passed: 4.5, failed: 0, skipped: 0 }, failures: [], observations: [] },
    });

    await expect(compose({ fs: { evidenceBytes: inconsistent } })).rejects.toThrow(
      /total must equal passed \+ failed \+ skipped/,
    );
    await expect(compose({ fs: { evidenceBytes: negative } })).rejects.toThrow(
      /must be a non-negative integer/,
    );
    await expect(compose({ fs: { evidenceBytes: fractional } })).rejects.toThrow(
      /must be a non-negative integer/,
    );
  });

  it.each([
    ["mixed passing and failing", { total: 5, passed: 3, failed: 1, skipped: 1 }],
    ["all-failed", { total: 2, passed: 0, failed: 2, skipped: 0 }],
  ])("rejects a complete %s report without a composition result", async (_label, counts) => {
    const evidenceBytes = qualityEvidenceBytes({ payload: { counts, failures: [], observations: [] } });

    await expect(compose({ fs: { evidenceBytes } })).rejects.toThrow(/failed tests.*requires zero failures/);
  });

  it.each([
    ["empty", { total: 0, passed: 0, failed: 0, skipped: 0 }],
    ["all-skipped", { total: 3, passed: 0, failed: 0, skipped: 3 }],
  ])("rejects a complete %s report without a composition result", async (_label, counts) => {
    const evidenceBytes = qualityEvidenceBytes({ payload: { counts, failures: [], observations: [] } });

    await expect(compose({ fs: { evidenceBytes } })).rejects.toThrow(/requires at least one passed test/);
  });

  it("refuses record and manifest paths inside the artifact root and colliding paths", async () => {
    await expect(compose({ recordPath: path.join(DIST_ROOT, "release-provenance.json") })).rejects.toThrow(
      /must be written outside the artifact root/,
    );
    await expect(compose({ manifestPath: path.join(DIST_ROOT, "release.manifest.json") })).rejects.toThrow(
      /must be written outside the artifact root/,
    );
    await expect(compose({ recordPath: MANIFEST_PATH })).rejects.toThrow(/must be different files/);
  });
});

describe("resolveQualityEvidenceDirectory", () => {
  it("defaults to .faktorial/quality under the repository root", () => {
    expect(resolveQualityEvidenceDirectory(REPO_ROOT, {})).toBe(path.join(REPO_ROOT, ".faktorial", "quality"));
  });

  it("honors FAKTORIAL_QUALITY_EVIDENCE_DIR exactly like the quality writer", () => {
    expect(resolveQualityEvidenceDirectory(REPO_ROOT, { FAKTORIAL_QUALITY_EVIDENCE_DIR: "retained-evidence" })).toBe(
      path.resolve(REPO_ROOT, "retained-evidence"),
    );
  });

  it("rejects an empty repository root", () => {
    expect(() => resolveQualityEvidenceDirectory("", {})).toThrow(
      "Repository root must be a non-empty directory path.",
    );
  });
});

describe("serializeReleaseProvenance", () => {
  it("is canonical regardless of record key insertion order", () => {
    const record = expectedRecord();
    const shuffled = {
      publication: record.publication,
      quality_evidence: record.quality_evidence,
      quality_completion: record.quality_completion,
      artifact_manifest: record.artifact_manifest,
      source_revision: record.source_revision,
      schema: record.schema,
    };

    expect(serializeReleaseProvenance(shuffled)).toBe(serializeReleaseProvenance(record));
  });

  it("contains no timestamps or machine paths", async () => {
    const { record } = await compose({ manifestPath: MANIFEST_PATH });
    const text = serializeReleaseProvenance(record);

    expect(text).not.toMatch(/\d{4}-\d{2}-\d{2}T/);
    expect(text).not.toContain(REPO_ROOT);
    expect(text).not.toMatch(/[A-Za-z]:\\/);
  });

  it("rejects non-object records and unsupported schemas", () => {
    expect(() => serializeReleaseProvenance(null)).toThrow("Release provenance record must be a JSON object.");
    expect(() =>
      serializeReleaseProvenance({ ...expectedRecord(), schema: "release-provenance.v2" }),
    ).toThrow(/Unsupported release provenance schema/);
  });
});
