# ORION Website Content Pack
Prepared: February 23, 2026
Brand: ORION Cat Coin
Ticker: ORCAT
Prefix: $ORCAT

Use this file as the canonical copy source for all website pages.

---

## 1) Global Content Rules
- Always show brand as `ORION Cat Coin`.
- Always show ticker as `ORCAT` and prefix as `$ORCAT`.
- Do not publish trading instructions without the exact verified contract and pool links.
- Keep risk language visible on every page.

---

## 2) Home Page Copy

## Meta
- Title: `ORION Cat Coin | $ORCAT on Base`
- Description: `ORION Cat Coin combines meme culture, accountable on-chain operations, and playable Web3 utility through ORION Arcade and rescue governance.`
- OG Title: `ORION Cat Coin | $ORCAT`
- OG Description: `Fixed supply. Zero tax. Accountability-first design with game and governance utility.`

## Hero
- Eyebrow: `Brand: ORION | Ticker: ORCAT`
- H1: `Meme Culture. Accountable Execution.`
- Paragraph: `ORION Cat Coin is a community-first token stack on Base designed around transparent operations, disciplined launch controls, and utility through play.`
- CTA Primary: `Read Whitepaper`
- CTA Secondary: `Play ORION Arcade`
- CTA Tertiary: `Buy ORCAT`

## Difference Section
- Section kicker: `What Makes ORION Different`
- Section title: `Built For Visibility, Not Blind Trust`
- Card 1 title: `Proof-of-Cadence Accountability`
- Card 1 copy: `Treasury and rewards behavior can be tied to fresh transparency cadence so operations stay measurable over time.`
- Card 2 title: `Reliability Bond Layer`
- Card 2 copy: `Operator reliability is collateralized by a slashable bond model with explicit stale-behavior consequences.`
- Card 3 title: `Playable Utility`
- Card 3 copy: `ORION Arcade creates an active utility loop with score attestations, rewards controls, and seasonal progression mechanics.`

## Token Snapshot
- Contract label: `Token Contract`
- Card body: `Use only the verified contract address from this page and official pinned channels.`
- Distribution bullet 1: `Liquidity allocation for on-chain market depth`
- Distribution bullet 2: `Community rewards for growth and participation`
- Distribution bullet 3: `Treasury runway with cadence-aware policy`
- Distribution bullet 4: `Vested allocations with published schedules`

## Ecosystem Stack
- Protocol layer copy: `Core contracts for token, transparency beacon, treasury gating, governance, rewards, and reliability bond controls.`
- Game layer copy: `ORION Arcade adds replayable gameplay, attested leaderboard submissions, and reward claims with safety controls.`
- Impact layer copy: `Rescue governance routes donations to approved stray-cat aid recipients by transparent country allocation votes.`

## FAQ
- Q1: `Why is the ticker ORCAT instead of ORION?`
- A1: `ORION and ORN are already used across crypto listings. ORCAT reduces confusion while preserving ORION as the brand identity.`
- Q2: `Is ORION financial advice or guaranteed profit?`
- A2: `No. ORION is a speculative digital asset project. Every participant should do independent risk assessment.`
- Q3: `What must happen before launch?`
- A3: `External audit publication, role custody hardening, contract verification, and passing launch gates with public evidence.`
- Q4: `How can I avoid scam links?`
- A4: `Use only contract and pool links published on the official website and pinned channel messages. Ignore all DM support requests.`

## Footer Risk Line
`Risk Notice: Digital assets are volatile and can lose value. Never allocate funds you cannot afford to lose.`

---

## 3) Start Here Page Copy (`/start-here`)
## H1
`Start Here: Official ORION Links`

## Intro
`This page is the single source of truth for contract, pool, docs, and community links. If a link is not listed here, treat it as unverified.`

## Required blocks
- Verified token contract
- Primary DEX pool
- Chain ID and explorer link
- Docs hub
- How-to-buy guide
- Risk page
- Anti-scam checklist
- Official social links

## Warning callout
`Never trust DMs for wallet support. ORION team members do not ask for seed phrases, private keys, or remote access.`

---

## 4) Contract + Pool Page Copy (`/contract-and-pools`)
## H1
`Contract and Liquidity`

## Body
`Before trading, verify every character of the contract and pool address. Small address differences indicate counterfeit tokens.`

## Table labels
- `Network`
- `Token Symbol`
- `Token Contract`
- `Primary DEX`
- `Pool Address`
- `Explorer`
- `Liquidity Lock Proof`

## Safety steps
1. `Copy contract from this page only.`
2. `Open pool link from this page only.`
3. `Run a small test transaction before larger swaps.`

---

## 5) How To Buy Page Copy (`/how-to-buy`)
## H1
`How To Buy ORCAT Safely`

## Step flow
1. `Install a Base-compatible wallet (MetaMask, Rabby, Coinbase Wallet).`
2. `Switch to Base Mainnet (Chain ID 8453).`
3. `Fund wallet with ETH on Base for swap and gas.`
4. `Open official DEX link from ORION Start Here page.`
5. `Confirm token contract matches official contract exactly.`
6. `Swap ETH to ORCAT.`
7. `Confirm ORCAT token appears in your wallet.`

## Sell flow
1. `Return to the same official DEX pool link.`
2. `Swap ORCAT back to ETH (or desired pair).`
3. `Keep enough ETH for gas.`

---

## 6) Anti-Scam Page Copy (`/anti-scam`)
## H1
`Anti-Scam Checklist`

## Checklist
- `I used only links from ORION official website and pinned messages.`
- `I verified contract address character-by-character.`
- `I ignored all DM support messages.`
- `I did not sign unknown wallet approvals.`
- `I started with a small test transaction.`

## Emergency note
`If you suspect a phishing attempt, report it via security@orioncatcoin.com and post in official public support channels.`

---

## 7) Risk Page Copy (`/risk`)
## H1
`Risk Disclosure`

## Core disclosure
`ORCAT is a speculative digital asset. Market, liquidity, technical, regulatory, and operational risks can materially impact token value and user outcomes. Participation is optional and should be based on your own due diligence and legal context.`

## Risk bullets
- `Price volatility and rapid drawdowns`
- `Smart contract and infrastructure risk`
- `Liquidity and slippage risk`
- `Operational and execution risk`
- `Regulatory and jurisdictional risk`

---

## 8) Impact Page Copy (`/impact`)
## H1
`ORION Cat Rescue Impact`

## Intro
`ORION publishes rescue donation flows and allocation decisions through transparent reporting and on-chain transaction references where available.`

## Monthly report sections
- `Period`
- `Total donations received`
- `Countries funded`
- `Recipient split summary`
- `Evidence links (tx hashes, receipts, partner confirmations)`
- `Operational notes and next cycle priorities`

---

## 9) Link Wiring Checklist
Before go-live, replace placeholders in:
- `LAUNCH-KIT/03-Website/config.js`
  - `contractAddress`
  - `poolAddress`
  - `links.dex`
  - `links.lpLockProof`
  - `links.x`
  - `links.instagram`
  - `links.telegram`
  - `links.discord`
  - `links.whitepaper`
  - `links.factSheet`
  - `links.risk`

---

## 10) Publish Checklist
- [ ] `index.html` and `docs.html` deployed on production domain
- [ ] `config.js` contains live contract and pool links
- [ ] Start Here page published
- [ ] Contract + pool page published
- [ ] How-to-buy page published
- [ ] Anti-scam page published
- [ ] Risk page published
- [ ] Impact page published
- [ ] Pinned channel messages updated with same links
