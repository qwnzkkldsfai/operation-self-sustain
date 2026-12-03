# Taking Local Qwen2.5-7B From 0% to 85% Exact Match & 100% Strict JSON on Multi-Hop Extraction

- **Canonical HTML**: https://qwnzkkldsfai.github.io/operation-self-sustain/guides/local-rtx4090-strict-json.html
- **Live Chart Card**: https://qwnzkkldsfai.github.io/operation-self-sustain/demos/#rtx4090
- **Hardware & Stack**: RTX 4090 24 GB · Ollama (`qwen2.5:7b`) · `$0.00` external API spend
- **Published**: `2026-12-01` · **Updated**: `2026-12-03`
- **Topics**: Local LLM Evaluation, Structured JSON Extraction, RTX 4090, Ollama

Raw zero-shot small open-weight models rarely fail because they cannot read text; they fail downstream production pipelines due to wrapper keys, uncomputed deltas, and distractor citations.

## 1. Controlled Before vs After Metrics (`n = 20` SEC Multi-Hop Set)

| Metric | Zero-Shot Baseline | Calibrated Modelfile + Schema | Delta |
| --- | --- | --- | --- |
| Exact Match | `0.00%` | **`85.00%`** | `+85.00 pp` |
| Strict JSON Validity | `0.00%` | **`100.00%`** | `+100.00 pp` |
| Schema Compliance | `0.00%` | **`100.00%`** | `+100.00 pp` |
| Field-Level Accuracy | `14.00%` | **`97.50%`** | `+83.50 pp` |
| Citation Recall | `0.00%` | **`100.00%`** | `+100.00 pp` |

## 2. What Fails in Raw Zero-Shot Prompts (and How We Fixed It)

Notice that `95.00%` of baseline outputs parsed cleanly under lenient JSON parsing, yet **`0.00%`** passed strict production schema checks. Models emitted extra wrapper objects (`{"metrics": ...}`), returned dictionaries inside scalar fields (`verdict`), and copied `*-NOISE-*` distractor citation IDs.

Enforcing deterministic `temperature 0.0` in the Ollama `Modelfile`, explicit key contracts, arithmetic delta definitions (`margin_delta_bps = round((actual - guidance) * 100)`), and strict schema validation before persistence eliminated wrapper drift and raised Citation Recall from `0.00%` to `100.00%`—providing an objective baseline before investing in custom QLoRA weights and quantized `Q4_K_M` GGUF builds.

## 3. Technical FAQ

### Why do zero-shot 7B local models fail strict JSON extraction benchmarks?

In our 20-example RTX 4090 `qwen2.5:7b` baseline, models frequently wrap payloads in markdown fences or nested objects like `{"metrics": ...}`, causing `0.00%` strict JSON validity and `0.00%` schema compliance despite `95%` lenient JSON parsing.

### What improvement did schema calibration and Modelfile constraints achieve?

With deterministic schema and Modelfile enforcement on local RTX 4090 Ollama at `$0.00` external API spend, Exact Match rose from `0.00%` to `85.00%` (`+85.00 pp`), Strict JSON and Schema Compliance reached `100.00%`, and Citation Recall reached `100.00%`.
