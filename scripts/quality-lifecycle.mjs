import { createHash } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { assertManifestPathOutsideRoot } from "./artifact-manifest.mjs";
import { observeCheckoutRevision } from "./quality-evidence.mjs";
import {
  QUALITY_COMPLETION_FILENAME,
  QUALITY_COMPLETION_SCHEMA,
  QUALITY_EVIDENCE_FILENAME,
  QUALITY_PHASES,
  requireAcceptedQualityEvidence,
} from "./release-provenance.mjs";

// Clear before observing Git or starting any phase, including tool preparation.
export async function clearQualityCompletion(directory, remove = rm) {
  const destination = path.join(directory, QUALITY_COMPLETION_FILENAME);
  await remove(destination, { force: true });
  await remove(`${destination}.tmp`, { force: true });
}

// Only this owner publishes full-quality completion. All side effects are
// injectable so lifecycle failures can be exercised without processes or I/O.
export async function runQualityLifecycle({
  root,
  directory,
  phases,
  observeRevision = observeCheckoutRevision,
  fs = { mkdir, readFile, rename, rm, writeFile },
}) {
  await clearQualityCompletion(directory, fs.rm);
  assertManifestPathOutsideRoot(path.join(root, "dist"), directory);
  const revision = await observeRevision(root);
  for (const phase of QUALITY_PHASES) await phases[phase]();
  const evidenceBytes = await fs.readFile(path.join(directory, QUALITY_EVIDENCE_FILENAME));
  requireAcceptedQualityEvidence(evidenceBytes, revision);
  if (await observeRevision(root) !== revision) {
    throw new Error("Checkout source revision changed during repository quality; refusing completion.");
  }
  const destination = path.join(directory, QUALITY_COMPLETION_FILENAME);
  const temporary = `${destination}.tmp`;
  const completion = {
    schema: QUALITY_COMPLETION_SCHEMA,
    status: "complete",
    source_revision: revision,
    test_evidence_sha256: createHash("sha256").update(evidenceBytes).digest("hex"),
    phases: [...QUALITY_PHASES],
  };
  try {
    await fs.mkdir(directory, { recursive: true });
    await fs.writeFile(temporary, `${JSON.stringify(completion, null, 2)}\n`);
    await fs.rename(temporary, destination);
  } catch (error) {
    await clearQualityCompletion(directory, fs.rm);
    throw error;
  }
}
