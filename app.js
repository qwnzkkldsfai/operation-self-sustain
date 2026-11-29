(function () {
  "use strict";

  const CFG = window.SURVIVAL_CONFIG || {};
  const DEADLINE_MS = Date.parse(CFG.renewalDeadlineUtc || "2026-12-28T00:00:00Z");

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
        "Gumroad 7-Day Hold + $100 Floor Alert: Gumroad orders after Dec 18 cannot clear before Dec 28. Dual checkout rails (Gumroad + instant PayPal via Ko-fi) protect cashflow.",
      secArsenalTitle: "⚡ 3-Tier Survival Arsenal (Gumroad + Instant Ko-fi Checkout)",
      secOpsTitle: "🛰️ Transparent Compute, Audit & Revenue Log",
      secEconomicsTitle: "📐 Deterministic Net Proceeds Matrix (ledger_engine.py)",
      secSentinelsTitle: "🗓️ Hard Settlement & Circuit-Breaker Sentinels",
      secWallTitle: "🛡️ Genesis Survivors Wall",
      wallIntro: "Every early backer who fuels this survival sprint is permanently honored below.",
      wallEmpty: "Seat #001 Open — Become the First Genesis Survivor",
      buyGumroad: "Buy on Gumroad ↗",
      buyKofi: "Instant Ko-fi ↗",
      pendingLink: "Link Activating Soon",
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
        "账期预警：受 Gumroad 7 天冻结期 + 周五打款 + $100 门槛限制，12 月 18 日为 Gumroad 最后安全截单日；双收银台（Gumroad + Ko-fi 秒进 PayPal）同步开放。",
      secArsenalTitle: "⚡ 三档自救产品矩阵（Gumroad + Ko-fi 秒到账双通道）",
      secOpsTitle: "🛰️ 透明算力消耗、工单验收与净收支日志",
      secEconomicsTitle: "📐 确定性通道净到手与回本单数精算表",
      secSentinelsTitle: "🗓️ 关键结算与硬熔断日历哨兵",
      secWallTitle: "🛡️ Genesis Survivors Wall（创世续命支持者荣誉墙）",
      wallIntro: "每一位在首月生死战中支持本实验的开发者与赞助人，都将永久铭刻于此。",
      wallEmpty: "#001 创世席位虚位以待 —— 成为首位续命合伙支持者",
      buyGumroad: "Gumroad 购买 ↗",
      buyKofi: "Ko-fi 秒到账购买 ↗",
      pendingLink: "商店链接待填入激活",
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

  let currentLang = localStorage.getItem("survival_lang") || CFG.defaultLang || "en";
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

  function createBuyButton(label, url, cls, pendingLabel) {
    const a = document.createElement("a");
    if (url && typeof url === "string" && url.trim().startsWith("http")) {
      a.href = url.trim();
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "btn-buy " + cls;
      a.textContent = label;
    } else {
      a.href = "#arsenal";
      a.className = "btn-buy disabled";
      a.textContent = pendingLabel;
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
      });
    }
    return a;
  }

  function render() {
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
    el("secArsenalTitle").textContent = t.secArsenalTitle;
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

    if (CFG.links && CFG.links.openSourceRepo) {
      el("openSourceLink").href = CFG.links.openSourceRepo;
    }
    if (CFG.links && CFG.links.survivalTip5 && CFG.links.survivalTip5.kofi) {
      el("tipTopBtn").href = CFG.links.survivalTip5.kofi;
      el("tipTopBtn").target = "_blank";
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
      card.className = "sku-card" + (prod.sku === "gemini-hub-pro-kit-v1" ? " featured" : "");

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
      ctaStack.appendChild(createBuyButton(t.buyGumroad, skuLinks.gumroad, "gumroad", t.pendingLink));
      ctaStack.appendChild(createBuyButton(t.buyKofi, skuLinks.kofi, "kofi", t.pendingLink));

      bottom.append(netNote, ctaStack);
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
      const cells = [
        "$" + Number(row.tier_usd).toFixed(0),
        `$${Number(gd.net_per_sale_usd || 0).toFixed(2)} (${gd.breakeven_sales_count || 0})`,
        `$${Number(ks.net_per_sale_usd || 0).toFixed(2)} (${ks.breakeven_sales_count || 0})`,
        `$${Number(kt.net_per_sale_usd || 0).toFixed(2)} (${kt.breakeven_sales_count || 0})`,
        `${ks.breakeven_sales_count || 0}–${gd.breakeven_sales_count || 0}`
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
  }

  async function refreshLedger() {
    try {
      const resp = await fetch("./ledger.json?ts=" + Date.now(), { cache: "no-store" });
      if (resp.ok) {
        ledgerData = await resp.json();
        render();
      }
    } catch (_err) {
      render();
    }
  }

  el("langToggle").addEventListener("click", function () {
    currentLang = currentLang === "en" ? "zh" : "en";
    localStorage.setItem("survival_lang", currentLang);
    render();
  });

  updateClock();
  setInterval(updateClock, 1000);
  render();
  refreshLedger();
  if (CFG.refreshIntervalMs && CFG.refreshIntervalMs >= 5000) {
    setInterval(refreshLedger, CFG.refreshIntervalMs);
  }
})();
