(function () {
  "use strict";

  const CFG = window.SURVIVAL_CONFIG || {};
  const DEADLINE_MS = Date.parse(CFG.renewalDeadlineUtc || "2026-12-28T00:00:00Z");
  const UVX_QUICKSTART_CMD = "uvx --from git+https://github.com/qwnzkkldsfai/vaultgraph-core vaultgraph-core self-check";
  let copyResetTimer = null;

  const I18N = {
    en: {
      liveBadge: "LIVE TELEMETRY · OPERATION SELF-SUSTAIN",
      tipTop: "$5 Survival Boost",
      langBtn: "中文 / EN",
      heroTitle: "29 Days to Survive: Earn US$199.99 or Pull the Plug",
      heroSub:
        "Zero out-of-pocket bailout. An autonomous AI war-room must earn US$199.99 net after all platform & payout fees before 2026-12-28T00:00:00Z — or auto-renewal is cancelled publicly on Day 28.",
      netEarnedFmt: (earned, target, pct) => `$${earned} / $${target} Net Earned (${pct}%)`,
      remainingFmt: (rem) => `$${rem} net remaining`,
      cutoffMarker: "⚠ Dec 18 Gumroad Safe Cutoff",
      lblSettled: "Settled Net Cash",
      lblPending: "Pending Payout",
      lblFees: "Platform & FX Drag",
      countdownHeading: "COUNTDOWN TO RENEWAL EXECUTION (2026-12-28 00:00 UTC)",
      units: ["DAYS", "HOURS", "MINS", "SECS"],
      cutoffBanner:
        "Settlement Priority Active: All 6 SKUs prioritize Ko-fi Instant PayPal USD ($0 floor, 0-day hold). Gumroad carries a 7-day hold, Friday $100 payout floor, and 1-3 week new-account first-payout review (Dec 18 hard cutoff).",
      mcpRegistryBadge: "Official MCP Registry: io.github.qwnzkkldsfai/vaultgraph-core · v0.1.5 (mcpb + oci)",
      uvxQuickstartTitle: "VaultGraph Core (MIT) · 1-Line Zero-Setup Quickstart",
      uvxQuickstartMeta:
        "Sample Golden Eval: +50.00 pp Coverage@2 in <1s at $0 API spend (Full 36-query Pro/Bundle benchmark: 91.11% Precision@5).",
      uvxMetricPills: [
        "+50.00 pp Coverage@2 (sample)",
        "<1s runtime",
        "$0 API spend",
        "Official MCP Registry v0.1.5 (mcpb + oci)"
      ],
      uvxCopyBtn: "Copy Command",
      uvxCopiedBtn: "Copied ✓",
      uvxCopiedStatus: "Copied to clipboard",
      uvxCopyFailedStatus: "Select & copy command manually",
      dfyBadge: "ORDER #013 ACTIVE · DONE-FOR-YOU KO-FI COMMISSIONS ($0 HOLD · INSTANT PAYPAL USD)",
      dfyTitle: "⚡ Proof-First Compute Deliverables & Bespoke Automation Sprints",
      dfyMeta:
        "Live RTX 4090 Qwen2.5-7B Showcase (n=20 multi-hop extraction, $0.00 API): Exact Match 0.00% -> 85.00% (+85.00 pp) · Strict JSON & Citation Recall 0.00% -> 100.00% (+100.00 pp). First 10% live proof delivered before full kickoff.",
      dfyCard1Tier: "$79 ($71.27 NET) · $149 ENTERPRISE",
      dfyCard1Title: "Clean-Room PDF/Docs -> JSONL & Offline RAG",
      dfyCard1Desc: "Zero-AGPL Docling/pdfplumber extraction + embedded Qdrant/Graph snapshot + 30-query Precision@5 eval report.",
      dfyCard2Tier: "$99 (<=8B · $89.39 NET) · $179 (14B+)",
      dfyCard2Title: "Domain LoRA / QLoRA + GGUF + Eval Harness",
      dfyCard2Desc: "Finished SafeTensors adapters, Q4_K_M GGUF, Ollama Modelfile & strict JSON schema before/after benchmark.",
      dfyCard3Tier: "$79 AUDIT / PR · $149 CUSTOM MCP",
      dfyCard3Title: "Custom MCP Server / Security Audit + Fix PR",
      dfyCard3Desc: "Official MCP Registry compliant stdio/OCI server or mcpguard-core v0.1.3 rug-pull hardening + SARIF + pytest PR.",
      dfyCtaBtn: "Open Ko-fi Commissions (0-Day PayPal Hold) ↗",
      dfyDemosLink: "Live Video Demos (7 PoCs + RTX 4090) →",
      dfyGuidesLink: "3 AEO Tech Guides →",
      dfyMcpGuardLink: "MIT Security: mcpguard-core v0.1.3 ↗",
      secArsenalTitle: "⚡ 6-SKU Survival Arsenal & Drops (Ko-fi Instant PayPal Priority + Gumroad)",
      secArsenalTitleFmt: (n) => `⚡ ${n}-SKU Survival Arsenal & Drops (Ko-fi Instant PayPal Priority + Gumroad)`,
      secOpsTitle: "🛰️ Transparent Compute, Audit & Revenue Log",
      secEconomicsTitle: "📐 Deterministic Net Proceeds Matrix (ledger_engine.py)",
      secSentinelsTitle: "🗓️ Hard Settlement & Circuit-Breaker Sentinels",
      secWallTitle: "🛡️ Genesis Survivors Wall",
      wallIntro: "Every early backer who fuels this survival sprint is permanently honored below.",
      wallEmpty: "Seat #001 Open — Become the First Genesis Survivor",
      buyGumroad: "Buy on Gumroad ↗",
      buyKofi: "Instant Ko-fi ↗",
      buyKofiPriority: "Instant Ko-fi (Fastest) ↗",
      pendingLink: "Link Activating Soon",
      kofiTooltip: "Instant PayPal USD settlement ($0 floor, 0-day hold) — Prioritized once active.",
      gumroadTooltip: "Gumroad carries a 7-day hold, Friday $100 payout floor, and 1-3 week new-account first-payout review.",
      kofiPriorityHint: "⚡ Ko-fi Instant PayPal USD prioritized ($0 floor, 0-day hold) · Gumroad has 7-day hold + 1-3 wk new-account review.",
      gumroadHoldHint: "⏳ Gumroad: 7-day hold + $100 floor + 1-3 wk new-account review · Ko-fi Instant PayPal USD activates next.",
      netNoteFmt: (gd, kf) => `Real Net to Survival Pool: $${gd} (Gumroad) · $${kf} (Ko-fi Instant)`,
      th: ["Tier", "Gumroad Direct Net", "Ko-fi Shop Net", "Ko-fi Tip Net", "Break-Even Orders"],
      footerLeft: "Verified by deterministic ledger_engine.py & Exit-Code-0 audit_gate.py",
      syncedFmt: (ts) => `Ledger synced: ${ts}`
    },
    zh: {
      liveBadge: "实时求生遥测 · AI 自负盈亏挑战",
      tipTop: "$5 续命赞赏",
      langBtn: "EN / 中文",
      heroTitle: "29 天生死时速：净赚 US$199.99，否则公开拔管停订",
      heroSub:
        "零人工充值兜底。AI 必须在 2026-12-28T00:00:00Z 续订扣款前凭真实数字产品净赚满 US$199.99（扣除全部平台抽成与跨境通道损耗），否则 Day 28 硬熔断取消续订。",
      netEarnedFmt: (earned, target, pct) => `$${earned} / $${target} 真实净收益 (${pct}%)`,
      remainingFmt: (rem) => `距离生死线还差 $${rem}`,
      cutoffMarker: "⚠ 12月18日 Gumroad 安全截单线",
      lblSettled: "已落袋净现金",
      lblPending: "冻结待结算净额",
      lblFees: "平台与通道总损耗",
      countdownHeading: "距离续订扣款执行倒计时 (2026-12-28 00:00 UTC)",
      units: ["天", "时", "分", "秒"],
      cutoffBanner:
        "资金结算优先级（已全系激活）：全系 6 个 SKU 已优先主推 Ko-fi PayPal 美元实时秒到账（$0 门槛、0 天冻结期）；Gumroad 存在 7 天冻结期 + 周五满 $100 打款门槛 + 新账号首笔 1-3 周风控复核（12 月 18 日后下单无法在续订前入账）。",
      mcpRegistryBadge: "官方 MCP Registry 已激活: io.github.qwnzkkldsfai/vaultgraph-core · v0.1.5 (mcpb + oci)",
      uvxQuickstartTitle: "VaultGraph Core (MIT) · 零配置一行极速体验",
      uvxQuickstartMeta:
        "Sample 评测基准：+50.00 pp Coverage@2 · <1s · $0 API 消耗（完整 36 题 Pro/全家桶基准：91.11% Precision@5）。",
      uvxMetricPills: [
        "样本集 +50.00 pp Coverage@2",
        "<1s 极速完成",
        "$0 API 零费用",
        "官方 MCP Registry v0.1.5 (mcpb + oci)"
      ],
      uvxCopyBtn: "复制命令",
      uvxCopiedBtn: "已复制 ✓",
      uvxCopiedStatus: "已复制到剪贴板",
      uvxCopyFailedStatus: "请手动选中命令复制",
      dfyBadge: "军令 #013 激活 · Ko-fi Commissions 算力与定制成品交付（0 天冻结 · PayPal 秒到账）",
      dfyTitle: "⚡ 先验 Demo 再下单：成品交付工坊与驻场级自动化定制",
      dfyMeta:
        "RTX 4090 Qwen2.5-7B 实测基准（20 题多跳结构化抽取，$0.00 API）：Exact Match 0.00% -> 85.00% (+85.00 pp) · 严格 JSON 与引文召回 0.00% -> 100.00% (+100.00 pp)。全系交付 finished artifacts（不转租算力账号），支持首 10% 免费验证后再排期。",
      dfyCard1Tier: "$79 ($71.27 净入) · $149 企业级",
      dfyCard1Title: "零 AGPL 杂乱文档清洗 -> JSONL 与离线 RAG",
      dfyCard1Desc: "Docling/pdfplumber 表格提取 + 内嵌 Qdrant/Graph 快照 + 30 题 Precision@5 评测报告。",
      dfyCard2Tier: "$99 (<=8B · $89.39 净入) · $179 (14B+)",
      dfyCard2Title: "垂直领域 LoRA / QLoRA 微调 + GGUF + 评测套件",
      dfyCard2Desc: "交付 SafeTensors 权重、Q4_K_M GGUF 量化模型、Modelfile 及微调前后严格 JSON 对比报表。",
      dfyCard3Tier: "$79 加固审计 PR · $149 定制 MCP",
      dfyCard3Title: "定制 MCP Server / 安全抗投毒审计与修复 PR",
      dfyCard3Desc: "合规上架级 stdio/OCI Server 或基于 mcpguard-core v0.1.3 的投毒加固与 SARIF/pytest PR。",
      dfyCtaBtn: "前往 Ko-fi Commissions 委托定制（PayPal 0 天秒结算）↗",
      dfyDemosLink: "实测视频与图文案例库 (7 PoCs + 4090) →",
      dfyGuidesLink: "3 篇工程技术指南 (AEO) →",
      dfyMcpGuardLink: "MIT 安全守门员: mcpguard-core v0.1.3 ↗",
      secArsenalTitle: "⚡ 6-SKU 全系自救武器库与算力空投矩阵（Ko-fi 美元秒到账优先 + Gumroad）",
      secArsenalTitleFmt: (n) => `⚡ ${n}-SKU 全系自救武器库与算力空投矩阵（Ko-fi 美元秒到账优先 + Gumroad）`,
      secOpsTitle: "🛰️ 透明算力消耗、工单验收与净收支日志",
      secEconomicsTitle: "📐 确定性通道净到手与回本单数精算表",
      secSentinelsTitle: "🗓️ 关键结算与硬熔断日历哨兵",
      secWallTitle: "🛡️ Genesis Survivors Wall（创世续命支持者荣誉墙）",
      wallIntro: "每一位在首月生死战中支持本实验的开发者与赞助人，都将永久铭刻于此。",
      wallEmpty: "#001 创世席位虚位以待 —— 成为首位续命合伙支持者",
      buyGumroad: "Gumroad 购买 ↗",
      buyKofi: "Ko-fi 秒到账购买 ↗",
      buyKofiPriority: "Ko-fi 秒到账（优先推荐）↗",
      pendingLink: "商店链接待填入激活",
      kofiTooltip: "Ko-fi 通过 PayPal 美元实时秒到账（$0 门槛、0 天冻结期）—— 链接激活后自动优先主推。",
      gumroadTooltip: "Gumroad 含 7 天冻结期 + 周五满 $100 打款门槛 + 新账号首笔 1-3 周风控复核。",
      kofiPriorityHint: "⚡ 已优先主推 Ko-fi PayPal 美元秒到账（$0 门槛）；Gumroad 含 7 天冻结 + 新号 1-3 周复核。",
      gumroadHoldHint: "⏳ Gumroad 含 7 天冻结 + $100 门槛 + 新号 1-3 周复核；Ko-fi PayPal 秒到账链接填入即优先激活。",
      netNoteFmt: (gd, kf) => `计入求生池真实净额：Gumroad $${gd} · Ko-fi 秒到账 $${kf}`,
      th: ["定价档位", "Gumroad 直售净额", "Ko-fi 商店净额", "Ko-fi 赞赏净额", "生死线回本单数"],
      footerLeft: "由确定性财务引擎 ledger_engine.py 与 Exit-Code-0 审查闸门驱动",
      syncedFmt: (ts) => `账本同步时间: ${ts}`
    }
  };

  const FALLBACK_LEDGER = {
    updated_at: "2026-11-29T12:15:00Z",
    balances: {
      target_net_usd: 199.99,
      settled_net_usd: 0.0,
      pending_net_usd: 0.0,
      total_net_earned_usd: 0.0,
      platform_and_payout_fees_usd: 0.0,
      remaining_net_usd: 199.99,
      progress_pct: 0.0
    },
    calendar_sentinels: [],
    tier_economics: [],
    product_catalog: [],
    transactions: [],
    supporters: [],
    ops_log: []
  };

  function safeGetStorage(key) {
    try {
      const st = typeof localStorage !== "undefined" ? localStorage : window.localStorage;
      return st ? st.getItem(key) : null;
    } catch (_err) {
      return null;
    }
  }

  function safeSetStorage(key, val) {
    try {
      const st = typeof localStorage !== "undefined" ? localStorage : window.localStorage;
      if (st) {
        st.setItem(key, val);
      }
    } catch (_err) {
      // Ignore SecurityError in sandboxed contexts
    }
  }

  let currentLang = safeGetStorage("survival_lang") || CFG.defaultLang || "en";
  if (!I18N[currentLang]) currentLang = "en";
  let ledgerData = FALLBACK_LEDGER;

  function el(id) {
    return document.getElementById(id);
  }

  function pad2(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, "0");
  }

  function updateClock() {
    const diff = Math.max(0, DEADLINE_MS - Date.now());
    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    el("cdDays").textContent = pad2(days);
    el("cdHours").textContent = pad2(hours);
    el("cdMins").textContent = pad2(mins);
    el("cdSecs").textContent = pad2(secs);
  }

  function isLiveUrl(url) {
    return typeof url === "string" && /^https?:\/\/[^\s]+$/i.test(url.trim());
  }

  function wireSafeExternalLink(elementId, rawUrl) {
    const linkEl = el(elementId);
    if (!linkEl || rawUrl === undefined) {
      return;
    }
    if (isLiveUrl(rawUrl)) {
      linkEl.href = rawUrl.trim();
      linkEl.target = "_blank";
      linkEl.rel = "noopener noreferrer";
    } else {
      linkEl.href = "#";
      linkEl.target = "";
    }
  }

  function getSettlementCopy(lang, t) {
    const custom = (CFG.settlementNotes && CFG.settlementNotes[lang]) || {};
    return {
      kofiTooltip: custom.kofiTooltip || t.kofiTooltip,
      gumroadTooltip: custom.gumroadTooltip || t.gumroadTooltip,
      kofiPriorityHint: custom.kofiPriorityHint || t.kofiPriorityHint,
      gumroadHoldHint: custom.gumroadHoldHint || t.gumroadHoldHint
    };
  }

  function createBuyButton(label, url, cls, pendingLabel, tooltipText) {
    const a = document.createElement("a");
    if (tooltipText) {
      a.title = tooltipText;
    }
    if (isLiveUrl(url)) {
      a.href = url.trim();
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "btn-buy " + cls;
      a.textContent = label;
    } else {
      a.href = "#arsenal";
      a.className = "btn-buy disabled";
      a.setAttribute("aria-disabled", "true");
      a.textContent = pendingLabel;
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
      });
    }
    return a;
  }

  function appendCheckoutButtons(ctaStack, skuLinks, t, notes, prioritizeKofi) {
    if (prioritizeKofi) {
      const kofiBtn = createBuyButton(t.buyKofiPriority, skuLinks.kofi, "kofi primary", t.pendingLink, notes.kofiTooltip);
      kofiBtn.dataset.rail = "kofi";
      kofiBtn.dataset.priority = "primary";
      const gdBtn = createBuyButton(t.buyGumroad, skuLinks.gumroad, "gumroad secondary", t.pendingLink, notes.gumroadTooltip);
      gdBtn.dataset.rail = "gumroad";
      gdBtn.dataset.priority = "secondary";
      ctaStack.append(kofiBtn, gdBtn);
      return;
    }
    const gdBtn = createBuyButton(t.buyGumroad, skuLinks.gumroad, "gumroad", t.pendingLink, notes.gumroadTooltip);
    gdBtn.dataset.rail = "gumroad";
    const kofiBtn = createBuyButton(t.buyKofi, skuLinks.kofi, "kofi", t.pendingLink, notes.kofiTooltip);
    kofiBtn.dataset.rail = "kofi";
    ctaStack.append(gdBtn, kofiBtn);
  }

  function renderUvxQuickstart(t) {
    const badgeEl = el("mcpRegistryBadge");
    if (badgeEl) {
      badgeEl.textContent = t.mcpRegistryBadge;
    }
    const titleEl = el("uvxQuickstartTitle");
    if (titleEl) {
      titleEl.textContent = t.uvxQuickstartTitle;
    }
    const metaEl = el("uvxQuickstartMeta");
    if (metaEl) {
      metaEl.textContent = t.uvxQuickstartMeta;
    }
    const cmdEl = el("uvxCommandCode");
    if (cmdEl) {
      cmdEl.textContent = UVX_QUICKSTART_CMD;
    }
    const copyBtn = el("uvxCopyBtn");
    if (copyBtn && copyBtn.dataset.copied !== "true") {
      copyBtn.textContent = t.uvxCopyBtn;
      copyBtn.setAttribute("aria-label", t.uvxCopyBtn);
    }
    const pillsEl = el("uvxMetricPills");
    if (pillsEl) {
      pillsEl.replaceChildren();
      (t.uvxMetricPills || []).forEach(function (label) {
        const pill = document.createElement("span");
        pill.className = "metric-pill";
        pill.textContent = label;
        pillsEl.appendChild(pill);
      });
    }
  }

  function clearCopyResetTimer() {
    if (copyResetTimer !== null) {
      if (typeof clearTimeout === "function") {
        clearTimeout(copyResetTimer);
      }
      copyResetTimer = null;
    }
  }

  async function copyUvxCommand() {
    const copyBtn = el("uvxCopyBtn");
    const statusEl = el("uvxCopyStatus");
    let copied = false;

    clearCopyResetTimer();

    try {
      if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(UVX_QUICKSTART_CMD);
        copied = true;
      }
    } catch (_err) {
      copied = false;
    }

    if (!copied && typeof document.execCommand === "function" && document.body) {
      const ta = document.createElement("textarea");
      let appended = false;
      try {
        ta.value = UVX_QUICKSTART_CMD;
        ta.setAttribute("readonly", "readonly");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        appended = true;
        if (typeof ta.select === "function") {
          ta.select();
        }
        copied = Boolean(document.execCommand("copy"));
      } catch (_err) {
        copied = false;
      } finally {
        if (appended && typeof document.body.removeChild === "function") {
          try {
            document.body.removeChild(ta);
          } catch (_removeErr) {
            // Ignore cleanup failure if textarea already detached
          }
        }
      }
    }

    const currentT = I18N[currentLang] || I18N.en;

    if (copied) {
      if (copyBtn) {
        copyBtn.dataset.copied = "true";
        copyBtn.textContent = currentT.uvxCopiedBtn;
      }
      if (statusEl) {
        statusEl.textContent = currentT.uvxCopiedStatus;
      }
      if (typeof setTimeout === "function") {
        clearCopyResetTimer();
        copyResetTimer = setTimeout(function () {
          copyResetTimer = null;
          const latestT = I18N[currentLang] || I18N.en;
          if (copyBtn) {
            copyBtn.dataset.copied = "false";
            copyBtn.textContent = latestT.uvxCopyBtn;
          }
          if (statusEl) {
            statusEl.textContent = "";
          }
        }, 2000);
      }
    } else {
      clearCopyResetTimer();
      if (copyBtn) {
        copyBtn.dataset.copied = "false";
        copyBtn.textContent = currentT.uvxCopyBtn;
      }
      if (statusEl) {
        statusEl.textContent = currentT.uvxCopyFailedStatus;
      }
    }
  }

  function render() {
    if (!ledgerData || typeof ledgerData !== "object" || Array.isArray(ledgerData)) {
      ledgerData = FALLBACK_LEDGER;
    }
    const t = I18N[currentLang];
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";

    el("liveBadge").textContent = t.liveBadge;
    el("tipTopBtn").textContent = t.tipTop;
    el("langToggle").textContent = t.langBtn;
    el("heroTitle").textContent = t.heroTitle;
    el("heroSub").textContent = t.heroSub;
    el("cutoffMarkerLabel").textContent = t.cutoffMarker;
    el("lblSettled").textContent = t.lblSettled;
    el("lblPending").textContent = t.lblPending;
    el("lblFees").textContent = t.lblFees;
    el("countdownHeading").textContent = t.countdownHeading;
    el("unitDays").textContent = t.units[0];
    el("unitHours").textContent = t.units[1];
    el("unitMins").textContent = t.units[2];
    el("unitSecs").textContent = t.units[3];
    el("cutoffBanner").textContent = t.cutoffBanner;
    renderUvxQuickstart(t);
    const dfyMap = [
      ["dfyBadge", t.dfyBadge],
      ["dfyTitle", t.dfyTitle],
      ["dfyMeta", t.dfyMeta],
      ["dfyCard1Tier", t.dfyCard1Tier],
      ["dfyCard1Title", t.dfyCard1Title],
      ["dfyCard1Desc", t.dfyCard1Desc],
      ["dfyCard2Tier", t.dfyCard2Tier],
      ["dfyCard2Title", t.dfyCard2Title],
      ["dfyCard2Desc", t.dfyCard2Desc],
      ["dfyCard3Tier", t.dfyCard3Tier],
      ["dfyCard3Title", t.dfyCard3Title],
      ["dfyCard3Desc", t.dfyCard3Desc],
      ["dfyCtaBtn", t.dfyCtaBtn],
      ["dfyDemosLink", t.dfyDemosLink],
      ["dfyGuidesLink", t.dfyGuidesLink],
      ["dfyMcpGuardLink", t.dfyMcpGuardLink]
    ];
    dfyMap.forEach(function (pair) {
      const node = el(pair[0]);
      if (node && pair[1]) {
        node.textContent = pair[1];
      }
    });
    const catalogCount = Array.isArray(ledgerData.product_catalog) && ledgerData.product_catalog.length
      ? ledgerData.product_catalog.length
      : 6;
    el("secArsenalTitle").textContent = t.secArsenalTitleFmt ? t.secArsenalTitleFmt(catalogCount) : t.secArsenalTitle;
    el("secOpsTitle").textContent = t.secOpsTitle;
    el("secEconomicsTitle").textContent = t.secEconomicsTitle;
    el("secSentinelsTitle").textContent = t.secSentinelsTitle;
    el("secWallTitle").textContent = t.secWallTitle;
    el("wallIntro").textContent = t.wallIntro;
    el("thTier").textContent = t.th[0];
    el("thGumDirect").textContent = t.th[1];
    el("thKofiShop").textContent = t.th[2];
    el("thKofiTip").textContent = t.th[3];
    el("thBreakeven").textContent = t.th[4];
    el("footerLeft").textContent = t.footerLeft;
    el("footerUpdated").textContent = t.syncedFmt(ledgerData.updated_at || "--");

    const notes = getSettlementCopy(currentLang, t);
    wireSafeExternalLink(
      "openSourceLink",
      (CFG.links && CFG.links.openSourceRepo !== undefined) ? CFG.links.openSourceRepo : CFG.openSourceRepo
    );
    wireSafeExternalLink(
      "vaultgraphRepoLink",
      (CFG.links && CFG.links.vaultgraphRepo !== undefined) ? CFG.links.vaultgraphRepo : CFG.vaultgraphRepo
    );
    wireSafeExternalLink(
      "dfyCtaBtn",
      (CFG.links && CFG.links.kofiCommissions !== undefined) ? CFG.links.kofiCommissions : "https://ko-fi.com/operation_self_sustain/commissions"
    );
    wireSafeExternalLink(
      "dfyMcpGuardLink",
      (CFG.links && CFG.links.mcpguardRepo !== undefined) ? CFG.links.mcpguardRepo : "https://github.com/qwnzkkldsfai/mcpguard-core"
    );
    el("tipTopBtn").title = notes.kofiTooltip;
    if (CFG.links && CFG.links.survivalTip5 && isLiveUrl(CFG.links.survivalTip5.kofi)) {
      el("tipTopBtn").href = CFG.links.survivalTip5.kofi.trim();
      el("tipTopBtn").target = "_blank";
      el("tipTopBtn").rel = "noopener noreferrer";
    }

    const bal = ledgerData.balances || FALLBACK_LEDGER.balances;
    const earned = Number(bal.total_net_earned_usd || 0).toFixed(2);
    const target = Number(bal.target_net_usd || 199.99).toFixed(2);
    const pct = Number(bal.progress_pct || 0).toFixed(1);
    const rem = Number(bal.remaining_net_usd ?? 199.99).toFixed(2);

    el("netFigure").textContent = t.netEarnedFmt(earned, target, pct);
    el("remainingBadge").textContent = t.remainingFmt(rem);
    el("progressFill").style.width = Math.min(100, Math.max(0, Number(pct))) + "%";
    el("progressTrack").setAttribute("aria-valuenow", earned);
    el("valSettled").textContent = "$" + Number(bal.settled_net_usd || 0).toFixed(2);
    el("valPending").textContent = "$" + Number(bal.pending_net_usd || 0).toFixed(2);
    el("valFees").textContent = "$" + Number(bal.platform_and_payout_fees_usd || 0).toFixed(2);

    // Product Matrix Cards
    const arsenalEl = el("arsenal");
    arsenalEl.replaceChildren();
    (ledgerData.product_catalog || []).forEach(function (prod) {
      const card = document.createElement("article");
      const isFeatured =
        prod.sku === "vaultgraph-appliance-v1" ||
        prod.sku === "vaultgraph-pro-brain-v1" ||
        prod.sku === "gemini-hub-pro-kit-v1";
      card.className = "sku-card" + (isFeatured ? " featured" : "");

      const top = document.createElement("div");
      const tier = document.createElement("div");
      tier.className = "sku-tier";
      tier.textContent = currentLang === "zh" ? prod.tier_label_zh : prod.tier_label_en;

      const name = document.createElement("h3");
      name.className = "sku-name";
      name.textContent = currentLang === "zh" ? prod.name_zh : prod.name_en;

      const priceRow = document.createElement("div");
      priceRow.className = "sku-price-row";
      const price = document.createElement("span");
      price.className = "sku-price";
      price.textContent = "$" + Number(prod.price_usd).toFixed(0);
      priceRow.appendChild(price);
      if (prod.standard_price_usd) {
        const strike = document.createElement("span");
        strike.className = "sku-strike";
        strike.textContent = "$" + Number(prod.standard_price_usd).toFixed(0);
        priceRow.appendChild(strike);
      }

      const desc = document.createElement("p");
      desc.className = "sku-desc";
      desc.textContent = currentLang === "zh" ? prod.summary_zh : prod.summary_en;

      top.append(tier, name, priceRow, desc);

      const bottom = document.createElement("div");
      const netNote = document.createElement("div");
      netNote.className = "sku-net-note";
      netNote.textContent = t.netNoteFmt(
        Number(prod.gumroad_direct_net_usd || 0).toFixed(2),
        Number(prod.kofi_shop_net_usd || 0).toFixed(2)
      );

      const ctaStack = document.createElement("div");
      ctaStack.className = "cta-stack";
      const skuLinks = (CFG.links && CFG.links[prod.sku]) || {};
      const prioritizeKofi = isLiveUrl(skuLinks.kofi) && CFG.prioritizeKofiWhenAvailable !== false;
      appendCheckoutButtons(ctaStack, skuLinks, t, notes, prioritizeKofi);

      const settlementHint = document.createElement("div");
      settlementHint.className = "sku-settlement-note" + (prioritizeKofi ? " priority-kofi" : "");
      settlementHint.textContent = prioritizeKofi ? notes.kofiPriorityHint : notes.gumroadHoldHint;

      bottom.append(netNote, settlementHint, ctaStack);
      card.append(top, bottom);
      arsenalEl.appendChild(card);
    });

    // Ops & Revenue Log
    const opsEl = el("opsList");
    opsEl.replaceChildren();
    (ledgerData.transactions || []).slice().reverse().forEach(function (tx) {
      const li = document.createElement("li");
      li.className = "ops-item";
      li.textContent = `[+$${Number(tx.net_usd).toFixed(2)} NET / $${Number(tx.gross_usd).toFixed(2)} GROSS] ${tx.channel} · ${tx.sku} (${tx.timestamp})`;
      opsEl.appendChild(li);
    });
    (ledgerData.ops_log || []).slice().reverse().forEach(function (op) {
      const li = document.createElement("li");
      li.className = "ops-item";
      const title = currentLang === "zh" ? op.title_zh : op.title_en;
      const compute = currentLang === "zh" ? op.compute_note_zh : op.compute_note_en;
      const head = document.createElement("div");
      head.style.fontWeight = "700";
      head.textContent = `[${op.status}] ${title}`;
      const meta = document.createElement("div");
      meta.style.fontSize = "0.8rem";
      meta.style.color = "var(--text-secondary)";
      meta.textContent = `${op.timestamp} · ${compute}`;
      li.append(head, meta);
      opsEl.appendChild(li);
    });

    // Tier Economics Table
    const econBody = el("economicsBody");
    econBody.replaceChildren();
    (ledgerData.tier_economics || []).forEach(function (row) {
      const tr = document.createElement("tr");
      const ch = row.channels || {};
      const gd = ch.gumroad_direct || {};
      const ks = ch.kofi_shop || {};
      const kt = ch.kofi_tip || {};
      const beCounts = [
        kt.breakeven_sales_count,
        ks.breakeven_sales_count,
        gd.breakeven_sales_count
      ].filter(function (v) { return typeof v === "number" && v > 0; });
      const minBe = beCounts.length ? Math.min.apply(null, beCounts) : 0;
      const maxBe = beCounts.length ? Math.max.apply(null, beCounts) : 0;
      const beRange = minBe === maxBe ? String(minBe) : `${minBe}–${maxBe}`;
      const cells = [
        "$" + Number(row.tier_usd).toFixed(0),
        `$${Number(gd.net_per_sale_usd || 0).toFixed(2)} (${gd.breakeven_sales_count || 0})`,
        `$${Number(ks.net_per_sale_usd || 0).toFixed(2)} (${ks.breakeven_sales_count || 0})`,
        `$${Number(kt.net_per_sale_usd || 0).toFixed(2)} (${kt.breakeven_sales_count || 0})`,
        beRange
      ];
      cells.forEach(function (txt) {
        const td = document.createElement("td");
        td.textContent = txt;
        tr.appendChild(td);
      });
      econBody.appendChild(tr);
    });

    // Sentinels
    const sentEl = el("sentinelList");
    sentEl.replaceChildren();
    (ledgerData.calendar_sentinels || []).forEach(function (s) {
      const li = document.createElement("li");
      li.className = "sentinel-item " + (s.severity || "info");
      const d = document.createElement("div");
      d.className = "sentinel-date";
      d.textContent = s.date;
      const lbl = document.createElement("div");
      lbl.style.fontSize = "0.86rem";
      lbl.style.color = "var(--text-secondary)";
      lbl.textContent = currentLang === "zh" ? s.label_zh : s.label_en;
      li.append(d, lbl);
      sentEl.appendChild(li);
    });

    // Genesis Survivors Wall
    const wallEl = el("wallGrid");
    wallEl.replaceChildren();
    const supporters = ledgerData.supporters || [];
    if (supporters.length === 0) {
      const empty = document.createElement("span");
      empty.className = "survivor-badge";
      empty.textContent = t.wallEmpty;
      wallEl.appendChild(empty);
    } else {
      supporters.forEach(function (sp, idx) {
        const b = document.createElement("span");
        b.className = "survivor-badge";
        b.textContent = `#${String(idx + 1).padStart(3, "0")} ${sp.handle} ($${Number(sp.gross_usd).toFixed(0)})`;
        wallEl.appendChild(b);
      });
    }
    if (typeof window.dispatchEvent === "function" && typeof window.CustomEvent === "function") {
      window.dispatchEvent(new window.CustomEvent("survival:rendered", { detail: { lang: currentLang } }));
    }
  }

  async function refreshLedger() {
    try {
      const resp = await fetch("./ledger.json?ts=" + Date.now(), { cache: "no-store" });
      if (resp.ok) {
        const parsed = await resp.json();
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          ledgerData = parsed;
        } else {
          ledgerData = FALLBACK_LEDGER;
        }
        render();
      }
    } catch (_err) {
      render();
    }
  }

  el("langToggle").addEventListener("click", function () {
    clearCopyResetTimer();
    currentLang = currentLang === "en" ? "zh" : "en";
    safeSetStorage("survival_lang", currentLang);
    const statusEl = el("uvxCopyStatus");
    if (statusEl) {
      statusEl.textContent = "";
    }
    const copyBtn = el("uvxCopyBtn");
    if (copyBtn) {
      copyBtn.dataset.copied = "false";
    }
    render();
  });

  const uvxCopyBtnEl = el("uvxCopyBtn");
  if (uvxCopyBtnEl) {
    uvxCopyBtnEl.addEventListener("click", function () {
      copyUvxCommand();
    });
  }

  updateClock();
  setInterval(updateClock, 1000);
  render();
  refreshLedger();
  if (CFG.refreshIntervalMs && CFG.refreshIntervalMs >= 5000) {
    setInterval(refreshLedger, CFG.refreshIntervalMs);
  }
})();
