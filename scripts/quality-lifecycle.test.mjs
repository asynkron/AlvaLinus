// @vitest-environment node
import { createHash } from "node:crypto";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { clearQualityCompletion, runQualityLifecycle } from "./quality-lifecycle.mjs";

const ROOT = path.resolve("repo");
const DIRECTORY = path.join(ROOT, ".faktorial", "quality");
const DESTINATION = path.join(DIRECTORY, "repository-quality.completion.json");
const EVIDENCE = path.join(DIRECTORY, "vitest-tests.quality-evidence.json");
const REVISION = "a".repeat(40);
const PHASES = ["typecheck", "production-build", "static-routes", "visual-assets", "tests"];

function fixture({ failPhase, revision = REVISION, observeFailure, failPublication } = {}) {
  const files = new Map([[DESTINATION, Buffer.from("stale success")], [`${DESTINATION}.tmp`, Buffer.from("stale temporary")]]);
  const events = [];
  const evidence = Buffer.from(JSON.stringify({
    schema_version: "quality-evidence.v1",
    producer_id: "vitest-tests",
    status: "complete",
    source_revision: REVISION,
    payload: { counts: { total: 1, passed: 1, failed: 0, skipped: 0 } },
  }));
  let observations = 0;
  const options = {
    root: ROOT,
    directory: DIRECTORY,
    observeRevision: async () => {
      expect(files.has(DESTINATION)).toBe(false);
      expect(files.has(`${DESTINATION}.tmp`)).toBe(false);
      observations += 1;
      if (observations === observeFailure) throw new Error("Git unavailable");
      return observations === 1 ? REVISION : revision;
    },
    phases: Object.fromEntries(PHASES.map((phase) => [phase, async () => {
      events.push(phase);
      if (phase === failPhase) throw new Error(`${phase} failed`);
      if (phase === "tests") files.set(EVIDENCE, evidence);
    }])),
    fs: {
      rm: async (file) => { files.delete(file); },
      mkdir: async () => {},
      readFile: async (file) => {
        if (!files.has(file)) throw new Error("Evidence missing");
        return files.get(file);
      },
      writeFile: async (file, bytes) => {
        files.set(file, Buffer.from(bytes));
        if (failPublication === "write") throw new Error("Write failed");
      },
      rename: async (from, to) => {
        if (failPublication === "rename") throw new Error("Rename failed");
        files.set(to, files.get(from));
        files.delete(from);
      },
    },
  };
  return { files, events, evidence, options };
}

describe("repository quality lifecycle", () => {
  it("publishes only after all phases, with the full revision and exact test bytes", async () => {
    const { files, events, evidence, options } = fixture();
    await runQualityLifecycle(options);
    expect(events).toEqual(PHASES);
    expect(JSON.parse(files.get(DESTINATION))).toEqual({
      schema: "repository-quality-completion.v1",
      status: "complete",
      source_revision: REVISION,
      test_evidence_sha256: createHash("sha256").update(evidence).digest("hex"),
      phases: PHASES,
    });
    expect(files.has(`${DESTINATION}.tmp`)).toBe(false);
  });

  it.each(PHASES)("leaves no stale success after %s fails", async (failPhase) => {
    const { files, events, options } = fixture({ failPhase });
    await expect(runQualityLifecycle(options)).rejects.toThrow(`${failPhase} failed`);
    expect(files.has(DESTINATION)).toBe(false);
    expect(events).toEqual(PHASES.slice(0, PHASES.indexOf(failPhase) + 1));
  });

  it.each([
    ["initial Git failure", { observeFailure: 1 }, /Git unavailable/],
    ["final Git failure", { observeFailure: 2 }, /Git unavailable/],
    ["changed revision", { revision: "b".repeat(40) }, /revision changed/],
    ["write failure", { failPublication: "write" }, /Write failed/],
    ["rename failure", { failPublication: "rename" }, /Rename failed/],
  ])("leaves no completion after %s", async (_label, settings, message) => {
    const { files, options } = fixture(settings);
    await expect(runQualityLifecycle(options)).rejects.toThrow(message);
    expect(files.has(DESTINATION)).toBe(false);
    expect(files.has(`${DESTINATION}.tmp`)).toBe(false);
  });

  it("cannot certify a test phase that leaves evidence from another revision", async () => {
    const { files, options } = fixture();
    options.phases.tests = async () => files.set(EVIDENCE, Buffer.from(JSON.stringify({
      schema_version: "quality-evidence.v1", producer_id: "vitest-tests", status: "complete",
      source_revision: "b".repeat(40),
    })));
    await expect(runQualityLifecycle(options)).rejects.toThrow(/does not match checkout revision/);
    expect(files.has(DESTINATION)).toBe(false);
  });

  it("leaves no completion when the test phase produces no retained evidence", async () => {
    const { files, options } = fixture();
    options.phases.tests = async () => {};
    await expect(runQualityLifecycle(options)).rejects.toThrow("Evidence missing");
    expect(files.has(DESTINATION)).toBe(false);
  });

  it("refuses to retain quality evidence inside deployable dist", async () => {
    const { events, options } = fixture();
    options.directory = path.join(ROOT, "dist", "quality");
    await expect(runQualityLifecycle(options)).rejects.toThrow(/outside the artifact root/);
    expect(events).toEqual([]);
  });

  it("invalidates successful completion without needing the test bytes to change", async () => {
    const { files, options } = fixture();
    await runQualityLifecycle(options);
    await clearQualityCompletion(DIRECTORY, options.fs.rm);
    expect(files.has(DESTINATION)).toBe(false);
    expect(files.has(EVIDENCE)).toBe(true);
  });
});
