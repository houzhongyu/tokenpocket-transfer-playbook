// Official TokenPocket multi-chain fee payment, Zero-Gas, and TRON Daily Subsidy reference dataset
// Fact-checked against official TokenPocket Blog guides (tokenpocket.pro/en/blog).

export const OFFICIAL_RESOURCES = {
  website: "https://www.tokenpocket.pro/",
  tronSubsidyGuide: "https://www.tokenpocket.pro/en/blog/how-to-claim-tron-transfer-subsidy",
  zeroGasGuide: "https://www.tokenpocket.pro/en/blog/how-to-use-zero-gas-stablecoin-transfers-service",
  stablecoinGasGuide: "https://www.tokenpocket.pro/en/blog/how-to-use-stablecoin-gas-payment-service",
};

/**
 * Verified 7-network catalog covered by TokenPocket's Stablecoin Gas Payment,
 * Zero-Gas Free Transfer (2/day), and TRON Daily Subsidy programs.
 */
export const NETWORKS = [
  {
    id: "solana",
    name: "Solana",
    short: "SOL",
    family: "SVM",
    nativeToken: "SOL",
    eip7702: false,
    supportsStablecoinGas: true,
    altGasTokens: ["USDT", "USDC"],
    zeroGasTokens: ["USDT", "USDC"],
    zeroGasDailyQuota: 2,
    hasDailySubsidy: false,
    transferTokens: ["USDT", "USDC", "SOL"],
    summary: "Pay Solana network fees with supported stablecoins (USDT/USDC) directly on the Transfer screen — plus 2 daily Gas-Free transfers on eligible USDT/USDC sends.",
    feeSelectorPath: "Send -> Network Fee / Pay With -> Select USDT or USDC",
  },
  {
    id: "tron",
    name: "TRON",
    short: "TRX",
    family: "TRON",
    nativeToken: "TRX",
    eip7702: false,
    supportsStablecoinGas: true,
    altGasTokens: ["USDT", "USDD"],
    zeroGasTokens: [],
    zeroGasDailyQuota: 0,
    hasDailySubsidy: true,
    transferTokens: ["USDT", "USDD", "TRX"],
    summary: "TRC20 transfers consume Bandwidth + Energy. Claim TokenPocket's global Daily Subsidy (up to 100% off, first-come first-served) or pay network fees directly with USDT or USDD.",
    feeSelectorPath: "Transfer -> Tap 'Subsidy' -> Claim (or Network Fee -> Pay With USDT / USDD)",
  },
  {
    id: "bnb",
    name: "BNB Chain (BSC)",
    short: "BSC",
    family: "EVM",
    nativeToken: "BNB",
    eip7702: true,
    supportsStablecoinGas: true,
    altGasTokens: ["USDT", "USDC"],
    zeroGasTokens: ["USDT", "USDC", "USD1", "U"],
    zeroGasDailyQuota: 2,
    hasDailySubsidy: false,
    transferTokens: ["USDT", "USDC", "USD1", "U", "BNB"],
    summary: "2 daily Gas-Free transfers for USDT, USDC, USD1, and U; EIP-7702 smart account also unlocks stablecoin gas payments for swaps, cross-chain, and extra sends.",
    feeSelectorPath: "Send -> Network Fee -> Payment Method -> Choose Stablecoin (EIP-7702 on first EVM use)",
  },
  {
    id: "ethereum",
    name: "Ethereum",
    short: "ETH",
    family: "EVM",
    nativeToken: "ETH",
    eip7702: true,
    supportsStablecoinGas: true,
    altGasTokens: ["USDT", "USDC"],
    zeroGasTokens: ["EURC"],
    zeroGasDailyQuota: 2,
    hasDailySubsidy: false,
    transferTokens: ["EURC", "USDT", "USDC", "ETH"],
    summary: "Gas-Free transfers (2/day) cover EURC on Ethereum; EIP-7702 Stablecoin Gas Payment lets you cover gas in USDT/USDC without holding native ETH.",
    feeSelectorPath: "Send -> Network Fee -> Payment Method -> Select Stablecoin (EIP-7702 prompt if first use)",
  },
  {
    id: "base",
    name: "Base",
    short: "BASE",
    family: "EVM",
    nativeToken: "ETH",
    eip7702: true,
    supportsStablecoinGas: true,
    altGasTokens: ["USDC", "USDT"],
    zeroGasTokens: ["EURC", "USDC"],
    zeroGasDailyQuota: 2,
    hasDailySubsidy: false,
    transferTokens: ["USDC", "EURC", "USDT", "ETH"],
    summary: "2 daily Gas-Free transfers for USDC and EURC on Base; after free quota or on swaps, pay gas seamlessly in stablecoins via EIP-7702.",
    feeSelectorPath: "Send -> Network Fee -> Payment Method -> Select Stablecoin (EIP-7702 enabled)",
  },
  {
    id: "polygon",
    name: "Polygon",
    short: "POL",
    family: "EVM",
    nativeToken: "POL",
    eip7702: true,
    supportsStablecoinGas: true,
    altGasTokens: ["USDT", "USDC"],
    zeroGasTokens: ["USDT", "USDC", "DAI"],
    zeroGasDailyQuota: 2,
    hasDailySubsidy: false,
    transferTokens: ["USDT", "USDC", "DAI", "POL"],
    summary: "2 daily Gas-Free transfers for USDT, USDC, and DAI; pay extra transfers or swaps with stablecoins via EIP-7702 without buying POL first.",
    feeSelectorPath: "Send -> Network Fee -> Payment Method -> Select Stablecoin (EIP-7702 enabled)",
  },
  {
    id: "arbitrum",
    name: "Arbitrum",
    short: "ARB",
    family: "EVM",
    nativeToken: "ETH",
    eip7702: true,
    supportsStablecoinGas: true,
    altGasTokens: ["USDT", "USDC"],
    zeroGasTokens: [],
    zeroGasDailyQuota: 0,
    hasDailySubsidy: false,
    transferTokens: ["USDT", "USDC", "ETH"],
    summary: "Supports Stablecoin Gas Payment on Arbitrum via EIP-7702 — pay transfer, swap, and cross-chain network fees in stablecoins without topping up native ETH.",
    feeSelectorPath: "Send / Trade -> Network Fee -> Pay With -> Select Stablecoin (EIP-7702 enabled)",
  },
];

