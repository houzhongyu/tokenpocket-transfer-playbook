import test from "node:test";
import assert from "node:assert/strict";
import { NETWORKS, evaluateTransferPlan, exportPlaybookSummary } from "../engine/playbook-engine.mjs";

test("catalog covers all 7 required networks (Solana, 5 EVM chains, TRON)", () => {
  const ids = new Set(NETWORKS.map((n) => n.id));
  for (const req of ["solana", "ethereum", "bnb", "base", "polygon", "arbitrum", "tron"]) {
    assert.ok(ids.has(req), `Missing required network: ${req}`);
  }
});

test("Solana USDT transfer qualifies for Zero-Gas when quota remains and falls back to stablecoin gas after 2/2", () => {
  const free = evaluateTransferPlan({ networkId: "solana", token: "USDT", freeQuotaUsedToday: 0 });
  assert.equal(free.mode, "ZERO_GAS");
  assert.equal(free.freeRemaining, 2);
  assert.equal(free.displayedFee, "Gas-Free / 0");

  const paid = evaluateTransferPlan({ networkId: "solana", token: "USDT", freeQuotaUsedToday: 2, preferredAltFeeToken: "USDC" });
  assert.equal(paid.mode, "STABLECOIN_GAS");
  assert.equal(paid.altFeeToken, "USDC");
  assert.ok(paid.headline.includes("USDC"));
});

test("TRON TRC20-USDT highlights Daily Subsidy when available and USDT/USDD alt gas when depleted", () => {
  const sub = evaluateTransferPlan({ networkId: "tron", token: "USDT", tronSubsidyAvailable: true });
  assert.equal(sub.mode, "TRON_SUBSIDY");
  assert.ok(sub.steps.some((s) => s.includes("Subsidy") && s.includes("Claim")));

  const alt = evaluateTransferPlan({ networkId: "tron", token: "USDT", tronSubsidyAvailable: false, preferredAltFeeToken: "USDD" });
  assert.equal(alt.mode, "STABLECOIN_GAS");
  assert.equal(alt.altFeeToken, "USDD");
  assert.ok(alt.headline.includes("USDD"));
});

test("Zero-Gas token rules match official docs for Ethereum (EURC only), Base (EURC/USDC), BNB (USDT/USDC/USD1/U), Polygon (USDT/USDC/DAI)", () => {
  assert.equal(evaluateTransferPlan({ networkId: "ethereum", token: "EURC", freeQuotaUsedToday: 0 }).mode, "ZERO_GAS");
  assert.equal(evaluateTransferPlan({ networkId: "ethereum", token: "USDT", freeQuotaUsedToday: 0 }).mode, "STABLECOIN_GAS");
  assert.equal(evaluateTransferPlan({ networkId: "base", token: "USDC", freeQuotaUsedToday: 0 }).mode, "ZERO_GAS");
  assert.equal(evaluateTransferPlan({ networkId: "bnb", token: "USD1", freeQuotaUsedToday: 0 }).mode, "ZERO_GAS");
  assert.equal(evaluateTransferPlan({ networkId: "polygon", token: "DAI", freeQuotaUsedToday: 0 }).mode, "ZERO_GAS");
  assert.equal(evaluateTransferPlan({ networkId: "arbitrum", token: "USDT", freeQuotaUsedToday: 0 }).mode, "STABLECOIN_GAS");
});

test("Swap/Cross-chain mode disables Zero-Gas and enables EIP-7702 guidance on EVM chains", () => {
  const swap = evaluateTransferPlan({ networkId: "bnb", token: "USDT", actionType: "swap_cross_chain", freeQuotaUsedToday: 0 });
  assert.equal(swap.mode, "STABLECOIN_GAS_SWAP");
  assert.equal(swap.zeroGasEligible, false);
  assert.ok(swap.explanation.includes("EIP-7702"));
});

test("exportPlaybookSummary outputs official guide links and security checklist", () => {
  const plan = evaluateTransferPlan({ networkId: "solana", token: "USDC", freeQuotaUsedToday: 1 });
  const md = exportPlaybookSummary(plan);
  assert.ok(md.includes("TokenPocket Transfer Playbook"));
  assert.ok(md.includes("how-to-claim-tron-transfer-subsidy"));
  assert.ok(md.includes("mnemonic recovery phrase"));
});
