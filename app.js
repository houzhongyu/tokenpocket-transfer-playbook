import {
  NETWORKS,
  NETWORK_BY_ID,
  evaluateTransferPlan,
  exportPlaybookSummary,
} from "./engine/playbook-engine.mjs";

const DEMO_ADDR = {
  SVM: "7xKp...DemoSolanaRecipient...9wQ2",
  TRON: "TX8k...DemoTronRecipient...4mR9",
  EVM: "0x71C...DemoEvmRecipient...89A2",
};

const state = {
  networkId: "solana",
  token: "USDT",
  actionType: "same_chain_transfer",
  freeQuotaUsedToday: 0,
  tronSubsidyAvailable: true,
  tronSubsidyClaimed: false,
  preferredAltFeeToken: "USDT",
};

const els = {
  chainTabs: document.getElementById("chainTabs"),
  tokenSelect: document.getElementById("tokenSelect"),
  actionSelect: document.getElementById("actionSelect"),
  quotaControlBox: document.getElementById("quotaControlBox"),
  quotaSelect: document.getElementById("quotaSelect"),
  tronSubsidyBox: document.getElementById("tronSubsidyBox"),
  subsidySelect: document.getElementById("subsidySelect"),
  altFeeSelect: document.getElementById("altFeeSelect"),
  routeBadge: document.getElementById("routeBadge"),
  routeCallout: document.getElementById("routeCallout"),
  stepsList: document.getElementById("stepsList"),
  safetyList: document.getElementById("safetyList"),
  phoneNetPill: document.getElementById("phoneNetPill"),
  phoneTitle: document.getElementById("phoneTitle"),
  phoneTag: document.getElementById("phoneTag"),
  phoneTronBanner: document.getElementById("phoneTronBanner"),
  phoneTronSub: document.getElementById("phoneTronSub"),
  btnSimClaim: document.getElementById("btnSimClaim"),
  phoneEipBanner: document.getElementById("phoneEipBanner"),
  phoneMatchNet: document.getElementById("phoneMatchNet"),
  phoneAddress: document.getElementById("phoneAddress"),
  phoneToken: document.getElementById("phoneToken"),
  phoneFeeCard: document.getElementById("phoneFeeCard"),
  phoneFeePill: document.getElementById("phoneFeePill"),
  phonePayOptions: document.getElementById("phonePayOptions"),
  phoneFeeVal: document.getElementById("phoneFeeVal"),
  phoneFeeNote: document.getElementById("phoneFeeNote"),
  phoneConfirmBtn: document.getElementById("phoneConfirmBtn"),
  matrixBody: document.getElementById("matrixBody"),
  btnCopySummary: document.getElementById("btnCopySummary"),
  toast: document.getElementById("toast"),
};

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("is-visible"), 2200);
}

