import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react/pure";
import { afterAll, afterEach, beforeAll } from "vitest";

// Setup files run for every suite, even when the single fork reuses modules.
// RTL's import-time hooks run only for the first suite in that worker.
afterEach(cleanup);

const actEnvironment = globalThis as typeof globalThis & {
  IS_REACT_ACT_ENVIRONMENT?: boolean;
};
let previousActEnvironment: boolean | undefined;

beforeAll(() => {
  previousActEnvironment = actEnvironment.IS_REACT_ACT_ENVIRONMENT;
  actEnvironment.IS_REACT_ACT_ENVIRONMENT = true;
});

afterAll(() => {
  actEnvironment.IS_REACT_ACT_ENVIRONMENT = previousActEnvironment;
});