export const NETWORK_BY_ID = Object.fromEntries(NETWORKS.map((n) => [n.id, n]));

/**
 * Evaluate the optimal TokenPocket fee route and step-by-step confirmation checklist
 * for a given network, token, action type, and daily free-quota / subsidy state.
 */
export function evaluateTransferPlan({
  networkId = "solana",
  token = "USDT",
  actionType = "same_chain_transfer", // "same_chain_transfer" | "swap_cross_chain"
  freeQuotaUsedToday = 0, // 0, 1, or 2
  tronSubsidyAvailable = true,
  preferredAltFeeToken = null,
}) {
  const net = NETWORK_BY_ID[networkId];
  if (!net) throw new Error(`Unknown networkId: ${networkId}`);

  const cleanToken = String(token || net.transferTokens[0]).toUpperCase();
  const used = Math.max(0, Math.min(2, Number(freeQuotaUsedToday) || 0));
  const freeRemaining = Math.max(0, net.zeroGasDailyQuota - used);
  const isSameChain = actionType === "same_chain_transfer";

  const zeroGasEligible =
    isSameChain && net.zeroGasTokens.includes(cleanToken) && freeRemaining > 0;

  const tronSubsidyEligible =
    net.id === "tron" && isSameChain && tronSubsidyAvailable;

  const altFeeToken =
    preferredAltFeeToken && net.altGasTokens.includes(preferredAltFeeToken)
      ? preferredAltFeeToken
      : net.altGasTokens[0];

  let mode = "STABLECOIN_GAS";
  let badge = `Pay Fee in ${altFeeToken}`;
  let displayedFee = `Live ${altFeeToken} fee shown in app`;
  let headline = `Pay ${net.name} network fee with ${altFeeToken} (no ${net.nativeToken} required)`;
  let explanation = "";

  if (zeroGasEligible) {
    mode = "ZERO_GAS";
    badge = `Gas-Free (${freeRemaining}/${net.zeroGasDailyQuota} left today)`;
    displayedFee = "Gas-Free / 0";
    headline = `Eligible for Zero-Gas Free ${cleanToken} Transfer on ${net.name}`;
    explanation = `${cleanToken} on ${net.name} qualifies for TokenPocket's 2 daily Gas-Free same-network transfers. Confirm that the transfer screen displays "Gas-Free", "Free", or "0" before signing.`;
  } else if (tronSubsidyEligible) {
    mode = "TRON_SUBSIDY";
    badge = "Daily Subsidy (Up to 100% Off)";
    displayedFee = `Subsidy Deduction Applied (Fallback: ${altFeeToken} / TRX)`;
    headline = `Claim TRON Daily Subsidy First — Or Pay Fee With ${altFeeToken}`;
    explanation = `TRC20-${cleanToken} transfers consume Bandwidth and Energy. Tap "Subsidy" -> "Claim" on the TRON Transfer page (global, first-come first-served) to offset up to 100% of fees, or select ${altFeeToken} as your network fee token.`;
  } else if (!isSameChain) {
    mode = "STABLECOIN_GAS_SWAP";
    badge = net.eip7702 ? `EIP-7702 Swap Gas (${altFeeToken})` : `Pay Swap Fee in ${altFeeToken}`;
    displayedFee = `Live ${altFeeToken} fee shown on Trade screen`;
    headline = `Swap / Cross-Chain on ${net.name}: Use Stablecoin Gas Payment`;
    explanation = `Zero-Gas applies only to same-network transfers. For swaps or cross-chain routes on ${net.name}, open Trade -> Confirm Swap${net.eip7702 ? " -> upgrade to EIP-7702 smart account if prompted" : ""} -> tap Network Fee -> Pay With ${altFeeToken}.`;
  } else {
    mode = "STABLECOIN_GAS";
    badge = `Alt Fee: ${altFeeToken}`;
    displayedFee = `Live ${altFeeToken} fee shown on Transfer screen`;
    headline =
      net.id === "tron" && !tronSubsidyAvailable
        ? `TRON Daily Subsidy Depleted — Pay Network Fee in ${altFeeToken}`
        : freeRemaining === 0 && net.zeroGasTokens.includes(cleanToken)
        ? `Daily Free Quota Used (2/2) — Switch to ${altFeeToken} Gas Payment`
        : `${cleanToken} Uses Stablecoin Gas Payment on ${net.name}`;
    explanation =
      net.id === "tron"
        ? `When the daily TRON subsidy pool has run out for the day, you can still send without TRX by selecting ${altFeeToken} (USDT or USDD) under Network Fee Payment Method and reviewing the live fee due.`
        : `Even without a Gas-Free slot for this token/transfer, TokenPocket lets you select ${altFeeToken} under Network Fee -> Payment Method${net.eip7702 ? " (powered by EIP-7702 smart wallet)" : ""} so you never get stuck without ${net.nativeToken}.`;
  }

  const steps = buildWalkthroughSteps({ net, cleanToken, mode, altFeeToken, isSameChain });

  const safetyChecklist = [
    `Sending & receiving networks both match (${net.name}) — same-network transfers only unless using Cross-Chain Bridge.`,
    `Double-check recipient address and transfer amount (blockchain transactions cannot be reversed).`,
    `Verify live fee line on the TokenPocket confirmation screen (${zeroGasEligible ? '"Gas-Free" / "Free" / "0"' : `actual ${altFeeToken} amount due`}) before confirming.`,
    ...(net.eip7702 ? ["If prompted on first EVM use, review and complete the EIP-7702 smart account upgrade."] : []),
    "Never share your mnemonic recovery phrase or private keys, and only update TokenPocket via www.tokenpocket.pro.",
  ];

  return {
    network: net,
    token: cleanToken,
    actionType,
    mode,
    badge,
    displayedFee,
    headline,
    explanation,
    zeroGasEligible,
    tronSubsidyEligible,
    freeRemaining,
    altFeeToken,
    steps,
    safetyChecklist,
  };
}