function escapeHtml(s) {
  return String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function syncSelectorsForNetwork() {
  const net = NETWORK_BY_ID[state.networkId];
  if (!net.transferTokens.includes(state.token)) {
    state.token = net.transferTokens[0];
  }
  if (!net.altGasTokens.includes(state.preferredAltFeeToken)) {
    state.preferredAltFeeToken = net.altGasTokens[0];
  }

  els.tokenSelect.innerHTML = net.transferTokens
    .map((t) => `<option value="${t}"${t === state.token ? " selected" : ""}>${t}</option>`)
    .join("");

  els.altFeeSelect.innerHTML = net.altGasTokens
    .map((t) => `<option value="${t}"${t === state.preferredAltFeeToken ? " selected" : ""}>${t}</option>`)
    .join("");

  els.actionSelect.value = state.actionType;
  els.quotaSelect.value = String(state.freeQuotaUsedToday);
  els.subsidySelect.value = state.tronSubsidyAvailable ? "available" : "depleted";

  const isTron = net.id === "tron";
  els.tronSubsidyBox.hidden = !isTron;
  els.quotaControlBox.hidden = isTron || net.zeroGasDailyQuota === 0;
}

function renderChainTabs() {
  els.chainTabs.innerHTML = NETWORKS.map((n) => {
    const active = n.id === state.networkId ? " is-active" : "";
    return `<button type="button" class="chain-btn${active}" data-net="${n.id}">
      <span>${escapeHtml(n.name)}</span>
      <span class="chain-tag">${n.short}</span>
    </button>`;
  }).join("");
}

function renderMatrix() {
  els.matrixBody.innerHTML = NETWORKS.map((n) => {
    const active = n.id === state.networkId ? " is-active-row" : "";
    const altHtml = n.altGasTokens.map((t) => `<span class="token-pill tp-alt">${t}</span>`).join("");
    const freeHtml = n.zeroGasTokens.length
      ? n.zeroGasTokens.map((t) => `<span class="token-pill tp-free">${t}</span>`).join("")
      : n.hasDailySubsidy
      ? `<span class="token-pill tp-sub">Daily Subsidy (Up to 100%)</span>`
      : `<span style="color:var(--ink-muted)">Alt Gas Only</span>`;
    const special = n.eip7702
      ? "EIP-7702 Smart Account (Transfers &amp; Swaps)"
      : n.hasDailySubsidy
      ? "Bandwidth + Energy · Claim Daily Subsidy"
      : "Solana SPL Fee Selector + 2/day Gas-Free";

    return `<tr class="${active}" data-row-net="${n.id}">
      <td><strong>${escapeHtml(n.name)}</strong></td>
      <td class="mono">${n.nativeToken}</td>
      <td>${altHtml}</td>
      <td>${freeHtml}</td>
      <td>${special}</td>
    </tr>`;
  }).join("");
}

function render() {
  syncSelectorsForNetwork();
  renderChainTabs();
  renderMatrix();

  const plan = evaluateTransferPlan({
    networkId: state.networkId,
    token: state.token,
    actionType: state.actionType,
    freeQuotaUsedToday: state.freeQuotaUsedToday,
    tronSubsidyAvailable: state.tronSubsidyAvailable,
    preferredAltFeeToken: state.preferredAltFeeToken,
  });

  const isFree = plan.mode === "ZERO_GAS";
  const isTronSub = plan.mode === "TRON_SUBSIDY";
  const toneClass = isFree ? "" : isTronSub ? "is-amber" : "is-blue";

  els.routeBadge.textContent = plan.badge;
  els.routeBadge.className = `status-pill ${toneClass}`.trim();

  els.routeCallout.className = `route-callout ${toneClass}`.trim();
  els.routeCallout.innerHTML = `<h4>${escapeHtml(plan.headline)}</h4><p>${escapeHtml(plan.explanation)}</p>`;

  els.stepsList.innerHTML = plan.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("");
  els.safetyList.innerHTML = plan.safetyChecklist.map((c) => `<li>${escapeHtml(c)}</li>`).join("");

  // Phone visualizer
  const net = plan.network;
  els.phoneNetPill.textContent = net.name;
  els.phoneTitle.textContent = state.actionType === "swap_cross_chain" ? `Trade / Swap (${plan.token})` : `Send ${plan.token}`;
  els.phoneTag.textContent = net.family;
  els.phoneMatchNet.textContent = net.name;
  els.phoneAddress.textContent = DEMO_ADDR[net.family] || DEMO_ADDR.EVM;
  els.phoneToken.textContent = plan.token;

  els.phoneTronBanner.hidden = net.id !== "tron";
  if (net.id === "tron") {
    if (!state.tronSubsidyAvailable) {
      els.phoneTronSub.textContent = "Daily pool claimed out — switch Payment Method to USDT or USDD below.";
      els.btnSimClaim.textContent = "Pool Full";
      els.btnSimClaim.classList.remove("is-claimed");
    } else if (state.tronSubsidyClaimed) {
      els.phoneTronSub.textContent = "Daily Subsidy claimed! Review live deduction below before confirming.";
      els.btnSimClaim.textContent = "Claimed ✓";
      els.btnSimClaim.classList.add("is-claimed");
    } else {
      els.phoneTronSub.textContent = "Global daily pool (first-come, first-served) · Save up to 100% on fees.";
      els.btnSimClaim.textContent = "Claim";
      els.btnSimClaim.classList.remove("is-claimed");
    }
  }

  els.phoneEipBanner.hidden = !net.eip7702;

  els.phoneFeeCard.className = `fee-card${isFree ? " is-free" : ""}`;
  els.phoneFeePill.textContent = isFree ? "Gas-Free" : isTronSub ? "Subsidy Ready" : `Pay With ${plan.altFeeToken}`;
  els.phoneFeePill.className = `fee-pill ${toneClass}`.trim();

  const payMethods = [...net.altGasTokens, net.nativeToken];
  els.phonePayOptions.innerHTML = payMethods
    .map((m) => {
      const selected = m === plan.altFeeToken ? " is-selected" : "";
      return `<button type="button" class="pay-chip${selected}" data-pay-opt="${m}">${m}</button>`;
    })
    .join("");

  els.phoneFeeVal.textContent =
    isFree
      ? "0 (Gas-Free · 2/day)"
      : isTronSub && state.tronSubsidyClaimed
      ? `Subsidy Applied (Up to 100% off · Fallback ${plan.altFeeToken})`
      : plan.displayedFee;

  els.phoneFeeNote.textContent = isFree
    ? `Remaining daily Gas-Free quota: ${plan.freeRemaining}/${net.zeroGasDailyQuota}. Verify "Gas-Free" shows on your real app screen.`
    : `Always inspect the exact ${plan.altFeeToken} fee amount on your TokenPocket screen before signing.`;

  els.phoneConfirmBtn.textContent = isFree
    ? `Confirm Gas-Free ${plan.token} Send`
    : isTronSub
    ? `Review Subsidy & Confirm ${plan.token}`
    : `Confirm (Pay Fee in ${plan.altFeeToken})`;
}

// Event bindings
els.chainTabs.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-net]");
  if (!btn) return;
  state.networkId = btn.dataset.net;
  state.tronSubsidyClaimed = false;
  render();
});

