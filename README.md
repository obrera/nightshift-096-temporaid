# TempoRaid 096

TempoRaid is a dark-mode Solana game combat-rotation builder where players arrange timed skill cards on a raid timeline, simulate boss phases, generate first-party JSON/SVG metadata, connect a Solana wallet, and mint the finished rotation as a wallet-signed MPL Core devnet asset.

## Nightshift Metadata

- Build: `096`
- Product: `TempoRaid`
- Repository: `nightshift-096-temporaid`
- Package/service: `temporaid096`
- Live domain: `https://temporaid096.colmena.dev`
- Public repo: `https://github.com/obrera/nightshift-096-temporaid`
- Network: Solana devnet
- Minting: client-side wallet signed with `@wallet-ui/react`, `@solana/kit`, and `@obrera/mpl-core-kit-lib`

## Features

- Combat timeline builder with hero discipline selection, six timed skill slots, cooldown/resource/phase validation, randomize, and reset.
- Deterministic raid simulator showing damage, shield, risk, combo windows, and readable event logs.
- Asset console with live SVG badge, NFT JSON metadata, hosted media/metadata URLs, and MPL Core verifier.
- Wallet-critical mint flow where the connected wallet is fee payer, owner, and update authority. The server does not mint and no destination wallet is pasted.

## Routes

- `/` - TempoRaid app
- `/health` - service health
- `/api/metadata/temporaid.json` - NFT metadata JSON
- `/media/temporaid.svg` - SVG media

## Development

```bash
bun install
bun run dev
bun run lint:fix
bun run check-types
bun run build
```

Serve the built app and API locally:

```bash
bun run build
PUBLIC_BASE_URL=http://localhost:3000 bun run start
```

Run the local proof mint path:

```bash
PROOF_BASE_URL=http://localhost:3000 bun run proof
```
