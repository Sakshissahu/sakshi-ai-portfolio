import { readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const dist = resolve(root, "dist");
const indexPath = resolve(dist, "index.html");

let html = await readFile(indexPath, "utf8");

const cssMatch = html.match(/<link rel="stylesheet" crossorigin href="([^"]+)">/);
const scriptMatch = html.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/);

if (!cssMatch || !scriptMatch) {
  throw new Error("Expected Vite CSS and JavaScript assets were not found in dist/index.html.");
}

const toDistPath = (assetPath) =>
  resolve(dist, assetPath.replace(/^\.\//, "").replace(/^\//, ""));
const css = await readFile(toDistPath(cssMatch[1]), "utf8");
const javascript = await readFile(toDistPath(scriptMatch[1]), "utf8");

html = html
  .replace(cssMatch[0], `<style>${css}</style>`)
  .replace(scriptMatch[0], `<script type="module">${javascript}<\/script>`);

const workerSource = `const html = ${JSON.stringify(html)};

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname !== "/" && url.pathname !== "/index.html") {
      return new Response("Not found", { status: 404 });
    }

    return new Response(html, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=300",
        "x-content-type-options": "nosniff",
        "referrer-policy": "strict-origin-when-cross-origin",
        "content-security-policy": "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; base-uri 'self'; form-action 'self'",
      },
    });
  },
};
`;

await mkdir(resolve(dist, "server"), { recursive: true });
await mkdir(resolve(dist, ".openai"), { recursive: true });
await writeFile(resolve(dist, "server", "index.js"), workerSource, "utf8");
await writeFile(
  resolve(dist, ".openai", "hosting.json"),
  await readFile(resolve(root, ".openai", "hosting.json"), "utf8"),
  "utf8",
);

console.log("Prepared the private-hosting server bundle.");
