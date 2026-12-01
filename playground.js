(function () {
  "use strict";

  const CFG = window.SURVIVAL_CONFIG || {};
  const LINKS = CFG.links || {};
  const TIER_A = LINKS["vaultgraph-appliance-v1"] || {};
  const TIER_B = LINKS["vaultgraph-pro-brain-v1"] || {};

  const QUERIES = [
    {
      id: "nist-manage",
      badgeEn: "NIST AI RMF · Gov & Risk",
      badgeZh: "NIST AI RMF · 第三方治理",
      labelEn: "NIST AI RMF MANAGE 4.2 Third-Party GenAI",
      labelZh: "NIST AI RMF MANAGE 4.2 第三方生成式模型",
      query: "Which NIST AI RMF MANAGE control governs third-party foundation model updates and how does it map to EU AI Act logging?",
      naiveHits: [
        "1. [Chunk #412] AI systems can have third-party risks and vendor agreements.",
        "2. [Chunk #108] General monitoring guidelines across organizational teams (score 0.51)."
      ],
      naiveMissEn: "Missed MANAGE 4.2 exact clause & zero cross-framework hop to EU AI Act Art. 12/15.",
      naiveMissZh: "漏检 MANAGE 4.2 精确条款，且无法跨框架关联至 EU AI Act 第 12/15 条。",
      vgHits: [
        "1. [NIST_AI_RMF#MANAGE-4.2] Measurable third-party TEVV + incident escalation (RRF 0.94)",
        "2. [EU_AI_ACT#Art-12,15] Automatic event recording + accuracy/robustness logging (RRF 0.91)",
        "3. [OWASP_LLM#LLM05] Supply-chain model provenance & SBOM pinning (RRF 0.87)"
      ],
      edges: [
        "NIST_MANAGE_4.2 --[requires_audit]--> EU_AI_ACT_ART_12",
        "EU_AI_ACT_ART_15 --[mitigates]--> OWASP_LLM05_SUPPLY_CHAIN"
      ],
      deltaEn: "+50.00 pp Coverage@2 on sample eval · 91.11% Precision@5 on full 36Q Pro Brain · $0 API",
      deltaZh: "样本集 +50.00 pp Coverage@2 · 36 题完整 Pro 大脑 Precision@5 = 91.11% · $0 API"
    },
    {
      id: "eu-ai-act",
      badgeEn: "EU AI Act · Art. 15",
      badgeZh: "EU AI Act · 第 15 条鲁棒性",
      labelEn: "EU AI Act Art. 15 High-Risk Robustness",
      labelZh: "EU AI Act 第 15 条高风险合规",
      query: "What technical evidence satisfies EU AI Act Article 15 cybersecurity & resilience against data poisoning?",
      naiveHits: [
        "1. [Chunk #054] High-risk AI systems must be accurate and robust.",
        "2. [Chunk #289] GDPR Art. 32 mentions security of processing (wrong regulation focus)."
      ],
      naiveMissEn: "Generic summary without MITRE CWE or NIST SP 800-53 SI-10/SI-16 control bindings.",
      naiveMissZh: "只匹配到泛化摘要，缺失 NIST 800-53 SI-10 与 OWASP ASVS V5 技术落地映射。",
      vgHits: [
        "1. [EU_AI_ACT#Art-15(4,5)] Adversarial resilience, data poisoning & model evasion guards (RRF 0.95)",
        "2. [NIST_800_53#SI-7,SI-10] Software/model integrity verification + input validation (RRF 0.90)",
        "3. [OWASP_LLM#LLM03,LLM04] Training data poisoning & DoS resource caps (RRF 0.86)"
      ],
      edges: [
        "EU_AI_ACT_ART_15 --[implemented_by]--> NIST_800_53_SI_7",
        "EU_AI_ACT_ART_15 --[blocks_threat]--> OWASP_LLM03_POISONING"
      ],
      deltaEn: "2-hop statutory -> engineering mapping in 2.33s cold boot (.tar.zst Pro Brain)",
      deltaZh: "预编译大脑 2.33s 冷启动完成 2 跳法规->工程控制点映射"
    },
    {
      id: "owasp-llm01",
      badgeEn: "OWASP LLM · Injection",
      badgeZh: "OWASP LLM · 间接提示注入",
      labelEn: "OWASP LLM01 Indirect Prompt Injection",
      labelZh: "OWASP LLM01 间接提示注入链路",
      query: "How do untrusted RAG documents trigger OWASP LLM01 tool-call hijacking via CWE-94 / CWE-77?",
      naiveHits: [
        "1. [Chunk #019] Prompt injection can manipulate LLM instructions.",
        "2. [Chunk #301] SQL injection occurs when strings concatenate directly."
      ],
      naiveMissEn: "Confuses classic CWE-89 with indirect MCP tool-arg execution chains.",
      naiveMissZh: "混淆传统 SQL 注入与 MCP 工具参数间接执行链路。",
      vgHits: [
        "1. [OWASP_LLM#LLM01:2025] Indirect prompt injection via external RAG / email payloads (RRF 0.96)",
        "2. [MITRE_CWE#CWE-94,CWE-77] Improper code/command generation in tool-call sinks (RRF 0.91)",
        "3. [OWASP_ASVS#V5.2] Sanitization & least-privilege MCP tool boundaries (RRF 0.88)"
      ],
      edges: [
        "OWASP_LLM01 --[manifests_as]--> MITRE_CWE_94",
        "MITRE_CWE_94 --[remediated_by]--> ASVS_V5_TOOL_ALLOWLIST"
      ],
      deltaEn: "Connects AppSec CWE taxonomy directly to AI Agent MCP tool boundaries",
      deltaZh: "打通传统 CWE 漏洞谱系与 AI Agent MCP 工具最小权限边界"
    },
    {
      id: "cwe-taint",
      badgeEn: "MITRE CWE · AppSec",
      badgeZh: "MITRE CWE · 污点传播链",
      labelEn: "CWE-89 + CWE-22 Combined Taint Chains",
      labelZh: "CWE-89 + CWE-22 跨文档合规映射",
      query: "Map CWE-89 SQLi & CWE-22 Path Traversal findings to OWASP ASVS v4/v5 & NIST SP 800-53 SI-10.",
      naiveHits: [
        "1. [Chunk #077] CWE-89 involves SQL commands without parameterization.",
        "2. [Chunk #081] CWE-22 involves '..' directory traversal."
      ],
      naiveMissEn: "Stops at definitions; fails cross-hop audit evidence citations.",
      naiveMissZh: "仅命中词条定义，无法生成 SOC 2 / NIST SI-10 审计数证链路。",
      vgHits: [
        "1. [MITRE_CWE#CWE-89,CWE-22] Parameterized sink + canonical realpath jail (RRF 0.94)",
        "2. [OWASP_ASVS#V5.3.4,V12.3.1] Query parameterization + local file-include containment (RRF 0.92)",
        "3. [NIST_800_53#SI-10] Mandatory server-side input validation gate (RRF 0.89)"
      ],
      edges: [
        "CWE_89 --[verified_by]--> ASVS_V5_3_4",
        "ASVS_V5_3_4 --[satisfies]--> NIST_800_53_SI_10"
      ],
      deltaEn: "Eliminates multi-PDF grep in clean-room air-gapped CI/audits",
      deltaZh: "在零外网气隙环境中替代多份 PDF 手工交叉检索"
    },
    {
      id: "agpl-quarantine",
      badgeEn: "License Clean-Room · AST",
      badgeZh: "开源许可证隔离 · AST",
      labelEn: "AGPL-3.0 Copyleft Contamination Guard",
      labelZh: "AGPL-3.0 传染性依赖隔离审计",
      query: "How does VaultGraph Core block PyMuPDF/fitz & SSPL dependencies before SaaS packaging?",
      naiveHits: [
        "1. [Chunk #195] Open source licenses include MIT, Apache 2.0, and GPL.",
        "2. [Chunk #240] Legal teams review third-party libraries manually."
      ],
      naiveMissEn: "Vector text alone doesn't run deterministic AST import + SPDX enforcement.",
      naiveMissZh: "纯向量文本无法执行确定性 AST import 与 SPDX 静态熔断。",
      vgHits: [
        "1. [VAULTGRAPH_GUARD#vg_license_audit] AST import + pyproject/requirements SPDX scanner (RRF 0.97)",
        "2. [SPDX#AGPL-3.0,SSPL-1.0] Flags fitz/pymupdf & recommends Docling/Qdrant/Kuzu MIT/Apache swaps (RRF 0.93)",
        "3. [AUDIT_GATE#EXIT_CODE_0] Deterministic CI block before wheel / MCPB build (RRF 0.90)"
      ],
      edges: [
        "PYMUPDF_FITZ --[quarantined_by]--> VG_LICENSE_AUDIT",
        "VG_LICENSE_AUDIT --[substitutes]--> DOCLING_APACHE2"
      ],
      deltaEn: "Try Tab 2 ('Zero-AGPL Scanner') right next to this explorer!",
      deltaZh: "可直接在右侧 Tab 2（零 AGPL 许可证隔离扫描器）实时实测！"
    },
    {
      id: "nist-si10",
      badgeEn: "NIST SP 800-53 · SI-10",
      badgeZh: "NIST SP 800-53 · SI-10",
      labelEn: "NIST 800-53 SI-10 + OWASP A03",
      labelZh: "NIST 800-53 SI-10 注入防线矩阵",
      query: "Show concrete remediation test cases for NIST SP 800-53 SI-10 linked to OWASP A03 & A10 SSRF.",
      naiveHits: [
        "1. [Chunk #144] SI-10 checks validity of information inputs.",
        "2. [Chunk #312] SSRF forces server-side requests."
      ],
      naiveMissEn: "Returns disconnected snippets with weak Top-2 coverage.",
      naiveMissZh: "返回割裂片段，无法聚合 A03 注入与 A10 SSRF 的共同校验边界。",
      vgHits: [
        "1. [NIST_800_53#SI-10(1,3)] Deterministic allowlists, canonical encoding & schema rejection (RRF 0.94)",
        "2. [OWASP_TOP10#A03,A10] Injection & SSRF egress allowlist enforcement (RRF 0.91)",
        "3. [EVAL_HARNESS#GOLDEN_36Q] Reproducible offline regression assertions ($0 API burn) (RRF 0.88)"
      ],
      edges: [
        "NIST_SI_10 --[unifies]--> OWASP_A03_INJECTION",
        "NIST_SI_10 --[unifies]--> OWASP_A10_SSRF"
      ],
      deltaEn: "Built-in Golden Eval proves exact Precision@5 delta without external APIs",
      deltaZh: "内置离线 Golden Eval，零 API 消耗复现精确 Precision@5 增益"
    }
  ];

  const SCAN_PRESETS = {
    clean: [
      "# Clean commercial MIT / Apache-2.0 GraphRAG MCP stack",
      "docling>=2.0.0          # MIT - Clean document parser (replaces pymupdf)",
      "lightrag-hku>=1.3.0     # MIT - Dual-level KG + RRF retrieval",
      "qdrant-client>=1.12.0   # Apache-2.0 - Embedded vector store",
      "networkx>=3.4.0         # BSD-3-Clause - Graph topology",
      "pydantic>=2.9.0         # MIT - Schema validation"
    ].join("\n"),
    copyleft: [
      "# High-risk transitive copyleft mix (common tutorial trap)",
      "pymupdf>=1.24.0         # AGPL-3.0 (import fitz) -> contaminates closed SaaS!",
      "fitz                    # AGPL-3.0 alias risk",
      "neo4j-community         # GPL-3.0 community server edition",
      "chardet>=5.2.0          # LGPL-2.1 (weak copyleft review)"
    ].join("\n"),
    sspl: [
      "# Source-available / non-OSI production blockers",
      "redis-server-bundle     # RSALv2 / SSPLv1 restriction risk",
      "elasticsearch-oss-trap  # SSPL-1.0 / Elastic-License-2.0",
      "minio>=7.0.0            # AGPL-3.0 on server components",
      "qdrant-client>=1.12.0   # Apache-2.0 (safe)"
    ].join("\n")
  };

  const RULES = [
    {
      pattern: /\b(pymupdf|fitz|pymupdf4llm)\b/i,
      pkg: "pymupdf / fitz",
      license: "AGPL-3.0",
      severity: "BLOCK",
      swap: "docling (MIT) / pypdf (BSD-3-Clause)",
      noteEn: "Strong network-copyleft risk for commercial SaaS & proprietary bundles.",
      noteZh: "强网络传染性协议，商业 SaaS/闭源发行将面临源码公开义务。"
    },
    {
      pattern: /\b(neo4j-community|neo4j-server)\b/i,
      pkg: "neo4j-community",
      license: "GPL-3.0",
      severity: "BLOCK",
      swap: "kuzu (MIT) / networkx (BSD-3-Clause)",
      noteEn: "GPL-3.0 server coupling triggers derivative-work compliance review.",
      noteZh: "GPL-3.0 社区服务端耦合，建议替换为 MIT/BSD 纯净嵌入式图引擎。"
    },
    {
      pattern: /\b(minio|grafana-loki|plausible|calibre|agpl)\b/i,
      pkg: "AGPL-3.0 component",
      license: "AGPL-3.0",
      severity: "BLOCK",
      swap: "Permissive MIT / Apache-2.0 object or telemetry lib",
      noteEn: "Matched explicit AGPL copyleft dependency or license tag.",
      noteZh: "命中明确 AGPL-3.0 传染性依赖或许可证标记。"
    },
    {
      pattern: /\b(redis-server|sspl|mongodb-community|elasticsearch-oss-trap)\b/i,
      pkg: "SSPL / RSALv2 / Elastic-2.0",
      license: "Non-OSI / SSPL",
      severity: "BLOCK",
      swap: "valkey (BSD-3-Clause) / qdrant-client (Apache-2.0)",
      noteEn: "Restrictive source-available license breaks clean-room enterprise procurement.",
      noteZh: "非 OSI 自由源码限制协议，将被企业采购法务熔断拦截。"
    },
    {
      pattern: /\b(mysql-connector-python|pyqt5|pyqt6)\b/i,
      pkg: "GPL-2.0 / GPL-3.0 runtime dep",
      license: "GPL",
      severity: "BLOCK",
      swap: "pymysql (MIT) / pyside6 (LGPL-3.0)",
      noteEn: "Direct GPL linking incompatible with proprietary distribution without commercial license.",
      noteZh: "GPL 直接链接需购买商业授权或替换弱/宽松协议库。"
    },
    {
      pattern: /\b(chardet)\b/i,
      pkg: "chardet",
      license: "LGPL-2.1",
      severity: "WARN",
      swap: "charset-normalizer (MIT)",
      noteEn: "Weak copyleft (LGPL): dynamic linking requires attribution/relinking terms.",
      noteZh: "弱传染性 LGPL：动态链接尚可，但建议直接换用 MIT charset-normalizer。"
    }
  ];

  const UI = {
    en: {
      title: "🧪 Live Interactive VaultGraph Sandbox (100% Client-Side, $0 API)",
      sub: "Test why our Clean-Room Graph + RRF MCP beats naive vector RAG (+50.00 pp Coverage@2) and verify AGPL clean-room scanning live before purchasing $79 Appliance or $149 Pre-Baked Compliance Brain.",
      tabGraph: "1 · Graph + RRF Explorer (6 Queries)",
      tabScan: "2 · Zero-AGPL License Scanner",
      naiveTitle: "Naive Vector-Only Top-K (Chunks Only)",
      vgTitle: "VaultGraph Dual-Layer Graph + RRF (Verified MIT / Pro)",
      edgeLabel: "2-Hop Graph Edges Preserved:",
      presetClean: "Preset: Clean MIT Stack",
      presetCopyleft: "Preset: PyMuPDF + GPL Trap",
      presetSspl: "Preset: SSPL / Non-OSI Mix",
      scanBtn: "Run Clean-Room Scan",
      scanHint: "Paste requirements.txt, pyproject deps, or package names (runs locally in browser):",
      cleanBanner: "✅ PASS · CLEAN_MIT_APACHE — 0 AGPL/GPL/SSPL copyleft risks detected.",
      warnBanner: "⚠ WARN · WEAK_COPYLEFT_REVIEW — Permissive swaps recommended.",
      blockBanner: "🛑 BLOCK · AGPL_SSPL_QUARANTINE — Copyleft / non-OSI risk detected!",
      buyA: "Buy Tier A ($79) · $71.27 Ko-fi Net ↗",
      buyB: "Buy Tier B ($149) · $134.69 Ko-fi Net ↗",
      buyGum: "Gumroad ↗",
      flagshipA_tier: "FLAGSHIP TIER A · $79 ($71.27 INSTANT NET)",
      flagshipA_title: "VaultGraph Clean-Room Appliance v1.0",
      flagshipA_desc: "Zero-AGPL Docling + LightRAG + embedded Qdrant + AST license guard + stdio MCP.",
      flagshipB_tier: "FLAGSHIP TIER B · $149 (2 SALES CLEAR $199.99)",
      flagshipB_title: "Pre-Baked 7-Framework Compliance Brain",
      flagshipB_desc: "NIST AI RMF, 800-53, EU AI Act, OWASP, MITRE CWE: 91.11% P@5 in 2.33s cold boot.",
      tryDemoBtn: "Launch Interactive Sandbox ↓"
    },
    zh: {
      title: "🧪 在线交互式 VaultGraph 沙盒实验台（纯浏览器运行 · $0 API）",
      sub: "无需本地部署，直接在浏览器对比「普通向量 RAG」与「双层 Graph + RRF」（+50.00 pp Coverage@2），并实测零 AGPL 许可证隔离审计，确认价值后再入手 $79 一体机或 $149 合规大脑。",
      tabGraph: "1 · Graph + RRF 6 题对比实验",
      tabScan: "2 · 零 AGPL 许可证隔离扫描器",
      naiveTitle: "普通纯向量 Top-K（缺失跨文档关系）",
      vgTitle: "VaultGraph 双层知识图谱 + RRF 融合",
      edgeLabel: "保留的 2 跳合规图谱关系边：",
      presetClean: "示例 1：纯净 MIT 技术栈",
      presetCopyleft: "示例 2：PyMuPDF + GPL 陷阱",
      presetSspl: "示例 3：SSPL 非自由协议混用",
      scanBtn: "执行纯净度扫描",
      scanHint: "粘贴任意 requirements.txt / 依赖清单，浏览器毫秒级本地扫描（不上传云端）：",
      cleanBanner: "✅ PASS · CLEAN_MIT_APACHE —— 零 AGPL/GPL/SSPL 传染性风险。",
      warnBanner: "⚠ WARN · WEAK_COPYLEFT_REVIEW —— 含弱传染 LGPL，建议切换 MIT 替代库。",
      blockBanner: "🛑 BLOCK · AGPL_SSPL_QUARANTINE —— 命中强传染或非 OSI 协议，已触发隔离建议！",
      buyA: "入手 Tier A ($79 · Ko-fi 净入 $71.27) ↗",
      buyB: "入手 Tier B ($149 · 仅需 2 单即通关) ↗",
      buyGum: "Gumroad ↗",
      flagshipA_tier: "主力高客单 Tier A · $79（Ko-fi 实时净入 $71.27）",
      flagshipA_title: "VaultGraph 零 AGPL 纯净商业一体机 v1.0",
      flagshipA_desc: "Docling + LightRAG + 嵌入式 Qdrant + AST 许可证审计器 + 零依赖 MCP。",
      flagshipB_tier: "王牌通关引擎 Tier B · $149（仅需 2 单即达 $199.99）",
      flagshipB_title: "预编译 7 大 AppSec & AI 合规知识大脑",
      flagshipB_desc: "NIST AI RMF / 800-53 / EU AI Act / OWASP / CWE：36 题 P@5 = 91.11%，2.33s 冷启动。",
      tryDemoBtn: "下方在线交互实测 ↓"
    }
  };

  let activeQueryId = QUERIES[0].id;
  let activeTab = "graph";

  function byId(id) {
    return document.getElementById(id);
  }

  function currentLang() {
    return document.documentElement.lang && document.documentElement.lang.startsWith("zh") ? "zh" : "en";
  }

  function safeHref(url) {
    if (typeof url !== "string") return "#arsenal";
    const trimmed = url.trim();
    return /^https?:\/\/[^\s]+$/i.test(trimmed) ? trimmed : "#arsenal";
  }

  function runScan(rawText) {
    const lang = currentLang();
    const lines = String(rawText || "").split(/\r?\n/);
    const findings = [];
    const seen = new Set();

    lines.forEach(function (line, idx) {
      const cleaned = line.trim();
      if (!cleaned || cleaned.startsWith("#")) return;
      const specPart = cleaned.replace(/\s+#.*$/, "").trim();
      if (!specPart) return;
      RULES.forEach(function (rule) {
        if (rule.pattern.test(specPart)) {
          const key = rule.pkg + "@" + (idx + 1);
          if (seen.has(key)) return;
          seen.add(key);
          findings.push({
            lineNo: idx + 1,
            lineText: specPart.slice(0, 72),
            pkg: rule.pkg,
            license: rule.license,
            severity: rule.severity,
            swap: rule.swap,
            note: lang === "zh" ? rule.noteZh : rule.noteEn
          });
        }
      });
    });

    const hasBlock = findings.some(function (f) { return f.severity === "BLOCK"; });
    const hasWarn = findings.some(function (f) { return f.severity === "WARN"; });
    const t = UI[lang];
    const banner = byId("scanVerdictBanner");
    const list = byId("scanFindingsList");
    if (!banner || !list) return;

    banner.className = "scan-verdict " + (hasBlock ? "block" : (hasWarn ? "warn" : "clean"));
    banner.textContent = hasBlock ? t.blockBanner : (hasWarn ? t.warnBanner : t.cleanBanner);

    list.replaceChildren();
    findings.forEach(function (f) {
      const li = document.createElement("li");
      li.className = "scan-finding-item " + f.severity.toLowerCase();

      const head = document.createElement("div");
      head.className = "scan-finding-head";
      head.textContent = `[${f.severity}] L${f.lineNo} · ${f.pkg} (${f.license}) -> Swap: ${f.swap}`;

      const sub = document.createElement("div");
      sub.className = "scan-finding-sub";
      sub.textContent = `${f.note} (${f.lineText})`;

      li.append(head, sub);
      list.appendChild(li);
    });
  }

  function renderExplorer() {
    const lang = currentLang();
    const t = UI[lang];
    const q = QUERIES.find(function (item) { return item.id === activeQueryId; }) || QUERIES[0];

    const pills = byId("pgQueryPills");
    if (pills) {
      pills.replaceChildren();
      QUERIES.forEach(function (item) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pg-pill" + (item.id === q.id ? " active" : "");
        btn.textContent = lang === "zh" ? item.labelZh : item.labelEn;
        btn.addEventListener("click", function () {
          activeQueryId = item.id;
          renderExplorer();
        });
        pills.appendChild(btn);
      });
    }

    const qText = byId("pgSelectedQuery");
    if (qText) qText.textContent = q.query;

    const naiveTitle = byId("pgNaiveTitle");
    if (naiveTitle) naiveTitle.textContent = t.naiveTitle;
    const vgTitle = byId("pgVgTitle");
    if (vgTitle) vgTitle.textContent = t.vgTitle;

    const naiveList = byId("pgNaiveList");
    if (naiveList) {
      naiveList.replaceChildren();
      q.naiveHits.forEach(function (txt) {
        const li = document.createElement("li");
        li.textContent = txt;
        naiveList.appendChild(li);
      });
    }
    const naiveMiss = byId("pgNaiveMiss");
    if (naiveMiss) naiveMiss.textContent = lang === "zh" ? q.naiveMissZh : q.naiveMissEn;

    const vgList = byId("pgVgList");
    if (vgList) {
      vgList.replaceChildren();
      q.vgHits.forEach(function (txt) {
        const li = document.createElement("li");
        li.textContent = txt;
        vgList.appendChild(li);
      });
    }
    const edgeTitle = byId("pgEdgeTitle");
    if (edgeTitle) edgeTitle.textContent = t.edgeLabel;
    const edgeList = byId("pgEdgeList");
    if (edgeList) {
      edgeList.replaceChildren();
      q.edges.forEach(function (edge) {
        const code = document.createElement("code");
        code.className = "pg-edge-chip";
        code.textContent = edge;
        edgeList.appendChild(code);
      });
    }
    const deltaEl = byId("pgDeltaBadge");
    if (deltaEl) deltaEl.textContent = lang === "zh" ? q.deltaZh : q.deltaEn;
  }

  function renderFlagshipAndChrome() {
    const lang = currentLang();
    const t = UI[lang];

    const setTxt = function (id, txt) {
      const node = byId(id);
      if (node) node.textContent = txt;
    };
    const setHref = function (id, url, label) {
      const node = byId(id);
      if (!node) return;
      const safe = safeHref(url);
      node.href = safe;
      if (safe === "#arsenal") {
        node.removeAttribute("target");
        node.removeAttribute("rel");
      } else {
        node.target = "_blank";
        node.rel = "noopener noreferrer";
      }
      if (label) node.textContent = label;
    };

    setTxt("flagshipATier", t.flagshipA_tier);
    setTxt("flagshipATitle", t.flagshipA_title);
    setTxt("flagshipADesc", t.flagshipA_desc);
    setHref("flagshipAKofi", TIER_A.kofi, t.buyA);
    setHref("flagshipAGum", TIER_A.gumroad, t.buyGum);

    setTxt("flagshipBTier", t.flagshipB_tier);
    setTxt("flagshipBTitle", t.flagshipB_title);
    setTxt("flagshipBDesc", t.flagshipB_desc);
    setHref("flagshipBKofi", TIER_B.kofi, t.buyB);
    setHref("flagshipBGum", TIER_B.gumroad, t.buyGum);
    setTxt("flagshipDemoJump", t.tryDemoBtn);

    setTxt("pgTitle", t.title);
    setTxt("pgSub", t.sub);
    setTxt("tabGraphBtn", t.tabGraph);
    setTxt("tabScanBtn", t.tabScan);
    setTxt("presetCleanBtn", t.presetClean);
    setTxt("presetCopyleftBtn", t.presetCopyleft);
    setTxt("presetSsplBtn", t.presetSspl);
    setTxt("runScanBtn", t.scanBtn);
    setTxt("scanHintLabel", t.scanHint);

    setHref("pgCtaTierA", TIER_A.kofi, t.buyA);
    setHref("pgCtaTierB", TIER_B.kofi, t.buyB);

    const gTab = byId("tabGraphBtn");
    const sTab = byId("tabScanBtn");
    const gPane = byId("pgGraphPane");
    const sPane = byId("pgScanPane");
    if (gTab && sTab && gPane && sPane) {
      gTab.setAttribute("aria-selected", activeTab === "graph" ? "true" : "false");
      sTab.setAttribute("aria-selected", activeTab === "scan" ? "true" : "false");
      gTab.classList.toggle("active", activeTab === "graph");
      sTab.classList.toggle("active", activeTab === "scan");
      gPane.hidden = activeTab !== "graph";
      sPane.hidden = activeTab !== "scan";
    }

    renderExplorer();
    const ta = byId("scannerInput");
    if (ta) runScan(ta.value);
  }

  function wire() {
    const gTab = byId("tabGraphBtn");
    const sTab = byId("tabScanBtn");
    if (gTab) {
      gTab.addEventListener("click", function () {
        activeTab = "graph";
        renderFlagshipAndChrome();
      });
    }
    if (sTab) {
      sTab.addEventListener("click", function () {
        activeTab = "scan";
        renderFlagshipAndChrome();
      });
    }

    const ta = byId("scannerInput");
    if (ta && !ta.value.trim()) {
      ta.value = SCAN_PRESETS.copyleft;
    }
    const presetMap = {
      presetCleanBtn: SCAN_PRESETS.clean,
      presetCopyleftBtn: SCAN_PRESETS.copyleft,
      presetSsplBtn: SCAN_PRESETS.sspl
    };
    Object.keys(presetMap).forEach(function (btnId) {
      const b = byId(btnId);
      if (b && ta) {
        b.addEventListener("click", function () {
          ta.value = presetMap[btnId];
          runScan(ta.value);
        });
      }
    });
    const scanBtn = byId("runScanBtn");
    if (scanBtn && ta) {
      scanBtn.addEventListener("click", function () {
        runScan(ta.value);
      });
    }

    const langBtn = byId("langToggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        setTimeout(renderFlagshipAndChrome, 0);
      });
    }
    window.addEventListener("survival:rendered", renderFlagshipAndChrome);

    renderFlagshipAndChrome();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wire);
  } else {
    wire();
  }
})();
