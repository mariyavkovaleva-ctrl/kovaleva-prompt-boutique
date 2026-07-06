// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages project sites live at https://<user>.github.io/<repo>/
// Set GITHUB_PAGES=true in CI, or override with VITE_BASE_PATH (e.g. "/Kovaleva-prompt-boutique/").
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "Kovaleva-prompt-boutique";
const githubPagesBase =
  process.env.VITE_BASE_PATH ??
  (process.env.GITHUB_PAGES === "true" ? `/${repoName}/` : "/");

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Static HTML for GitHub Pages (output: dist/client/). Off by default for Lovable deploys.
    prerender: {
      enabled: process.env.GITHUB_PAGES === "true",
      crawlLinks: true,
      autoStaticPathsDiscovery: true,
      failOnError: true,
    },
  },
  vite: {
    base: githubPagesBase,
  },
});
