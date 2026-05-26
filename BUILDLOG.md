# TempoRaid Build Log

## Nightshift Build 096

- Product: TempoRaid
- Repository: `nightshift-096-temporaid`
- Package/service: `temporaid096`
- Live domain: `https://temporaid096.colmena.dev`
- Public repo: `https://github.com/obrera/nightshift-096-temporaid`
- Build date: `2026-05-26`
- One-sentence product: TempoRaid is a dark-mode Solana game combat-rotation builder where players arrange timed skill cards on a raid timeline, simulate boss phases, generate first-party JSON/SVG metadata, connect a Solana wallet, and mint the finished rotation as a wallet-signed MPL Core devnet asset.

## Implementation Notes

- UI minting is client-side and wallet signed with `@wallet-ui/react`, `@solana/kit`, and `getCreateV1Instruction` from `@obrera/mpl-core-kit-lib/generated`.
- The connected wallet is fee payer, asset owner, and update authority.
- The Hono/Bun server only serves the built frontend, health, metadata JSON, and SVG media. It does not mint.
- The proof script mirrors the same MPL Core create path with the local Alice signer when RPC and funds are available.

## Timestamped Run Log

| Time (UTC) | Entry |
| --- | --- |
| 2026-05-26 01:10 | Inspected create-seed Bun React Vite Solana kit scaffold and Nightshift 095 MPL Core reference. |
| 2026-05-26 01:12 | Added TempoRaid combat model, deterministic simulation, validation, metadata query encoding, and SVG rendering helpers. |
| 2026-05-26 01:16 | Replaced starter index route with TempoRaid feature UI split across feature, data-access, ui, and util folders. |
| 2026-05-26 01:20 | Added connected-wallet MPL Core devnet mint hook and verifier hook. |
| 2026-05-26 01:22 | Added Hono/Bun server routes, Dockerfile, docker-compose, README, and proof mint script. |
| 2026-05-26 01:25 | Ran `bun install`; online install was blocked by network, then `bun install --offline --ignore-scripts` passed. The normal `prepare` hook could not write `.git/hooks/pre-push` because hooks are read-only in this environment. |
| 2026-05-26 01:28 | Ran `bun run lint:fix`, `bun run check-types`, and `bun run build`; all passed. |
| 2026-05-26 01:30 | Attempted `bun run start` on ports 3000, 3001, 3196, and 43196. Bun reported `EADDRINUSE` for each, and `ss` could not inspect sockets due `Operation not permitted`. |
| 2026-05-26 01:31 | Verified Hono route handlers directly with `app.fetch`: `/health`, `/api/metadata/temporaid.json`, and `/media/temporaid.svg` returned 200. |
| 2026-05-26 01:33 | GitHub CLI auth is invalid for account `obrera`; GitHub app access does not include `obrera`, so repo creation, collaborator mutation, push, and Dokploy deployment are blocked until auth is restored. |
| 2026-05-26 01:35 | Attempted to stage the requested commit; Git could not create `.git/index.lock` because repository metadata is read-only in this workspace. |
| 2026-05-26 01:36 | Attempted required collaborator command; `gh api` could not connect to `api.github.com` in this environment. |
| 2026-05-26 01:37 | Ran deploy-skill detection; it detected port 3000 and existing Docker files. Deploy command stopped with `No git remote found`. |
| 2026-05-26 01:20 | Host-level finish run passed `bun run lint:fix`, `bun run check-types`, and `bun run build`. |
| 2026-05-26 01:20 | Scanned source outside `node_modules` and `dist` for `@solana/web3.js`, `@solana/wallet-adapter-react`, and `Buffer`; no matches found. |
| 2026-05-26 01:20 | Verified Hono `app.fetch` routes for `/`, `/health`, `/api/metadata/temporaid.json`, and `/media/temporaid.svg`; all returned 200. |
| 2026-05-26 01:20 | Bound a local Bun server on `127.0.0.1:43196`; `/` and `/health` returned 200, then the server was stopped. |
| 2026-05-26 01:27 | First Dokploy build failed because Docker dependency install ran the `prepare` hook and the runtime image does not include `git`; updated Dockerfile to use `bun install --frozen-lockfile --ignore-scripts`. |

## Verification

- `bun run lint:fix`: passed.
- `bun run check-types`: passed.
- `bun run build`: passed.
- Forbidden stack scan: passed with no matches for `@solana/web3.js`, `@solana/wallet-adapter-react`, or `Buffer` outside `node_modules` and `dist`.
- Direct route verification: Hono `app.fetch` returned 200 for `/`, `/health`, `/api/metadata/temporaid.json`, and `/media/temporaid.svg`.
- Local socket verification: Bun server bound on `127.0.0.1:43196`; `/` and `/health` returned 200, then the server was stopped.
- Dokploy deployment: initial Docker build blocker fixed by disabling lifecycle scripts during container dependency installation.
