import postcss from "postcss";
import tailwindcss from "tailwindcss";

import tailwindConfig from "../tailwind.config";

function normalize(css: string): string {
  return css.replace(/\s+/g, " ").trim();
}

async function compileUtilities(classCandidates: string): Promise<string> {
  const result = await postcss([
    tailwindcss({
      ...tailwindConfig,
      // This fixture owns text-color mapping, not unrelated Tailwind utilities.
      corePlugins: ["textColor"],
      content: [{ raw: classCandidates, extension: "html" }],
    }),
  ]).process("@tailwind utilities;", { from: undefined });

  return result.css;
}

describe("tailwind primary hover utility", () => {
  let css: string;

  beforeAll(async () => {
    css = await compileUtilities("hover:text-primary-hover text-primary");
  });

  it("generates the read-more hover utility from the AA-pinned --primary-hover token", () => {
    expect(normalize(css)).toContain(`.hover\\:text-primary-hover:hover { color: hsl(var(--primary-hover)) }`);
  });

  it("generates the resting read-more utility from the AA-pinned --primary token", () => {
    expect(normalize(css)).toContain(`.text-primary { color: hsl(var(--primary)) }`);
  });
});
