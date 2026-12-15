# uwu.ee

uwu.ee is an anonymous email forwarding landing page: a CRT screen with a custom ASCII envelope.

## Stack

- Vite 8 and TypeScript 7
- Plain CSS for scanlines, flicker, bloom, and curvature
- Bun 1.4.5, pinned by `packageManager`

## Setup

Install the pinned dependency graph and start the local server:

```bash
bun install --frozen-lockfile
bun run dev
```

Open <http://localhost:5173>.

## Verification

```bash
bun run format:check
bun run lint
bun run typecheck
bun run test
bun run build
```

Optionally audit the locked dependency graph with `bun audit`.

## Page contract

The page is a no-scroll viewport with hidden overflow. Check viewport behavior and guard against accidental horizontal clipping rather than requiring a literal zero-overflow document. Keep the custom ASCII envelope, CRT overlays, and the caption `Anonymous email forwarding service`. Do not add a shell prompt, invite gating, or background video.

## Deployment

Cloudflare Workers Builds watches `master` for the `uwu-ee` Worker. The build command is `bun install --frozen-lockfile && bun run build` with `SKIP_DEPENDENCY_INSTALL=true`. The deploy command is `bun run deploy`. It publishes the existing `dist` through [Void's direct Cloudflare target](https://void.cloud/reference/cli/deploy) using the Workers Builds token. Branch previews are off.

`void.config.ts` keeps HTTP upgrades (308), redirects HTTPS `www` to the apex (307), and serves both `/` and `/index.html`. Missing assets must return 404. After a release, check both hosts and compare the HTML, JS and CSS with `dist`.

The two proxied web CNAMEs retain their Vercel target for rollback. To restore the previous site, switch only the `uwu.ee` and `www.uwu.ee` CNAMEs to DNS only and verify both hosts over HTTPS. Leave email records alone. `vercel.json` disables new Git deployments so the previous release stays available.
