# TOTZ: GROWN — Project Source of Truth

Last updated: 2026-10-31
Project owner workspace: aitchrif/TOTZ
Status: PLANNING / PRE-LAUNCH — This record distinguishes confirmed direction from proposals. Do not treat it as an allowlist or executed snapshot.

## 2026-12-05 — Ghost Quest pilot

- The public riddle lives at `/forge/ghost` and is linked from FORGE and GROWN. Solving it opens the Genesis holder claim form.
- The quest verifies wallet control with a signed message and checks current ownership of the selected TOTZ Genesis NFT on Robinhood Chain. Each wallet can save one off-chain badge and download a framed PNG featuring that NFT.
- Badges can be restored after signing in again. The quest does not modify staking balances, GROWN application records, or mint allocations.

## 2026-12-04 — Community Free Mint GTD applications

- The homepage links to the single public GROWN application page at `/grown`. The older `/grown-gtd` and `/grown-giveaway` links redirect to it. The old giveaway page was retired and its historical records were preserved.
- Each application includes the applicant's X username and a signed wallet address. Applications are stored privately in `public.totz_grown_gtd_applications`, one row per wallet, with server submission time.
- The form collects applications for team review. GTD spot counts, selection rules, dates and the final allowlist require a separate decision. Existing holder allocations are handled separately.
- Applicants open the Like and Repost links to the official GTD post, then confirm each step to unlock the form. This is self-confirmation for the team to review. Registration is open with both actions linked to the [official X post](https://x.com/WeAreTOTZ/status/2128904405260910844).

## LATEST OVERRIDING OWNER DECISION — 2026-10-31: OPENSea HOLDER MINT, NOT AIRDROP
- **TOTZ: GROWN total target supply: 2,222 NFT**; owner selected as final collection policy direction, pending contract deployment and reconciliation of previous public promises.
- **Distribution mode changed:** **eligible users mint themselves on an OpenSea Drop page**, NOT a direct project-sponsored airdrop. Previous DIRECT_AIRDROP_NO_HOLDER_MINT_PLAN.md is SUPERSEDED and is historical only.
- **TOTZ Genesis eligibility preserved:** announced tiers 1=>1, 2–4=>2, 5–9=>4, 10–14=>6, 15–24=>8, 25–49=>10, 50+=>15; Top 10 at official snapshot earn +20 extra, max **35 from Genesis allocation**.
- **WIF Outlaws:** Top 100 holder wallets by WIF NFT quantity at final snapshot, **1 guaranteed free mint per qualified wallet**. Rankings, tie-breaks and snapshot time not confirmed. Previous all-WIF guarantee publicly stated: change must be explained clearly and prior promises handled.
- **Provisional budget ONLY:** 2,029 Genesis mints from user-uploaded 766-wallet CSV + 100 WIF GTD = 2,129; 93 remaining. CSV totals 4,009 TOTZ against contract supply 4,000 (+9 error); numbers NOT final.
- **OpenSea official documentation:** presale/allowlists support per-wallet customized free mint caps via CSV (no headers or duplicate addresses); allowlist is additive across phases unless carefully limited. Holders may still pay chain ETH GAS despite 0 ETH NFT sale price.
- **Critical platform constraint:** self-service OpenSea Studio Drops REQUIRE A NON-REMOVABLE PUBLIC SALE STAGE per OpenSea support (https://support.opensea.io/en/articles/8867049-prepare-your-drop-schedule). This conflicts with the original NO PUBLIC MINT policy; do not deploy/claim a strictly allowlist-only OpenSea Studio Drop is possible without confirming alternate compatible setup. OpenSea supports Robinhood Chain trading/collections, but this does NOT independently prove Studio Drop creation is available on Robinhood Chain; verify in creator UI.
- **Announcement language:** 'holders mint through OpenSea; FREE mint price, network gas applies; mint date/link to follow after technical setup.' Never say 'automatically airdropped', 'no mint needed' or 'no gas'.
- Source: https://support.opensea.io/en/articles/8867054-define-your-allowlists and https://support.opensea.io/en/articles/8867082-which-blockchains-are-compatible-with-opensea .
- Updated draft: ANNOUNCEMENT_2222_FINAL_DRAFT_2026-10-31.md. No actual launch, deploy or announcement sent.



## LATEST DESIGN DECISION — 2026-10-31
- **Owner-selected target supply: 2,345 GROWN NFTs**; supersedes 3,333 for current PLANNING. Previous publicly announced 6,666; not yet updated onchain or publicly.
- Keep Genesis holder tiers and +20 bonus per Top 10 intact, up to 35 Genesis Free mints to an eligible wallet.
- Owner proposed *not* guaranteeing a free GROWN to every WIF Outlaws wallet; limited WIF FCFS / lottery concept. **WIF allocation number and eligibility are not yet approved.** Prior public WIF free entitlement must be transparently addressed before such a change.
- TOTZ CSV preliminary 2,029 allocation, but CSV totals 4,009 NFTs vs onchain 4,000: NEEDS RECONCILIATION.
- Remaining against preliminary Genesis allocation: **316 GROWN** for all other categories. The previously discussed 1,011 guaranteed WIF allocations would overrun 2,345 by 695 NFTs combined with Genesis.
- See `SUPPLY_2345_DECISION_2026-10-31.md` for complete feasibility and example allocation. **Do not announce firm 2,345 supply or hard WIF allocations before auditing promises and data.**

## Project identity
- Original collection: TOTZ (4,000 NFTs), sometimes called TOTZ Genesis.
- Second collection: **TOTZ: GROWN**. Creative line: **"We were never going to stay kids forever."**
- GROWN should look like grown-up TOTZ, preserving recognizable original silhouette and clean NFT language; no mouth and avoid painterly contour changes when working with original TOTZ artwork.
- **NEW PROJECT OWNER DIRECTION (2026-10-22): target GROWN supply = 3,333 NFTs**, a 50% reduction from the **previous PUBLICLY announced 6,666** (2026-09-28). This is the preferred design target, **not yet a verified executable mint supply or a public amendment**; launch decision is subject to a complete entitlement audit and transparent update to holders.
- Earlier 5,555 and 4,444 supply planning proposals are superseded for design purposes. Never silently lower the publicly promised holder mint tiers or Top 10 +20 bonus to force the math to fit.
- **No Public Mint**: controlled holder, GTD and community phases to reduce bot exposure.
- Do not require original TOTZ NFTs to be burned to receive GROWN; do not claim blockchain mechanics are implemented until tested.

## Original holders / eligibility
- Prior holder count: approximately **769** wallets, historical not a live snapshot.
- Holder-first priority and guaranteed free allocation; one TOTZ holder should receive at least one, subject to final eligibility/snapshot rules.
- **IMPORTANT PUBLIC ANNOUNCEMENT (2026-09-28, pinned @WeAreTOTZ, screenshot shared 2026-10-22):** THIS IS THE ACTUAL ANNOUNCED POLICY and takes precedence over the hypothetical schedule incorrectly recorded earlier:
  | Original TOTZ held in wallet | Announced free GROWN mint entitlement |
  | --- | ---: |
  | 1 | 1 |
  | 2–4 | 2 |
  | 5–9 | 4 |
  | 10–14 | 6 |
  | 15–24 | 8 |
  | 25–49 | 10 |
  | 50+ | 15 |
- **TOP 10 GENESIS WALLETS AT OFFICIAL SNAPSHOT: each receives an ADDITIONAL 20 FREE GROWN as a holder bonus**, on top of its normal tier amount. Thus a 50+ wallet in Top 10 gets 35; a 25–49 wallet in Top 10 gets 30. This is an extra bonus, not a combined cap of 20.
- The pinned tweet stated **6,666** supply. Target **3,333** still requires a transparent supply change announcement and sufficient supply for all committed free claims. NO CONTRACT OR LIVE WEBSITE SUPPLY HAS BEEN CHANGED.
- Preserve older tiers as historical internal proposals only; they are NOT the announced terms.
- No final allocation CSV or confirmed on-chain snapshot is included in this document.

## HISTORICAL proposed supply budget (sums exactly to 5,555; NOT official announced supply)
| Bucket | NFTs | Status |
| --- | ---: | --- |
| Original TOTZ holder reserve | 3,000 | Planning allocation, not verified by snapshot |
| Community FREE GTD | 1,000 | Proposal |
| Community PAID GTD | 1,000 | Proposal |
| Giveaways | 100 | Proposal |
| Project/team reserve | 455 | Proposal |
| **TOTAL** | **5,555** | Proposed budget |

**Important:** This 5,555 budget is a non-final proposal and does NOT match the announced 6,666 supply. WIF Outlaws guaranteed free mints and founder honorary mint must be accounted for explicitly INSIDE the final selected supply and these buckets before launch. Do NOT silently add them on top of the above total, promise a subset without reserves, or count a wallet twice across pools without explicit stacking rules.

## WIF Outlaws
- Direction announced/discussed for GROWN: **1 FREE GROWN mint per eligible unique WIF Outlaws holder wallet**, independent of NFT quantity.
- Special honorary **1/1** made for the founder (referenced as @crypto_czar_eth); confirm how that 1/1 is represented in the contract and supply.
- Obtain an up-to-date, properly filtered snapshot and resolve overlaps with TOTZ holders before finalizing reserve.
- Do not confuse GROWN WIF eligibility with the later and separate PRINTERS mint/snapshots.

## Mint process
1. Snapshot / determine eligible original TOTZ holder wallets (and WIF wallets).
2. Original holder free mint phase with finalized tier limits.
3. Guaranteed whitelist phases: FREE_GTD and PAID_GTD as distinct classes.
4. Controlled community FCFS / collabs; **no open public mint**.
5. Giveaways and reserve as approved within total supply.

A wallet-collection flow for original holders was planned; avoid publishing wallet addresses in X replies. Exact start/close dates, prices, mint caps, and deployment addresses remain unset in this record.

## Artwork production
- Planned **18 body/skin variants**.
- Approximately **65 outfits** worked on.
- Glasses and hats designed as 3D-compatible distinct traits; hairstyles/hair layer pending at the latest art-focused checkpoint.
- **5 legendary** characters planned.
- Original baby TOTZ constraints: consistent proportions/outlines, no mouth, clean sharp artwork. Adult GROWN styling must be recognizably related.
- Art pipeline, layer naming, current assets and metadata counts require an asset inventory; numbers above are design checkpoints, not a verified generated collection.

## Ecosystem / token (not automatically shipped with GROWN)
- Potential **$TOTZ** token and RobinWifHat Launchpad were explored.
- Genesis → GROWN, activation, FORGE/GROWTH/rewards concepts require separate technical definition and verification; launchpad alone does not implement them.
- Avoid announcing burn-to-activate, guaranteed yields, staking, or a token launch as live without approved contracts, funding and tests.

## Decisions pending before public final announcement
1. Verify the owner-preferred 3,333 supply can cover committed free mints, then publish a clear correction of the previously announced 6,666 before changing the mint contract/website.
2. Use publicly announced 15–24 => 8, 25–49 => 10, 50+ => 15 and Top 10 => +20 bonus; verify promised rules operationally.
3. Run a **fresh actual TOTZ holder snapshot** and simulate allocation vs 3,000 reserve.
4. Obtain WIF Outlaws snapshot and reserve the guaranteed free allocations; define wallet overlap and 1/1 founder treatment.
5. Replace the 5,555 draft budget with a verified exact 3,333 allocation preserving all commitments, or flag 3,333 as infeasible.
6. Decide precise mint phase timing, FREE_GTD/PAID_GTD counts, paid mint price, community FCFS caps, and rules for unclaimed supply.
7. Finish traits/rarities/art/metadata and test generated collection.
8. Audit contract and wallet checker before announcing final eligibility.

## Project boundaries
**TOTZ: GROWN is not RECEIPTS or PRINTERS.** Do not copy PRINTERS 6,000 supply, RCPTS token fuel thresholds, RECEIPTS delisting requirements, or PRINTERS holder formulas into TOTZ: GROWN.

## Record integrity
Compiled from the user's prior planning conversations and discussions through 2026-10-21. Historic proposals are labeled accordingly; this file is a living project record, **not** an authoritative proof of deployment or finalized allocation.

## Current holder audit status (2026-10-22)
- OpenSea collection holders page showed **765 unique owners**, a changeable live page indicator; this is NOT a frozen snapshot.
- Current visible top 25 holder balances total 1,297 original TOTZ, for a **provisional 472 FREE GROWN** under announced tiers, **including +200 Top 10 bonus**.
- Remaining 740 wallets were not individually retrievable from the source page at the time of review; full network-wide free allocation total is **NOT verified**.
- See HOLDER_ALLOCATION_CHECK_2026-10-22.md for visible top 25 and caveats. Snapshot controls final eligibility.

## Owner decision — 2026-10-22: 3,333 target supply
- Project owner explicitly requested reducing TOTZ: GROWN to **3,333**.
- **Priority order for allocation accounting:** (1) announced TOTZ Genesis holder tier rights and +20 for Top 10; (2) announced WIF Outlaws 1 free per qualifying wallet; (3) any previously promised team/partner/giveaway rights including founder 1/1; (4) uncommitted FREE_GTD, PAID_GTD, FCFS and optional project reserve only from remaining capacity.
- **No new fixed pool budgets are approved** because a complete current TOTZ and WIF snapshot is unavailable.
- Conditional arithmetic: if WIF wallets = 992 (old rough indicator) and giveaways = 100, only **2,241** GROWN remain for ALL TOTZ holder claims, founder 1/1, GTD, community, paid, and team. TOTZ alone may exceed 2,241 depending on actual distribution.
- The 2026-10-22 conditional theoretical estimate for TOTZ free claims was 1,867–2,767 under fixed 765-owner / 4,000-supply / visible Top 25 assumptions; it does **not** replace a snapshot.
- Proposed procedure: obtain complete snapshots, calculate every entitlement and overlap/stacking rule, reserve committed claims first, decide the GTD/paid remainder, and only then lock contract supply and announce the reduced supply.
- If promised entitlements alone exceed 3,333, do not arbitrarily cap an already announced guarantee: raise supply or obtain a legitimate explicit community-approved rule revision first.
- Detailed feasibility record: `TOTZ-GROWN/SUPPLY_3333_DECISION_2026-10-22.md`.

## 2026-10-31 — Owner confirms 3,333 and Genesis-first allocation principle
- User explicitly **reaffirmed 3,333** after exploring 2,222. **2,222 rejected** because the original TOTZ Genesis holders must receive materially better benefits than WIF Outlaws.
- **Keep the publicly announced TOTZ holder tiers unchanged**, plus +20 to each top-10 wallet; WIF Outlaws eligible wallets get 1 free each.
- Latest TOTZ holder CSV audit conditionally yields **2,029** free GROWN for **766** rows; the CSV balances total **4,009** while on-chain original TOTZ supply is **4,000**. This needs reconciliation before final mint snapshot.
- WIF claim budget currently provisionally **1,011** eligible holder wallets (not verified by complete same-block export).
- Conditional combined commitment: 2,029 + 1,011 = **3,040**. Conditional unallocated: 3,333 - 3,040 = **293**, which must include any giveaways, partners, honorary, paid/free GTD, team reserve; it is NOT a confirmed final remainder.
- 3,333 is the **chosen planning supply**; a live contract cap, final allowlist, and announcement replacing the previously public 6,666 supply are **pending** source verification and budget audit. Do not call them complete.
- Historical 2,222 reduction scenario rejected. See `SUPPLY_2222_FEASIBILITY_2026-10-31.md` for historical rationale.

## 2026-10-31 — LATEST OWNER DIRECTION (supersedes the 2,345 planning option)
- Preferred GROWN supply **2,222 NFT** (not yet deployed, not yet publicly announced as amended from previously published 6,666).
- **Genesis-first:** keep publicly promised 1/2/4/6/8/10/15 tiers and Top 10 +20 (maximum 35 GROWN from Genesis entitlement alone).
- **WIF Outlaws:** propose guaranteed (GTD) **1 free GROWN to each of Top 100 WIF holder wallets** ranked by NFT count at official block. Not automatic GTD for all WIF holders; ranking tie rule and handling overlapping wallets remain to finalize.
- Uploaded TOTZ holder CSV: 766 rows, 4,009 NFTs summed vs onchain 4,000 — mismatch must be resolved. Under CSV the Genesis entitlement is **2,029** including Top 10 +200.
- **Provisional 2,222 budget:** Genesis 2,029 + Top100 WIF 100 = **2,129**, leaving **93** for all other committed benefits, giveaways and reserve. **NOT a verified final allocation.**
- Earlier broad WIF Outlaws free mint promise and earlier 6,666 supply announcement require a clear public explanation and appropriate handling of prior promises before changing terms.
- Reference: `SUPPLY_2222_TOP100_WIF_PROPOSAL_2026-10-31.md`.

## 2026-10-31 — Final owner-approved announcement POLICY (NOT POSTED)
The owner explicitly confirmed that the **2,222 total supply / Genesis unchanged announced tiers / WIF Outlaws Top 100 GTD** plan is the final communication direction for TOTZ: GROWN.
- Public announcement **draft approved as direction**; no X/Discord post was sent automatically.
- Preserve Genesis tier mints and Top 10 +20 each (Genesis cap 35).
- Give Top 100 qualifying WIF Outlaws holder wallets 1 free GROWN each at a future specified snapshot; ranking metric and tie handling must be announced and verified before snapshot.
- Previously published supply **6,666** and prior *all WIF holders free* statement conflict with the new policy. Public post must transparently call these changes out; final policy choice does not mean prior promises are already resolved.
- Actual Genesis allocation of **2,029** is from an unreconciled 766-row CSV with 4,009 original TOTZ vs 4,000 onchain. The budget of **93 remaining** is therefore CONDITIONAL and should not be published as guaranteed.
- Owner preference for **project-funded direct NFT airdrop** rather than holder-initiated mint continues; no contract or airdrop has been deployed or run.
- Latest communication text: `ANNOUNCEMENT_2222_FINAL_DRAFT_2026-10-31.md`.
