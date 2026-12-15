import { defineConfig } from "void/config";

export default defineConfig({
  worker: { compatibility_date: "2026-12-14" },
  cloudflare: {
    name: "uwu-ee",
    workers_dev: true,
    routes: [
      { pattern: "uwu.ee/*", zone_name: "uwu.ee" },
      { pattern: "www.uwu.ee/*", zone_name: "uwu.ee" },
    ],
    assets: { html_handling: "none" },
  },
  routing: {
    alwaysUseHttps: true,
    redirects: {
      "https://www.uwu.ee/*": { to: "https://uwu.ee/:splat", status: 307 },
    },
    rewrites: { "/": "/index.html" },
    headers: {
      "/*": [
        "Strict-Transport-Security: max-age=63072000",
        "Cache-Control: public, max-age=0, must-revalidate",
        "Access-Control-Allow-Origin: *",
      ],
    },
  },
});
