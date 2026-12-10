# CallAgentBench — Open Voice AI Receptionist Pricing Benchmark & Production Blueprints (2026)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-re-min-voice-ai-pricing-benchmark-a47f013f/badge.svg)](https://www.tensorblock.co/mcp/servers/github-re-min-voice-ai-pricing-benchmark-a47f013f)

[![Dataset](https://img.shields.io/badge/Dataset-v3.6.0-16325B?style=flat-square)](https://callagentbench.com/en/benchmark-2026)
[![Audited Vendors](https://img.shields.io/badge/Audited%20Vendors-44%20Platforms-0F6E4F?style=flat-square)](https://callagentbench.com/en/tools)
[![Pricing Models](https://img.shields.io/badge/Live%20Pricing%20Models-29%20Formulas-173B6D?style=flat-square)](https://callagentbench.com/en/calculator)
[![MCP Server](https://img.shields.io/badge/Live%20MCP-2025--06--18-6D28D9?style=flat-square)](https://callagentbench.com/en/mcp)
[![Validate Dataset](https://github.com/Re-Min/voice-ai-pricing-benchmark/actions/workflows/validate-dataset.yml/badge.svg)](https://github.com/Re-Min/voice-ai-pricing-benchmark/actions/workflows/validate-dataset.yml)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data%20License-CC%20BY%204.0-lightgrey.svg?style=flat-square)](./LICENSE-DATA)
[![Code License: MIT](https://img.shields.io/badge/Code%20License-MIT-blue.svg?style=flat-square)](./LICENSE-CODE)

> **Primary-source, reproducible 2026 benchmark dataset covering 44 commercial AI voice receptionists & developer voice stacks across 4 currencies (`USD`, `EUR`, `JPY`, `AUD`), 6 billing models, and 7 regulatory frameworks—paired with 6 MIT/CC-BY-4.0 production blueprints (n8n, ElevenAgents, HMAC webhook verifier, automated tests, MCP).**

- **Live Interactive Calculator (29 Models)**: [callagentbench.com/en/calculator](https://callagentbench.com/en/calculator)
- **Full 2026 Pricing Report**: [callagentbench.com/en/benchmark-2026](https://callagentbench.com/en/benchmark-2026)
- **Open-Source Blueprints Hub**: [callagentbench.com/en/blueprints](https://callagentbench.com/en/blueprints)
- **Live Zero-Auth MCP Server**: [`https://callagentbench.com/api/mcp`](https://callagentbench.com/en/mcp)
- **Methodology & Primary-Source Audit Rules**: [callagentbench.com/en/methodology](https://callagentbench.com/en/methodology)

---

## Executive Summary (Dataset `v3.6.0` · Verified `2026-12-07`)

Headline *"from $29/mo"* or *"$0.05/min"* stickers routinely hide **3×–10× real monthly invoices** caused by 100-minute overage cliffs (`$0.48–$0.50/min`), 30-second rounding, separate STT/LLM/TTS/SIP bills, and mandatory four-figure HIPAA BAA add-ons.

| Metric (`300 calls/mo · 2.5 min avg · 70% unique callers`) | Audited Value (`v3.6.0`) |
| :--- | :--- |
| **Total Commercial Platforms Audited** | **44** (29 deterministic calculator formulas + 15 custom-quote enterprise platforms strictly isolated) |
| **AI Market Median Monthly Bill (300 calls / 750 mins)** | **$149 / mo** (IQR `$107 – $310`) |
| **Live Human Answering Benchmark (Ruby)** | **$3,675 / mo** (**95.9%** median savings with AI) |
| **Tiered Plans Triggering Overage Trap (>40% overage share)** | **26%** at 300 calls → **35%** at 600 calls |
| **Verified Compliance Coverage (44 Vendors)** | HIPAA BAA (`18`) · SOC 2 (`17`) · GDPR (`16`) · EU Hosting (`10`) · Art. 28 AVV (`7`) · EU AI Act (`6`) · Japan APPI (`6`) · ISMS (`5`) · Germany § 203 StGB (`2`) · PrivacyMark (`2`) |
| **Key Developer HIPAA Audit Finding** | **Vapi** requires a **+$2,000/mo ($24,000/yr)** HIPAA add-on on any plan (4 free concurrent lines; `$29/mo` Core = 10 lines); **Retell AI** includes self-serve HIPAA BAA (`~$0.14/min` all-in, 20 free lines); **Allo** offers a flat **+$50/mo** workspace BAA (`$114/mo` total). |

![State of AI Voice Receptionist Pricing 2026](./charts/state-of-ai-voice-pricing-2026.png)

---

## Repository Structure

```text
voice-ai-pricing-benchmark/
├── data/
│   ├── benchmark-2026.csv         # 29-model deterministic bills across 100–3,000 calls/mo (CC-BY-4.0)
│   ├── benchmark-2026.json        # Machine-readable benchmark dataset with summary stats & scope notes
│   └── tools-2026.json            # Full 44-vendor catalog (pricing URLs, compliance, geos, integrations)
├── blueprints/                    # 6 production open-source artifacts (MIT / CC-BY-4.0)
│   ├── elevenagents-whatsapp-workflows-booking.n8n.json
│   ├── elevenagents-twilio-gcal-anti-double-booking.n8n.json
│   ├── elevenagents-git-cli-multilingual-agent-pack.json
│   ├── elevenagents-automated-tests-suite.json
│   ├── elevenlabs-hmac-webhook-verifier.ts
│   └── callagentbench-mcp-procurement-pack.json
├── charts/                        # 8 high-resolution 1200×675 benchmark & compliance PNGs (CC-BY-4.0)
├── decks/                         # 4 executive 16:9 PDF benchmark decks (CC-BY-4.0)
├── scripts/
│   └── verify-dataset.mjs         # Zero-dependency Node 20+ validator & CLI regional/compliance filter
├── CITATION.cff                   # Machine-readable citation metadata
├── CONTRIBUTING.md                # 48-hour primary-source vendor correction PR protocol
└── CHANGELOG.md                   # Dataset version history
```

---

## Audited 29-Model Monthly Cost Benchmark (`2.5 min/call · 70% Unique Callers`)

All figures below are deterministically computed from [`data/benchmark-2026.json`](./data/benchmark-2026.json) (Dataset `v3.6.0`). Platforms with custom enterprise-only pricing (`EliseAI`, `Parloa`, `Avoca AI`, `LINE WORKS AiCall`, `PKSHA Voicebot`, `Aaron.ai`, `Vitas.ai`, `Sophiie AI`, etc.) are documented in [`data/tools-2026.json`](./data/tools-2026.json) without fabricated estimates.

| Rank (300c) | Platform | Region / Currency | 100 Calls | **300 Calls (USD Eq.)** | 600 Calls | 1,500 Calls | Trap @300c | HIPAA BAA Policy |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | [IVRy](https://callagentbench.com/en/tools/ivry) ¹ | JP · JPY | ¥5,230 | **¥6,730 ($43.75)** | ¥8,980 | ¥15,730 | No | — (ISMS / APPI) |
| 2 | [ElevenAgents](https://callagentbench.com/en/tools/elevenlabs-agents) ² | GLOBAL · USD | $20* | **$60* ($60)** | $119.96* | $299.96* | No | Enterprise + ZRM |
| 3 | [Ringover AIRO](https://callagentbench.com/en/tools/ringover) | EU/US · EUR | €57 | **€57 ($61.56)** | €57 | €57 | No | — (EU GDPR) |
| 4 | [Allo](https://callagentbench.com/en/tools/allo) | GLOBAL · USD | $64 | **$64 ($64)** | $64 | $64 | No | +$50/mo flat ($114) |
| 5 | [Bland AI](https://callagentbench.com/en/tools/bland-ai) | US · USD | $30 | **$90 ($90)** | $180 | $450 | No | Enterprise only |
| 6 | [Retell AI](https://callagentbench.com/en/tools/retell-ai) | US · USD | $35 | **$105 ($105)** | $210 | $525 | No | Self-serve included |
| 7 | [Fonio.ai](https://callagentbench.com/en/tools/fonio-ai) | DACH · EUR | €99 | **€99 ($106.92)** | €174 | €321.50 | No | — (DE Art. 28 AVV) |
| 8 | [IONOS AI Telefonassistent](https://callagentbench.com/en/tools/ionos-ai-telefonassistent) | EU · EUR | €69 | **€99 ($106.92)** | €99 | €99 | No | — (DE Servers + AVV) |
| 9 | [Vapi](https://callagentbench.com/en/tools/vapi) ³ | US · USD | $40 | **$120 ($120)** | $240 | $600 | No | **+$2,000/mo add-on** |
| 10 | [Goodcall](https://callagentbench.com/en/tools/goodcall) | US · USD | $79 | **$129 ($129)** | $129 | $272 | No | — |
| 11 | [Lindy AI Phone](https://callagentbench.com/en/tools/lindy-ai) | US/UK/AU · USD | $49.99 | **$144.99 ($144.99)** | $199.99 | $627.49 | **TRAP** | Enterprise only |
| 12 | [Quo (Sona)](https://callagentbench.com/en/tools/quo-sona) | US/CA · USD | $68 | **$145.50 ($145.50)** | $218 | $623 | No | — |
| 13 | [Famulor](https://callagentbench.com/en/tools/famulor) | DACH · EUR | €45 | **€135 ($145.80)** | €270 | €675 | No | — (EU GDPR) |
| 14 | [Rosie AI](https://callagentbench.com/en/tools/rosie-ai) | US · USD | $49 | **$149 ($149)** | $224 | $561.50 | No | — |
| 15 | [Keragon](https://callagentbench.com/en/tools/keragon) | US · USD | $149 | **$149 ($149)** | $149 | $169 | No | Self-serve included |
| 16 | [Phonely AI](https://callagentbench.com/en/tools/phonely) | US/UK/AU · USD | $50 | **$150 ($150)** | $362.50 | $925 | No | Enterprise only |
| 17 | [Upfirst](https://callagentbench.com/en/tools/upfirst) | US/CA · USD | $69.95 | **$159.95 ($159.95)** | $299 | $929 | No | Enterprise only |
| 18 | [Synthflow](https://callagentbench.com/en/tools/synthflow) | GLOBAL · USD | $60 | **$180 ($180)** | $360 | $900 | No | — |
| 19 | [Aira](https://callagentbench.com/en/tools/aira) | GLOBAL · USD | $62.45 | **$187.45 ($187.45)** | $374.95 | $937.45 | **TRAP** | — |
| 20 | [My AI Front Desk](https://callagentbench.com/en/tools/my-ai-front-desk) | US · USD | $111.50 | **$236.50 ($236.50)** | $424 | $986.50 | **TRAP** | — |
| 21 | [Dialzara](https://callagentbench.com/en/tools/dialzara) | US · USD | $112.50 | **$299 ($299)** | $524 | $1,311.50 | No | — |
| 22 | [ebica AI Sayuri](https://callagentbench.com/en/tools/ebica-ai-sayuri) | JP · JPY | ¥27,500 | **¥52,500 ($341.25)** | ¥90,000 | ¥202,500 | No | — (PrivacyMark) |
| 23 | [CloudTalk AI](https://callagentbench.com/en/tools/cloudtalk-ai) | EU/US · EUR | €158 | **€333 ($359.64)** | €483 | €1,083 | No | Enterprise only |
| 24 | [RingCentral AIR](https://callagentbench.com/en/tools/ringcentral-ai-receptionist) | US/UK/AU · USD | $114 | **$364 ($364)** | $739 | $1,864 | **TRAP** | Included |
| 25 | [Slang AI](https://callagentbench.com/en/tools/slang-ai) | US/CA/UK · USD | $399 | **$399 ($399)** | $399 | $399 | No | — |
| 26 | [Nextiva XBert](https://callagentbench.com/en/tools/nextiva-xbert) | US/CA · USD | $99 | **$399 ($399)** | $849 | $2,199 | **TRAP** | Included |
| 27 | [Sameday AI](https://callagentbench.com/en/tools/sameday-ai) | US/CA · USD | $449 | **$561.50 ($561.50)** | $899 | $1,889 | No | — |
| 28 | [Smith.ai (Hybrid)](https://callagentbench.com/en/tools/smith-ai) | US/CA · USD | $212.50 | **$615 ($615)** | $1,305 | $3,375 | **TRAP** | Included |
| Bench | [Ruby (Live Human)](https://callagentbench.com/en/tools/ruby-receptionists) | US · USD | $1,225 | **$3,675 ($3,675)** | $7,350 | $18,375 | **TRAP** | Included |

> **Footnotes**:  
> ¹ `IVRy` is a Japan-only 050 carrier; Starter `¥4,480 + ¥3/min` is tax-excluded (`¥7,403` incl. 10% JP consumption tax at 300 calls).  
> ² `ElevenAgents*` table rows reflect `$0.08/min` platform voice credits; adding Twilio SIP (`$0.0085/min`) + Gemini 2.5 Flash LLM (`$0.0029/min`) yields **~$109/mo** at 300 calls (Pro `1,238m`), **~$138/mo** at 600 calls, and **~$344/mo (`~$0.092/min`)** at 1,500 calls (Scale `3,738m`). See the [4-Way Developer Voice AI Stack Audit](https://callagentbench.com/en/guides/retell-ai-pricing-audit-vs-bland-vapi-elevenagents-2026).  
> ³ `Vapi` models realistic all-in pass-throughs (`~$0.16/min` across orchestration + Deepgram STT + LLM + TTS + Twilio SIP). Enabling HIPAA adds **+$2,000/mo** (`$2,120/mo` at 300 calls; `$2,600/mo` at 1,500 calls).

![Developer Voice AI All-In Comparison 2026](./charts/retell-vs-bland-vs-vapi-vs-elevenagents-2026.png)

---

## 6 Production Open-Source Blueprints (`MIT` / `CC-BY-4.0`)

Every artifact in [`./blueprints/`](./blueprints/) is zero-PII, syntax-verified, and ready to import into production:

| Artifact | Format | License | Security & Production Guardrail | Companion Deep Dive |
| :--- | :---: | :---: | :--- | :--- |
| [`elevenagents-whatsapp-workflows-booking.n8n.json`](./blueprints/elevenagents-whatsapp-workflows-booking.n8n.json) | n8n · 24 Nodes | MIT | Constant-time Bearer auth + 15s calendar mutex + 300s HMAC replay guard | [WhatsApp & Workflows Guide](https://callagentbench.com/en/guides/elevenagents-whatsapp-workflows-automated-tests-guide-2026) |
| [`elevenagents-twilio-gcal-anti-double-booking.n8n.json`](./blueprints/elevenagents-twilio-gcal-anti-double-booking.n8n.json) | n8n · 30 Nodes | MIT | Sub-350ms slot lookup + live slot re-check under lock + HTTP 409 recovery | [Twilio + n8n Build Guide](https://callagentbench.com/en/guides/how-to-build-ai-receptionist-elevenlabs-twilio-n8n-2026) |
| [`elevenagents-git-cli-multilingual-agent-pack.json`](./blueprints/elevenagents-git-cli-multilingual-agent-pack.json) | Git CLI · 5 Nodes | MIT | Pre-wired Global, Japan (Kasuhara), and DACH (`api.eu.residency.elevenlabs.io`) gates | [DACH EU Residency Audit](https://callagentbench.com/en/guides/ionos-vs-fonio-vs-famulor-vs-elevenagents-dach-2026) |
| [`elevenagents-automated-tests-suite.json`](./blueprints/elevenagents-automated-tests-suite.json) | QA · 12 Cases | MIT | Explicit `mustCallTools` / `mustNotCallTools` for Keigo, Kasuhara, EU AI Act Art. 50 & injection | [Japan Keigo & Inbound Audit](https://callagentbench.com/en/guides/ivry-vs-line-works-aicall-vs-elevenagents-japan-2026) |
| [`elevenlabs-hmac-webhook-verifier.ts`](./blueprints/elevenlabs-hmac-webhook-verifier.ts) | TypeScript · 0 Deps | MIT | Constant-time `timingSafeEqual` for `ElevenLabs-Signature` (`t=<unix>,v0=<hmac>`) | [OpenAI Realtime vs. ElevenAgents](https://callagentbench.com/en/guides/openai-realtime-api-vs-elevenlabs-vapi-retell-pricing-2026) |
| [`callagentbench-mcp-procurement-pack.json`](./blueprints/callagentbench-mcp-procurement-pack.json) | MCP · `2025-06-18` | CC-BY-4.0 | Ready-to-paste Claude Desktop & Cursor config + 4 institutional procurement prompts | [Live MCP Server Docs](https://callagentbench.com/en/mcp) |

---

## Live Zero-Auth MCP Server (`Streamable HTTP JSON-RPC`)

- **Official MCP Registry ID**: `io.github.Re-Min/callagentbench-mcp` (see [`server.json`](./server.json))
- **Endpoint**: `https://callagentbench.com/api/mcp` · **Auth**: None (read-only) · **Protocol**: Streamable HTTP (`2025-03-26` / `2025-06-18`)
- **Exposed Tools**: `estimate_voice_ai_cost`, `compare_voice_ai_vendors`, `find_compliant_voice_ai`

Query all 44 vendors, exact 29-model monthly bills, HIPAA BAA add-ons, and strict regional availability directly inside **Claude Desktop, Cursor, Windsurf, or any MCP `2025-06-18` client** with zero API key:

```json
{
  "mcpServers": {
    "callagentbench": {
      "url": "https://callagentbench.com/api/mcp"
    }
  }
}
```

Test immediately with `curl`:

```bash
curl -sS https://callagentbench.com/api/mcp \
  -H 'Content-Type: application/json' \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "estimate_voice_ai_cost",
      "arguments": { "monthlyCalls": 1500, "avgCallMinutes": 2.5, "region": "US", "compliance": "HIPAA_BAA" }
    }
  }' | jq '.result.structuredContent.ranked[:5]'
```

---

## Quick Verification & Local CLI Filter (Node 20+ · Zero Dependencies)

```bash
# Validate all JSON/CSV schemas, 6 blueprints, 8 PNGs, and 4 PDFs
node scripts/verify-dataset.mjs

# Query 300-call bills filtered by region and regulatory standard
node scripts/verify-dataset.mjs --region=US --compliance=HIPAA_BAA
node scripts/verify-dataset.mjs --region=DACH
node scripts/verify-dataset.mjs --region=JP
```

---

## Executive Research PDFs & Compliance Charts (`CC-BY-4.0`)

| PDF Research Deck (16:9 · 8 Slides) | Scope |
| :--- | :--- |
| [`01-callagentbench-2026-ai-voice-pricing-benchmark-en.pdf`](./decks/01-callagentbench-2026-ai-voice-pricing-benchmark-en.pdf) | Full 44-vendor market spread, 6 billing formulas, overage traps, live-human TCO & concurrency |
| [`02-callagentbench-2026-elevenagents-twilio-n8n-stack-en.pdf`](./decks/02-callagentbench-2026-elevenagents-twilio-n8n-stack-en.pdf) | Build-vs-Buy 400-call crossover, LLM latency/cost, Vapi hidden stack layers & sub-850ms webhooks |
| [`03-callagentbench-2026-japan-dach-compliance-regional-ja-de.pdf`](./decks/03-callagentbench-2026-japan-dach-compliance-regional-ja-de.pdf) | Japan (APPI / ISMS / Kasuhara / IVRy) & DACH (EU AI Act Art. 50 / GDPR AVV / § 203 StGB) audit |
| [`04-callagentbench-2026-elevenagents-omnichannel-japan-dach-en.pdf`](./decks/04-callagentbench-2026-elevenagents-omnichannel-japan-dach-en.pdf) | WhatsApp Workflows, OpenAI Realtime audio tokens, GoHighLevel 6-layer audit, Japan & DACH EU |

![4-Jurisdiction AI Voice Compliance Matrix](./charts/hipaa-gdpr-stgb203-matrix.png)

---

## Citation

If you cite this dataset, charts, or benchmark tables in research reports, press coverage, or product documentation, please attribute **CallAgentBench (CC-BY-4.0)**:

```bibtex
@dataset{callagentbench_2026_v360,
  author       = {Yang, Shuo and {CallAgentBench Research Desk}},
  title        = {{CallAgentBench 2026 Commercial AI Voice Receptionist Pricing \& Compliance Benchmark}},
  version      = {3.6.0},
  year         = {2026},
  month        = dec,
  publisher    = {CallAgentBench (PREPFLORA LTD)},
  url          = {https://callagentbench.com/en/benchmark-2026},
  repository   = {https://github.com/Re-Min/voice-ai-pricing-benchmark},
  license      = {CC-BY-4.0}
}
```

See [`CITATION.cff`](./CITATION.cff) for GitHub's native citation export.

---

## Corrections & Licensing

- **48-Hour Primary-Source Corrections**: Spot a vendor rate change, new HIPAA/GDPR certification, or integration update? Open an Issue or PR following [`CONTRIBUTING.md`](./CONTRIBUTING.md) with an official vendor URL, or submit directly at [callagentbench.com/en/submit](https://callagentbench.com/en/submit#mode=correction).
- **Dual License**:
  - **Code & Blueprints** (`blueprints/*.n8n.json`, `blueprints/*.ts`, `blueprints/*.json`, `scripts/`): [MIT License](./LICENSE-CODE)
  - **Benchmark Datasets, Charts & PDF Decks** (`data/`, `charts/`, `decks/`, `README.md`): [Creative Commons Attribution 4.0 International (CC-BY-4.0)](./LICENSE-DATA)
