# ORION Website

This website bundle is launch-ready static content for ORION Cat Coin.

## Files
- `index.html`: primary marketing/launch page
- `docs.html`: documentation overview page
- `start-here.html`: official links + anti-scam gateway
- `how-to-buy.html`: safe buy/sell walkthrough
- `contract-and-pools.html`: contract and liquidity verification page
- `anti-scam.html`: phishing/impersonation defense checklist
- `risk.html`: consolidated risk disclosure page
- `impact.html`: rescue impact and reporting structure page
- `styles.css`: shared styles for both pages
- `app.js`: menu, reveal animations, copy-contract helper, link wiring
- `config.js`: launch config (token contract, pool address, DEX link, LP lock proof)

## Local Preview
From `LAUNCH-KIT/03-Website`:

```bash
python3 -m http.server 4174
```

Then open:
- `http://127.0.0.1:4174/index.html`
- `http://127.0.0.1:4174/docs.html`
- `http://127.0.0.1:4174/start-here.html`
- `http://127.0.0.1:4174/how-to-buy.html`
- `http://127.0.0.1:4174/contract-and-pools.html`
- `http://127.0.0.1:4174/anti-scam.html`
- `http://127.0.0.1:4174/risk.html`
- `http://127.0.0.1:4174/impact.html`

## Before Publishing
1. Set `contractAddress` and `poolAddress` in `config.js` after deployment.
2. Replace `links.dex` and `links.lpLockProof` with live URLs.
3. Replace docs links with your hosted URLs if not serving from this repo structure.
4. Verify social handles in `config.js`.
5. Recheck risk text against your legal policy.

## GitHub + Vercel Deploy
Create a repo under the `orioncatcoin` org and push:

```bash
gh auth login
gh repo create orioncatcoin/orion-website --public --source . --remote origin --push
```

Then deploy to Vercel:

```bash
vercel login
vercel --prod
```

When prompted:
- Set scope/team to your ORION Vercel team.
- Keep project root as this folder (`LAUNCH-KIT/03-Website`).
- Build command: none
- Output directory: `.`
