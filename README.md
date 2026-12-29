# TokenPocket Onchain Holiday Transfer Playbook

**Interactive Multi-Chain Fee Simulator & Step-by-Step Guide for Solana Token Gas, EVM/TRON Alternative Gas (EIP-7702), Zero-Gas Free Transfers (2/day), and TRON Daily Subsidy**

Built for the **TokenPocket Holiday Creator Challenge** (`#TokenPocket #StablecoinWallet`).

- **Live Interactive Web Playbook**: https://houzhongyu.github.io/tokenpocket-transfer-playbook/
- **Zero-Dependency Pure ESM**: Fact-checked against official TokenPocket documentation and verified with automated `node:test` unit tests.

---

## All 3 Core Transfer Features Covered

1. **Solana Network Fee Payments**: Shows how to select supported stablecoins (`USDT` or `USDC`) under `Network Fee / Pay With` on the Solana transfer screen, review the exact live fee due before confirming, and use the 2 daily Gas-Free transfer slots on eligible `USDT`/`USDC` sends.
2. **Alternative Network Fee Payments on EVM & TRON**: Covers **Ethereum, BNB Chain, Base, Polygon, Arbitrum, and TRON** — explaining EIP-7702 smart account upgrades for EVM transfers/swaps/cross-chain and demonstrating TRON TRC20 transfers paying fees directly with **`USDT` or `USDD`**.
3. **Free Transfers (2/day) & TRON Daily Subsidy**: Details eligible same-network Zero-Gas tokens across **BNB Chain (`USDT`, `USDC`, `USD1`, `U`)**, **Solana (`USDT`, `USDC`)**, **Polygon (`USDT`, `USDC`, `DAI`)**, **Ethereum (`EURC`)**, and **Base (`EURC`, `USDC`)**, plus the global first-come, first-served **TRON Daily Subsidy** claim flow (`Transfer -> Subsidy -> Claim`, saving up to 100% on Bandwidth/Energy fees).

---

## Visual Walkthrough

### 1. Solana Token Gas Selection (`Pay With USDT / USDC`)
![Solana Token Gas Payment](./screenshots/01-solana-token-fee.png)

### 2. EVM & TRON Alternative Fee Payment (`TRON USDT / USDD`)
![TRON USDT/USDD Alternative Gas](./screenshots/02-evm-tron-alt-gas.png)

### 3. Zero-Gas 7-Network Matrix & TRON Daily Subsidy
![Zero-Gas Matrix & TRON Subsidy](./screenshots/03-zero-gas-tron-subsidy.png)

---

## Official TokenPocket References

- TokenPocket Official Website: https://www.tokenpocket.pro/
- Stablecoin Gas Payment Guide: https://www.tokenpocket.pro/en/blog/how-to-use-stablecoin-gas-payment-service
- Zero-Gas Stablecoin Transfers Guide: https://www.tokenpocket.pro/en/blog/how-to-use-zero-gas-stablecoin-transfers-service
- TRON Daily Transfer Subsidy Guide: https://www.tokenpocket.pro/en/blog/how-to-claim-tron-transfer-subsidy

> **Security Note**: Always verify live supported tokens, quotas, and fees inside the official TokenPocket App downloaded from `www.tokenpocket.pro`. Never expose recovery/mnemonic phrases or private keys in screenshots or videos.

---

## Running Locally & Unit Tests

```bash
node --test tests/playbook-engine.test.mjs
python3 -m http.server 8095
```

## License

MIT License — see [LICENSE](./LICENSE).
