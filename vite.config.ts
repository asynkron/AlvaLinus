import react from "@vitejs/plugin-react";
import fs from "node:fs/promises";
import path from "node:path";
import type { Plugin, ResolvedConfig } from "vite";
import { defineConfig } from "vitest/config";

import { siteContent } from "./src/data/siteContent";
import {
  applyRouteDocumentMetadata,
  bundleFontPreloadHrefs,
  injectFontPreloadLinks,
  injectRouteHeroPreload,
  notFoundArtifactPath,
  notFoundPageMetadata,
  routeHeroPreloadHref,
  routeHeroPreloadImageSizes,
  routeHeroPreloadImageSrcSet,
  routePageMetadata,
  staticSubpageRoutes,
  stripHomeHeroPreload,
} from "./scripts/route-artifacts.mjs";

const staticRoutePages = staticSubpageRoutes(siteContent.routes).map((route) => ({
  href: route.href,
  metadata: routePageMetadata(route),
  heroPreloadHref: routeHeroPreloadHref(route),
  heroPreloadImageSrcSet: routeHeroPreloadImageSrcSet(route),
  heroPreloadImageSizes: routeHeroPreloadImageSizes(route),
}));

function emitStaticRoutePages(): Plugin {
  let outDir = "dist";

  return {
    name: "emit-static-route-pages",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        // The document shell contains no whitespace-sensitive body content.
        const collapsed = html.replace(/>\s+</g, "><").trim();

        return injectFontPreloadLinks(collapsed, bundleFontPreloadHrefs(ctx.bundle));
      },
    },
    configResolved(config: ResolvedConfig) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const sourceHtml = path.join(outDir, "index.html");
      const html = await fs.readFile(sourceHtml, "utf8");
      const notFoundHtml = stripHomeHeroPreload(applyRouteDocumentMetadata(html, notFoundPageMetadata()));

      await Promise.all([
        ...staticRoutePages.map(async (routePage) => {
          const routeDir = path.join(outDir, routePage.href.replace(/^\/+|\/+$/g, ""));
          const routeHtml = injectRouteHeroPreload(
            stripHomeHeroPreload(applyRouteDocumentMetadata(html, routePage.metadata)),
            routePage.heroPreloadHref,
            routePage.heroPreloadImageSrcSet,
            routePage.heroPreloadImageSizes,
          );

          await fs.mkdir(routeDir, { recursive: true });
          await fs.writeFile(path.join(routeDir, "index.html"), routeHtml);
        }),
        fs.writeFile(path.join(outDir, notFoundArtifactPath), notFoundHtml),
      ]);
    },
  };
}

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  plugins: [react(), emitStaticRoutePages()],
  test: {
    // Avoid child-process IPC startup failures observed with the forks pool.
    pool: "threads",
    // Serialize worker startup: two concurrent threads still timed out on the
    // shared Windows verifier before their test files could execute.
    maxWorkers: 1,
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    css: {
      include: [/\.css\?raw$/],
    },
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.test.*", "src/test/**", "src/vite-env.d.ts"],
      reporter: ["text", "json"],
      reportsDirectory: path.resolve(process.env.FAKTORIAL_COVERAGE_OUTPUT_DIR || "coverage", "coverage-native"),
    },
  },
});