function buildWalkthroughSteps({ net, cleanToken, mode, altFeeToken, isSameChain }) {
  if (!isSameChain) {
    return [
      `Update TokenPocket from www.tokenpocket.pro and open your ${net.name} wallet.`,
      `Tap "Trade" at the bottom, configure your Swap or Cross-Chain route, and tap "Confirm Swap".`,
      net.eip7702
        ? `On first EVM use, follow the prompt to upgrade to an EIP-7702 smart wallet, then return to Trade.`
        : `Confirm your selected ${net.name} account and token balances.`,
      `Tap the "Network Fee" section -> "Pay With" -> select ${altFeeToken}, review the live fee due, and confirm.`,
    ];
  }

  if (mode === "TRON_SUBSIDY") {
    return [
      `Open TokenPocket (latest official version) -> enter your TRON wallet -> select ${cleanToken} -> tap "Transfer".`,
      `On the TRON Transfer page, tap the "Subsidy" entry and press "Claim" (global daily pool, first-come first-served).`,
      `Return to Transfer, enter recipient address & amount, and check the Subsidy Deduction (up to 100% off) — or pick ${altFeeToken} if extra Energy is needed.`,
      `Verify address, network (TRON), amount, estimated fee, and subsidy line, then tap Confirm.`,
    ];
  }

  if (mode === "ZERO_GAS") {
    return [
      `Open TokenPocket -> enter your ${net.name} wallet -> select ${cleanToken} -> tap "Send".`,
      `Enter the recipient's ${net.name} address and amount (confirm recipient supports ${cleanToken} on ${net.name}).`,
      `Check the Network Fee line: confirm it displays "Gas-Free", "Free", or "0"${net.eip7702 ? " (complete EIP-7702 smart account prompt if first EVM use)" : ""}.`,
      `Review address, network, token, amount, and fee one last time, then sign and submit.`,
    ];
  }

  return [
    `Open TokenPocket -> enter your ${net.name} wallet -> select ${cleanToken} -> tap "Send".`,
    `Enter the recipient's ${net.name} address and transfer amount.`,
    `Tap "Network Fee" -> "Payment Method" ("Pay With") and switch from ${net.nativeToken} to ${altFeeToken}${net.eip7702 ? " (EIP-7702 smart account)" : ""}.`,
    `Review the exact ${altFeeToken} network fee amount due and total deduction before tapping Confirm.`,
  ];
}

/**
 * Generate a clean, accurate English X-thread / notes summary for the currently simulated route.
 */
export function exportPlaybookSummary(plan) {
  return [
    `# TokenPocket Transfer Playbook — ${plan.network.name} (${plan.token})`,
    "",
    `- **Route**: ${plan.headline}`,
    `- **Fee Status**: ${plan.badge} (${plan.displayedFee})`,
    `- **Selector Path**: ${plan.network.feeSelectorPath}`,
    "",
    "## Step-by-Step Flow",
    ...plan.steps.map((s, i) => `${i + 1}. ${s}`),
    "",
    "## Pre-Confirm Checks",
    ...plan.safetyChecklist.map((c) => `- ${c}`),
    "",
    "Official Guides:",
    `- Stablecoin Gas Payment: ${OFFICIAL_RESOURCES.stablecoinGasGuide}`,
    `- Zero-Gas Transfers: ${OFFICIAL_RESOURCES.zeroGasGuide}`,
    `- TRON Daily Subsidy: ${OFFICIAL_RESOURCES.tronSubsidyGuide}`,
  ].join("\n");
}
