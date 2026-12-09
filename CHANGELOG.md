# Dataset & Blueprint Changelog

## v3.6.0 — 2026-12-07
- **Open-Source Release**: Published 44-vendor catalog (`data/tools-2026.json`), 29-model deterministic benchmark (`data/benchmark-2026.json` & `.csv`), 6 MIT/CC-BY-4.0 production blueprints (`blueprints/`), 8 high-resolution 1200×675 benchmark/compliance PNG charts (`charts/`), and 4 executive 16:9 PDF decks (`decks/`).
- **Primary-Source Rate Calibrations**:
  - Verified **Vapi** live pricing (`$2,000/mo` HIPAA add-on on any plan; `4` free concurrent calls; `$29/mo` Core = `10` lines).
  - Verified **ElevenAgents** Pro (`$99 / 1,238m`) and Scale (`$299 / 3,738m`) all-in math with Twilio SIP (`$0.0085/min`) and Gemini 2.5 Flash (`$0.0029/min`) alongside `api.eu.residency.elevenlabs.io` and Eleven v4 / Flash v2.5 models.
  - Verified **Goodcall** 3-tier unique-caller overage schedule (`$79/100 + $0.79`, `$129/500 + $0.26`, `$299/2,000 + $0.15`), **Rosie AI** Pro/Scale/Growth tiers, and **Upfirst** per-call tiers.
- **Regional & Compliance Coverage**:
  - Expanded explicit `targetGeos` across US vertical platforms so MCP regional queries (`US`, `DACH`, `EU`, `JP`, `AU`) never leak geo-restricted carriers.
  - Completed 7 regulatory frameworks (`HIPAA BAA`, `GDPR / AVV`, `Germany § 203 StGB`, `EU Hosting`, `EU AI Act Art. 50`, `Japan APPI / ISMS`, `SOC 2 Type II`).

## v3.5.0 — 2026-12-06
- Added OpenAI Realtime API token audit, GoHighLevel 6-layer cost breakdown, and ElevenAgents WhatsApp Business + Workflows architecture.

## v3.4.0 — 2026-12-05
- Launched public Streamable HTTP JSON-RPC MCP server (`https://callagentbench.com/api/mcp`, protocol `2025-06-18`), volume tier brackets (`100 / 300 / 1,000 / 3,000 calls`), and structured `hipaaBaaPolicy` modeling.

## v3.3.0 — 2026-12-03
- Expanded catalog to 44 audited vendors and 29 deterministic pricing models across `USD`, `EUR`, `JPY`, and `AUD`.
