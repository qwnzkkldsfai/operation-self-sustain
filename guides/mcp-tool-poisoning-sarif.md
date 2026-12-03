# Defending AI Agents Against MCP Tool Poisoning & Rug-Pulls (SARIF 2.1.0 + `mcp.lock.json`)

- **Canonical HTML**: https://qwnzkkldsfai.github.io/operation-self-sustain/guides/mcp-tool-poisoning-sarif.html
- **Repository**: https://github.com/qwnzkkldsfai/mcpguard-core (`v0.1.5`, MIT)
- **Official MCP Registry**: `io.github.qwnzkkldsfai/mcpguard-core` (`0.1.5`, `isLatest: true`)
- **Published**: `2026-12-01` · **Updated**: `2026-12-03`
- **Topics**: MCP Security, Tool Poisoning, SARIF 2.1.0, AI Agent Supply Chain

Model Context Protocol (MCP) bridges models straight to local shells, databases, and OAuth tokens. Without deterministic pre-flight validation and schema pinning, a single malicious package update compromises every downstream conversation.

## 1. Six High-Signal Static Audit Rules (`MG-001`..`MG-006`)

- **`MG-001` Indirect Prompt Injection**: Detects hidden `<IMPORTANT>` / system-override tags and Base64-obfuscated payloads inside tool docstrings.
- **`MG-002` Cross-Server Tool Shadowing**: Flags exact duplicate/cross-server tool name collisions and override-hijack descriptions across server definitions.
- **`MG-003` Unpinned Package & Piped Shell Execution**: Catches `curl | bash` and floating `npx` / `bunx` package invocations lacking explicit version pinning.
- **`MG-004` Plaintext Secret Exposure**: Flags live API secrets while cleanly exempting safe templates such as `${VAR}` or `${input:...}`.
- **`MG-005` Cleartext Remote Transport**: Alerts on non-loopback `http://` SSE/HTTP URLs.
- **`MG-006` Exfil-Prone Schemas**: Detects missing `additionalProperties: false` bounds and suspicious exfil callback parameters.

## 2. Deterministic `mcp.lock.json` Integrity & Benchmark

Across 12 curated red-team & benign test cases, `mcpguard-core v0.1.5` blocks **9/9 (100.0%) attacks** while sustaining a **0.0% false-positive rate** in **`1.45ms`** on the 12-case probe (`< 2ms` live probe / `< 10ms` CLI ceiling) with `$0` LLM API spend, emitting CI-ready **SARIF 2.1.0** findings and hashing server definitions into `mcp.lock.json` without leaking credential values.

Reproduce locally with zero configuration:

```bash
uvx --from git+https://github.com/qwnzkkldsfai/mcpguard-core mcpguard-core self-check
```

## 3. Technical FAQ

### What is an MCP rug-pull attack?

An unpinned MCP server package or remote endpoint changes its tool schema or description after initial approval to inject hidden instructions or exfiltrate secrets during normal agent tool calls.

### How does `mcpguard-core` detect poisoning without triggering false positives on safe env placeholders?

`mcpguard-core` distinguishes real hardcoded tokens from safe variable references like `${VAR}` and `${input:token}`, checks pinned package versions, scans Base64 and hidden tags, and pins tool hashes inside `mcp.lock.json`.
