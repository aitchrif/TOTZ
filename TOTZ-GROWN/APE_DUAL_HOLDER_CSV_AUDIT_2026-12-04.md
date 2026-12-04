# Dual Ape holder CSV audit — 2026-12-04

User requires at least one Suited Ape Society and one Mutant Broker Ape in the same wallet to qualify for one proposed GROWN GTD free mint.

Uploaded CSV audit (case-insensitive normalized addresses, positive integer balances):
- Suited Ape Society, 0xe638F58C87258eCE6C0edDc46F70327663635C69: 733 distinct wallets, balances sum to 2,232, which is 10 above the previously checked on-chain totalSupply of 2,222 at block 129,992,487. Not reconciled.
- Mutant Broker Apes, 0x9B2d9e8E87Ea0dbffffB467fdf09b1dDa56339Bd: 669 distinct wallets, balances sum to 2,222.
- Intersection: 616 distinct wallets; Suited only 117; Mutant only 53. No duplicate wallet addresses or invalid address formats found in the two files.
- This is a file-based preliminary intersection, NOT a verified common-block on-chain snapshot. Reconcile the Suited +10 imbalance and verify snapshot timing before freezing any allowlist.

Current provisional GROWN budget if entitlements stack across communities: Genesis 2,029 + WIF Outlaws 1,008 + dual Ape wallets 616 = 3,653. Current 3,333 target falls short by 320 before GTD applications, giveaways and reserves. Cross-group overlap and whether claims stack remain unverified; do not silently discard previously promised rights. Candidate higher caps: 3,666 (13 remaining), 3,777 (124), 3,888 (235), 4,000 (347). No supply change authorized in this turn. Raw wallet list delivered privately to user, not published in GitHub.