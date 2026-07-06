import { copyFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = join(process.cwd(), "dist", "client");

// GitHub Pages serves 404.html for unknown paths — reuse the app shell for client-side routing.
copyFileSync(join(outDir, "index.html"), join(outDir, "404.html"));

// Disable Jekyll processing on GitHub Pages.
writeFileSync(join(outDir, ".nojekyll"), "");

console.log("[gh-pages] Created 404.html and .nojekyll in dist/client");
