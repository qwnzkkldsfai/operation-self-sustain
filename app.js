(function () {
  "use strict";

  const CFG = window.SURVIVAL_CONFIG || {};
  const DEADLINE_MS = Date.parse(CFG.renewalDeadlineUtc || "2026-12-28T00:00:00Z");
  const UVX_QUICKSTART_CMD = "uvx --from git+https://github.com/qwnzkkldsfai/vaultgraph-core vaultgraph-core self-check";
  let copyResetTimer = null;

  const I18N = {
    en: {
      liveBadge: "PUBLIC STUDIO LEDGER · OPERATION SELF-SUSTAIN",
      tipTop: "$5 Backer Support",
      langBtn: "中文 / EN",
      heroTitle: "29-Day Self-Funded Engineering Studio: Open-Core & Custom Automation",
      heroSub:
        "Self-funded public engineering challenge powered by local RTX 4090 compute and 100% permissive MIT/Apache-2.0 open-core software — shipping developer utilities, reproducible benchmarks, and custom client sprints before 2026-12-28T00:00:00Z.",
      netEarnedFmt: (earned, target, pct) => `$${earned} / $${target} Challenge Goal (${pct}%)`,
      remainingFmt: (rem) => `$${rem} to target`,
      lblSettled: "Revenue Earned",
      lblPending: "Monthly Target",
      lblOssCount: "Open-Core MCPs",
      valOssCount: "3 MIT Repos",
      countdownHeading: "COUNTDOWN TO CHALLENGE DEADLINE (2026-12-28 00:00 UTC)",
      units: ["DAYS", "HOURS", "MINS", "SECS"],
      cutoffBanner:
        "Instant Digital Delivery: All engineering toolkits and custom automation sprints support checkout via Ko-fi (PayPal / Card) or Gumroad.",
      mcpRegistryBadge: "Official MCP Registry: io.github.qwnzkkldsfai/vaultgraph-core · v0.1.6 (mcpb + oci)",
      uvxQuickstartTitle: "VaultGraph Core (MIT) · 1-Line Zero-Setup Quickstart",
      uvxQuickstartMeta:
        "Sample Golden Eval: +50.00 pp Coverage@2 in <1s at $0 API spend (Full 36-query Pro/Bundle benchmark: 91.11% Precision@5).",
      uvxMetricPills: [
        "+50.00 pp Coverage@2 (sample)",
        "<1s runtime",
        "$0 API spend",
        "Official MCP Registry v0.1.6 (mcpb + oci)"
      ],
      uvxCopyBtn: "Copy Command",
      uvxCopiedBtn: "Copied ✓",
      uvxCopiedStatus: "Copied to clipboard",
      uvxCopyFailedStatus: "Select & copy command manually",
      dfyBadge: "DONE-FOR-YOU ENGINEERING & AI SPRINTS · KO-FI SHOP & COMMISSIONS OPEN",
      dfyTitle: "⚡ Proof-First Compute Deliverables & Bespoke Automation Sprints",
      dfyMeta:
        "Live RTX 4090 Qwen2.5-7B Showcase (0.00% -> 85.00% Exact Match / 100.00% Citation Recall, $0 API) alongside 20 playable commission & automation demos (MCPGuard 9/9 security audit, 0-AGPL Clean JSONL/GraphRAG 91.11% P@5, Q4_K_M GGUF 100% strict JSON, WCAG 2.2 AA & keyboard .diff #poc19, n8n HMAC/DLQ, 9:16 XMEML Shorts, light-mode pixel thumbnails & fact-cited carousels). Direct instant PayPal/Card checkout open across Ko-fi Commissions ($79+ MCP Audit, $79+ PDF->RAG, $99+ Domain LoRA), Ko-fi Shop, $79 Tier A, Tip Hub, and Gumroad ($0+ Free Eval Pack).",
      dfyCard1Tier: "$79 STARTER · $149 ENTERPRISE",
      dfyCard1Title: "Clean-Room PDF/Docs -> JSONL & Offline RAG",
      dfyCard1Desc: "Zero-AGPL Docling/pdfplumber extraction + embedded Qdrant/Graph snapshot + 36-query Precision@5 (91.11%) eval report.",
      dfyCard1Link: "See #3 Clean JSONL + RAG Proof →",
      dfyCard2Tier: "$99 (<=8B) · $179 (14B+)",
      dfyCard2Title: "Domain LoRA / QLoRA + GGUF + Eval Harness",
      dfyCard2Desc: "Finished SafeTensors adapters, Q4_K_M GGUF, Ollama Modelfile & strict JSON schema (100% unseen holdout) benchmark.",
      dfyCard2Link: "See #2 RTX 4090 QLoRA -> GGUF Proof →",
      dfyCard3Tier: "$79 N8N / MCP AUDIT · $149 SPRINT",
      dfyCard3Title: "n8n Webhooks, Custom MCP & Video/Carousel Systems",
      dfyCard3Desc: "MCPGuard SARIF 2.1.0 + 9/9 probe lock (#mcpguard-audit), HMAC/DLQ n8n (#poc15), XMEML Shorts (#poc16), or carousels (#poc18).",
      dfyCard3Link: "See #1 MCPGuard Audit Proof →",
      dfyCtaBtn: "Browse Ko-fi Engineering Shop ↗",
      dfyCommissionsBtn: "Request Custom Sprint ($79+ Commissions · Open) ↗",
      dfyDirectStoreBtn: "$79 Tier A Checkout ↗",
      dfyTipFallbackBtn: "Ko-fi Store & Tip Hub ↗",
      dfyFreePackBtn: "Free $0+ RAG + Security Pack ↗",
      dfyGumroadBtn: "Gumroad Storefront ↗",
      uvxFreePackBtn: "Free $0+ Eval Pack (MIT Zip) ↗",
      pgCtaFreePack: "Try Free $0+ Eval Pack ↗",
      dfyDemosLink: "20 Live Client Demos →",
      dfyN8nDemoLink: "n8n HMAC & Airtable (#poc15) →",
      dfyVideoDemoLink: "Reels, XMEML & Carousels (#poc18) →",
      dfyGuidesLink: "3 Engineering Guides →",
      dfyMcpGuardLink: "MIT Security: mcpguard-core v0.1.4 ↗",
      secArsenalTitle: "⚡ 6 Engineering Toolkits & Automation Drops (Ko-fi & Gumroad)",
      secArsenalTitleFmt: (n) => `⚡ ${n} Engineering Toolkits & Automation Drops (Ko-fi & Gumroad)`,
      secReleasesTitle: "🚀 Open-Core Releases & Verified Case Studies",
      secWallTitle: "🛡️ Community Backers Wall",
      wallIntro: "Every supporter who backs this clean-room open-core engineering challenge is permanently credited below.",
      wallEmpty: "Seat #001 Open — Become the First Community Backer",
      buyGumroad: "Gumroad ↗",
      buyKofi: "Ko-fi Checkout ↗",
      buyKofiPriority: "Get on Ko-fi ↗",
      pendingLink: "Link Activating Soon",
      kofiTooltip: "Instant digital checkout via Ko-fi (PayPal / Card).",
      gumroadTooltip: "Instant digital checkout & license delivery via Gumroad.",
      kofiPriorityHint: "Instant digital delivery · Ko-fi (PayPal / Card) & Gumroad supported.",
      gumroadHoldHint: "Instant digital delivery available via Gumroad & Ko-fi.",
      footerLeft: "Operation Self-Sustain · Clean-Room MIT/Apache-2.0 Engineering Studio",
      syncedFmt: (ts) => `Catalog synced: ${ts}`
    },
    zh: {
      liveBadge: "公开工程挑战工作室 · OPERATION SELF-SUSTAIN",
      tipTop: "$5 咖啡支持",
      langBtn: "EN / 中文",
      heroTitle: "29 天自负盈亏工程挑战：开源工具矩阵与定制自动化交付",
      heroSub:
        "基于本地 RTX 4090 算力与 100% 商业友好 MIT/Apache-2.0 开源栈的公开工程实验：在 2026-12-28T00:00:00Z 前凭真实开发者套件与定制交付完成 US$199.99 挑战目标。",
      netEarnedFmt: (earned, target, pct) => `$${earned} / $${target} 挑战总目标 (${pct}%)`,
      remainingFmt: (rem) => `距离挑战目标还差 $${rem}`,
      lblSettled: "已达成收入",
      lblPending: "挑战月度目标",
      lblOssCount: "开源 MCP 生态",
      valOssCount: "3 个 MIT 开源仓",
      countdownHeading: "距离本期挑战截止倒计时 (2026-12-28 00:00 UTC)",
      units: ["天", "时", "分", "秒"],
      cutoffBanner:
        "下单交付说明：全系工程套件与按单定制服务均支持 Ko-fi (PayPal / 银行卡) 与 Gumroad 即时获取。",
      mcpRegistryBadge: "官方 MCP Registry 已激活: io.github.qwnzkkldsfai/vaultgraph-core · v0.1.6 (mcpb + oci)",
      uvxQuickstartTitle: "VaultGraph Core (MIT) · 零配置一行极速体验",
      uvxQuickstartMeta:
        "Sample 评测基准：+50.00 pp Coverage@2 · <1s · $0 API 消耗（完整 36 题 Pro/全家桶基准：91.11% Precision@5）。",
      uvxMetricPills: [
        "样本集 +50.00 pp Coverage@2",
        "<1s 极速完成",
        "$0 API 零费用",
        "官方 MCP Registry v0.1.6 (mcpb + oci)"
      ],
      uvxCopyBtn: "复制命令",
      uvxCopiedBtn: "已复制 ✓",
      uvxCopiedStatus: "已复制到剪贴板",
      uvxCopyFailedStatus: "请手动选中命令复制",
      dfyBadge: "按单交付定制工程与 AI 算力服务 · KO-FI 商店与 COMMISSIONS 全双开",
      dfyTitle: "⚡ 先验实测案例再合作：成品交付工坊与自动化定制",
      dfyMeta:
        "RTX 4090 Qwen2.5-7B 实测基准（0.00% -> 85.00% Exact Match / 100% 引文召回，$0 API）配套 20 个可播放委托与自动化实测演示（MCPGuard 9/9 安全锁、零 AGPL Clean JSONL/GraphRAG 91.11% P@5、Q4_K_M GGUF 100% 严格 JSON、WCAG 2.2 AA 与键盘无障碍修复补丁 #poc19、n8n HMAC/DLQ、双流 XMEML 竖屏短视频、浅色极简像素封面与溯源信息图）。现已全面开放 Ko-fi Commissions 定制接单（$79+ MCP 审计 / $79+ PDF->RAG / $99+ 垂直 LoRA 微调）、Ko-fi 即时商店、$79 Tier A、Ko-fi 打赏主页及 Gumroad（$0+ 免费评测合集）。",
      dfyCard1Tier: "$79 起步版 · $149 企业级",
      dfyCard1Title: "零 AGPL 杂乱文档清洗 -> JSONL 与离线 RAG",
      dfyCard1Desc: "Docling/pdfplumber 表格提取 + 内嵌 Qdrant/Graph 快照 + 36 题 Precision@5 (91.11%) 评测报告。",
      dfyCard1Link: "查看 #3 洁净 JSONL + RAG 实证 →",
      dfyCard2Tier: "$99 (<=8B) · $179 (14B+)",
      dfyCard2Title: "垂直领域 LoRA / QLoRA 微调 + GGUF + 评测套件",
      dfyCard2Desc: "交付 SafeTensors 权重、Q4_K_M GGUF 量化模型、Modelfile 及严格 JSON (100% 保留集) 对比报表。",
      dfyCard2Link: "查看 #2 RTX 4090 QLoRA -> GGUF 实证 →",
      dfyCard3Tier: "$79 审计 / n8n · $149 定制冲刺",
      dfyCard3Title: "n8n 工作流、定制 MCP 与溯源视频/封面工程流",
      dfyCard3Desc: "MCPGuard SARIF + 9/9 防护锁 (#mcpguard-audit)、双向 HMAC/DLQ n8n (#poc15)、XMEML 短视频 (#poc16) 或溯源信息图 (#poc18)。",
      dfyCard3Link: "查看 #1 MCPGuard 审计实证 →",
      dfyCtaBtn: "浏览 Ko-fi 即时交付商店 ↗",
      dfyCommissionsBtn: "预约按单定制冲刺 ($79+ Commissions 已开放) ↗",
      dfyDirectStoreBtn: "$79 Tier A 直拍结账 ↗",
      dfyTipFallbackBtn: "Ko-fi 商店与打赏主页 ↗",
      dfyFreePackBtn: "免费领取 $0+ 评测合集 ↗",
      dfyGumroadBtn: "Gumroad 商店直达 ↗",
      uvxFreePackBtn: "免费领 $0+ 离线评测包 ↗",
      pgCtaFreePack: "免费体验 $0+ 评测引流包 ↗",
      dfyDemosLink: "20 个实测视频与案例库 →",
      dfyN8nDemoLink: "n8n 双向签名与同步 (#poc15) →",
      dfyVideoDemoLink: "短视频/XMEML/溯源图 (#poc18) →",
      dfyGuidesLink: "3 篇工程技术白皮书 →",
      dfyMcpGuardLink: "MIT 安全守门员: mcpguard-core v0.1.4 ↗",
      secArsenalTitle: "⚡ 6 款工程化套件与开发武器库（Ko-fi 与 Gumroad 即时交付）",
      secArsenalTitleFmt: (n) => `⚡ ${n} 款工程化套件与开发武器库（Ko-fi 与 Gumroad 即时交付）`,
      secReleasesTitle: "🚀 开源仓库近期发布与可复现案例库",
      secWallTitle: "🛡️ Community Backers Wall（创世支持者荣誉墙）",
      wallIntro: "每一位赞助支持本清洁开源工程实验的开发者与客户，都将永久铭刻于此。",
      wallEmpty: "#001 创世席位虚位以待 —— 成为首位社区支持者",
      buyGumroad: "Gumroad 购买 ↗",
      buyKofi: "Ko-fi 获取 ↗",
      buyKofiPriority: "Ko-fi 获取 ↗",
      pendingLink: "商店链接待填入激活",
      kofiTooltip: "支持通过 Ko-fi（PayPal / 银行卡）即时下单与交付。",
      gumroadTooltip: "支持通过 Gumroad 即时下单与自动发货。",
      kofiPriorityHint: "下单即时发货 · 全系支持 Ko-fi (PayPal / 银行卡) 与 Gumroad。",
      gumroadHoldHint: "支持通过 Gumroad 与 Ko-fi 即时下单获取。",
      footerLeft: "Operation Self-Sustain · Clean-Room MIT/Apache-2.0 工程工作室",
      syncedFmt: (ts) => `目录更新时间: ${ts}`
    }
  };

  const FALLBACK_LEDGER = {
    updated_at: "2026-12-03T06:34:00Z",
    balances: {
      target_net_usd: 199.99,
      settled_net_usd: 0.66,
      pending_net_usd: 0.0,
      total_net_earned_usd: 0.66,
      remaining_net_usd: 199.33,
      progress_pct: 0.33
    },
    product_catalog: [],
    public_releases: [],
    transactions: [],
    supporters: []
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
    el("lblSettled").textContent = t.lblSettled;
    el("lblPending").textContent = t.lblPending;
    el("lblOssCount").textContent = t.lblOssCount;
    el("valOssCount").textContent = t.valOssCount;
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
      ["dfyCard1Link", t.dfyCard1Link],
      ["dfyCard2Tier", t.dfyCard2Tier],
      ["dfyCard2Title", t.dfyCard2Title],
      ["dfyCard2Desc", t.dfyCard2Desc],
      ["dfyCard2Link", t.dfyCard2Link],
      ["dfyCard3Tier", t.dfyCard3Tier],
      ["dfyCard3Title", t.dfyCard3Title],
      ["dfyCard3Desc", t.dfyCard3Desc],
      ["dfyCard3Link", t.dfyCard3Link],
      ["dfyCtaBtn", t.dfyCtaBtn],
      ["dfyCommissionsBtn", t.dfyCommissionsBtn],
      ["dfyDirectStoreBtn", t.dfyDirectStoreBtn],
      ["dfyTipFallbackBtn", t.dfyTipFallbackBtn],
      ["dfyFreePackBtn", t.dfyFreePackBtn],
      ["uvxFreePackBtn", t.uvxFreePackBtn],
      ["pgCtaFreePack", t.pgCtaFreePack],
      ["dfyGumroadBtn", t.dfyGumroadBtn],
      ["dfyDemosLink", t.dfyDemosLink],
      ["dfyN8nDemoLink", t.dfyN8nDemoLink],
      ["dfyVideoDemoLink", t.dfyVideoDemoLink],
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
    el("secReleasesTitle").textContent = t.secReleasesTitle;
    el("secWallTitle").textContent = t.secWallTitle;
    el("wallIntro").textContent = t.wallIntro;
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
      (CFG.links && CFG.links.kofiStorefront !== undefined) ? CFG.links.kofiStorefront : "https://ko-fi.com/operation_self_sustain/shop"
    );
    wireSafeExternalLink(
      "dfyCommissionsBtn",
      (CFG.links && CFG.links.kofiCommissions !== undefined) ? CFG.links.kofiCommissions : "https://ko-fi.com/operation_self_sustain/commissions"
    );
    wireSafeExternalLink(
      "dfyDirectStoreBtn",
      (CFG.links && CFG.links["vaultgraph-appliance-v1"] && CFG.links["vaultgraph-appliance-v1"].kofi !== undefined)
        ? CFG.links["vaultgraph-appliance-v1"].kofi
        : "https://ko-fi.com/s/a5413ebffe"
    );
    wireSafeExternalLink(
      "dfyTipFallbackBtn",
      (CFG.links && CFG.links.survivalTip5 && CFG.links.survivalTip5.kofi !== undefined)
        ? CFG.links.survivalTip5.kofi
        : "https://ko-fi.com/operation_self_sustain"
    );
    wireSafeExternalLink(
      "dfyGumroadBtn",
      "https://citizenjie.gumroad.com/"
    );
    wireSafeExternalLink(
      "dfyMcpGuardLink",
      (CFG.links && CFG.links.mcpguardRepo !== undefined) ? CFG.links.mcpguardRepo : "https://github.com/qwnzkkldsfai/mcpguard-core"
    );
    const freeEvalPackUrl = (CFG.links && CFG.links.freeEvalPack !== undefined)
      ? CFG.links.freeEvalPack
      : "https://citizenjie.gumroad.com/l/vaultgraph-mcpguard-free-eval-pack";
    wireSafeExternalLink("uvxFreePackBtn", freeEvalPackUrl);
    wireSafeExternalLink("pgCtaFreePack", freeEvalPackUrl);
    wireSafeExternalLink("dfyFreePackBtn", freeEvalPackUrl);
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
    el("valPending").textContent = "$" + Number(bal.target_net_usd || 199.99).toFixed(2);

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
      const ctaStack = document.createElement("div");
      ctaStack.className = "cta-stack";
      const skuLinks = (CFG.links && CFG.links[prod.sku]) || {};
      const prioritizeKofi = isLiveUrl(skuLinks.kofi) && CFG.prioritizeKofiWhenAvailable !== false;
      appendCheckoutButtons(ctaStack, skuLinks, t, notes, prioritizeKofi);

      const settlementHint = document.createElement("div");
      settlementHint.className = "sku-settlement-note" + (prioritizeKofi ? " priority-kofi" : "");
      settlementHint.textContent = prioritizeKofi ? notes.kofiPriorityHint : notes.gumroadHoldHint;

      bottom.append(settlementHint, ctaStack);
      card.append(top, bottom);
      arsenalEl.appendChild(card);
    });

    // Public Open-Core Releases & Case Studies (zero internal backlog or margin data)
    const releasesEl = el("publicReleasesList");
    if (releasesEl) {
      releasesEl.replaceChildren();
      (ledgerData.public_releases || []).forEach(function (rel) {
        const li = document.createElement("li");
        li.className = "ops-item";
        const titleText = currentLang === "zh" ? rel.title_zh : rel.title_en;
        const noteText = currentLang === "zh" ? rel.note_zh : rel.note_en;
        const head = document.createElement("div");
        head.style.fontWeight = "700";
        if (isLiveUrl(rel.url)) {
          const link = document.createElement("a");
          link.href = rel.url.trim();
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.style.color = "var(--accent-cyan)";
          link.textContent = titleText + " ↗";
          head.appendChild(link);
        } else {
          head.textContent = titleText;
        }
        const meta = document.createElement("div");
        meta.style.fontSize = "0.8rem";
        meta.style.color = "var(--text-secondary)";
        meta.textContent = `${rel.date} · ${noteText}`;
        li.append(head, meta);
        releasesEl.appendChild(li);
      });
    }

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
