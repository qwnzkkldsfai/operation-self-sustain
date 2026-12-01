/**
 * Public Showcase, Done-For-You Engineering & Open-Core Configuration for "Operation Self-Sustain".
 * Supports Ko-fi (PayPal / Card) & Gumroad checkout across 6 engineering toolkits,
 * Done-For-You Ko-fi Shop & Commissions sprints, and MIT open-core repositories (Gemini_Hub v0.1.2,
 * VaultGraph Core v0.1.6, mcpguard-core v0.1.4).
 */
window.SURVIVAL_CONFIG = {
  defaultLang: "en",
  refreshIntervalMs: 30000,
  renewalDeadlineUtc: "2026-12-28T00:00:00Z",
  prioritizeKofiWhenAvailable: true,
  settlementNotes: {
    en: {
      kofiTooltip: "Instant digital checkout via Ko-fi (PayPal / Card).",
      gumroadTooltip: "Instant digital checkout & license delivery via Gumroad.",
      kofiPriorityHint: "Instant digital delivery · Ko-fi (PayPal / Card) & Gumroad supported.",
      gumroadHoldHint: "Instant digital delivery available via Gumroad & Ko-fi."
    },
    zh: {
      kofiTooltip: "支持通过 Ko-fi（PayPal / 银行卡）即时下单与交付。",
      gumroadTooltip: "支持通过 Gumroad 即时下单与自动发货。",
      kofiPriorityHint: "下单即时发货 · 全系支持 Ko-fi (PayPal / 银行卡) 与 Gumroad。",
      gumroadHoldHint: "支持通过 Gumroad 与 Ko-fi 即时下单获取。"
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
    freeEvalPack: "https://citizenjie.gumroad.com/l/vaultgraph-mcpguard-free-eval-pack",
    survivalTip5: {
      kofi: "https://ko-fi.com/operation_self_sustain"
    },
    kofiCommissions: "https://ko-fi.com/operation_self_sustain/commissions",
    openSourceRepo: "https://github.com/qwnzkkldsfai/Gemini_Hub",
    vaultgraphRepo: "https://github.com/qwnzkkldsfai/vaultgraph-core",
    mcpguardRepo: "https://github.com/qwnzkkldsfai/mcpguard-core"
  }
};