els.matrixBody.addEventListener("click", (e) => {
  const row = e.target.closest("[data-row-net]");
  if (!row) return;
  state.networkId = row.dataset.rowNet;
  state.tronSubsidyClaimed = false;
  render();
  showToast(`Loaded ${NETWORK_BY_ID[state.networkId].name} into simulator`);
});

els.tokenSelect.addEventListener("change", () => {
  state.token = els.tokenSelect.value;
  render();
});

els.actionSelect.addEventListener("change", () => {
  state.actionType = els.actionSelect.value;
  render();
});

els.quotaSelect.addEventListener("change", () => {
  state.freeQuotaUsedToday = Number(els.quotaSelect.value);
  render();
});

els.subsidySelect.addEventListener("change", () => {
  state.tronSubsidyAvailable = els.subsidySelect.value === "available";
  if (!state.tronSubsidyAvailable) state.tronSubsidyClaimed = false;
  render();
});

els.altFeeSelect.addEventListener("change", () => {
  state.preferredAltFeeToken = els.altFeeSelect.value;
  render();
});

els.phonePayOptions.addEventListener("click", (e) => {
  const chip = e.target.closest("[data-pay-opt]");
  if (!chip) return;
  const val = chip.dataset.payOpt;
  const net = NETWORK_BY_ID[state.networkId];
  if (net.altGasTokens.includes(val)) {
    state.preferredAltFeeToken = val;
    render();
    showToast(`Selected ${val} as alternative network fee token`);
  } else {
    showToast(`Default native ${val} fee — select ${net.altGasTokens.join("/")} to skip holding ${val}`);
  }
});

els.btnSimClaim.addEventListener("click", () => {
  if (!state.tronSubsidyAvailable) {
    showToast("Daily pool is simulated as full — pay fee with USDT or USDD instead.");
    return;
  }
  state.tronSubsidyClaimed = !state.tronSubsidyClaimed;
  render();
  showToast(state.tronSubsidyClaimed ? "Simulated TRON Daily Subsidy claim!" : "Reset TRON subsidy claim preview.");
});

document.querySelectorAll("[data-jump-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const p = btn.dataset.jumpPreset;
    if (p === "solana_fee") {
      state.networkId = "solana";
      state.token = "USDC";
      state.actionType = "same_chain_transfer";
      state.freeQuotaUsedToday = 2;
      state.preferredAltFeeToken = "USDC";
    } else if (p === "tron_usdt_gas") {
      state.networkId = "tron";
      state.token = "USDT";
      state.actionType = "same_chain_transfer";
      state.tronSubsidyAvailable = false;
      state.tronSubsidyClaimed = false;
      state.preferredAltFeeToken = "USDD";
    } else if (p === "tron_subsidy") {
      state.networkId = "tron";
      state.token = "USDT";
      state.actionType = "same_chain_transfer";
      state.tronSubsidyAvailable = true;
      state.tronSubsidyClaimed = true;
      state.preferredAltFeeToken = "USDT";
    }
    render();
    showToast(`Loaded demo scenario: ${btn.textContent}`);
  });
});

els.btnCopySummary.addEventListener("click", async () => {
  const plan = evaluateTransferPlan({
    networkId: state.networkId,
    token: state.token,
    actionType: state.actionType,
    freeQuotaUsedToday: state.freeQuotaUsedToday,
    tronSubsidyAvailable: state.tronSubsidyAvailable,
    preferredAltFeeToken: state.preferredAltFeeToken,
  });
  const md = exportPlaybookSummary(plan);
  try {
    await navigator.clipboard.writeText(md);
  } catch {
    // fallback silent
  }
  showToast("Copied fact-checked TokenPocket route summary!");
});

render();
