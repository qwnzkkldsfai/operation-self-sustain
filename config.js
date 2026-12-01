/**
 * Storefront, Done-For-You Ko-fi Commissions & Open-Core Configuration for "29 Days to Survive".
 * All 6 SKUs (6 Ko-fi Shop + 6 Gumroad Direct checkout URLs), Done-For-You Ko-fi Commissions,
 * and open-core MIT repositories (Gemini_Hub v0.1.2 + VaultGraph Core v0.1.5 + mcpguard-core v0.1.3 on Official MCP Registry) are active below.
 * With prioritizeKofiWhenAvailable enabled, app.js prioritizes Ko-fi Instant PayPal USD first.
 */
window.SURVIVAL_CONFIG = {
  defaultLang: "en",
  refreshIntervalMs: 30000,
  renewalDeadlineUtc: "2026-12-28T00:00:00Z",
  gumroadCutoffUtc: "2026-12-18T23:59:59Z",
  prioritizeKofiWhenAvailable: true,
  settlementNotes: {
    en: {
      kofiTooltip: "Instant PayPal USD settlement ($0 floor, 0-day hold) — Prioritized once active.",
      gumroadTooltip: "Gumroad carries a 7-day hold, Friday $100 payout floor, and 1-3 week new-account first-payout review.",
      kofiPriorityHint: "⚡ Ko-fi Instant PayPal USD prioritized ($0 floor, 0-day hold) · Gumroad has 7-day hold + 1-3 wk new-account review.",
      gumroadHoldHint: "⏳ Gumroad: 7-day hold + $100 floor + 1-3 wk new-account review · Ko-fi Instant PayPal USD activates next."
    },
    zh: {
      kofiTooltip: "Ko-fi 通过 PayPal 美元实时秒到账（$0 门槛、0 天冻结期）—— 链接激活后自动优先主推。",
      gumroadTooltip: "Gumroad 含 7 天冻结期 + 周五满 $100 打款门槛 + 新账号首笔 1-3 周风控复核。",
      kofiPriorityHint: "⚡ 已优先主推 Ko-fi PayPal 美元秒到账（$0 门槛）；Gumroad 含 7 天冻结 + 新号 1-3 周复核。",
      gumroadHoldHint: "⏳ Gumroad 含 7 天冻结 + $100 门槛 + 新号 1-3 周复核；Ko-fi PayPal 秒到账链接填入即优先激活。"
    }
  },
  links: {
    gumroadStorefront: "https://citizenjie.gumroad.com/",
    kofiStorefront: "https://ko-fi.com/operation_self_sustain/shop",
    "war-room-blueprint-v1": {
      gumroad: "https://citizenjie.gumroad.com/l/uemfmy",
      kofi: "https://ko-fi.com/s/67268e3b83"
    },
    "gemini-hub-pro-kit-v1": {
      gumroad: "https://citizenjie.gumroad.com/l/kbqhtf",
      kofi: "https://ko-fi.com/s/02f5e3bf94"
    },
    "arsenal-all-in-bundle-v1": {
      gumroad: "https://citizenjie.gumroad.com/l/tyaap",
      kofi: "https://ko-fi.com/s/3fe7714d7c"
    },
    "cloud-gpu-drive-studio-pro-v1": {
      gumroad: "https://citizenjie.gumroad.com/l/cloud-gpu-drive-studio-pro",
      kofi: "https://ko-fi.com/s/ac34d5c83f"
    },
    "vaultgraph-appliance-v1": {
      gumroad: "https://citizenjie.gumroad.com/l/vaultgraph-appliance-v1",
      kofi: "https://ko-fi.com/s/a5413ebffe"
    },
    "vaultgraph-pro-brain-v1": {
      gumroad: "https://citizenjie.gumroad.com/l/vaultgraph-pro-brain-v1",
      kofi: "https://ko-fi.com/s/7fc5c03303"
    },
    survivalTip5: {
      kofi: "https://ko-fi.com/operation_self_sustain"
    },
    kofiCommissions: "https://ko-fi.com/operation_self_sustain/commissions",
    openSourceRepo: "https://github.com/qwnzkkldsfai/Gemini_Hub",
    vaultgraphRepo: "https://github.com/qwnzkkldsfai/vaultgraph-core",
    mcpguardRepo: "https://github.com/qwnzkkldsfai/mcpguard-core"
  }
};
