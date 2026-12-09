# Contributing & 48-Hour Primary-Source Corrections Protocol

CallAgentBench maintains an **independent, evidence-first** catalog of commercial AI voice receptionists and developer voice stacks. Vendors, agencies, and buyers can submit corrections or new platform proposals via GitHub Issues, Pull Requests, or our web intake form at [callagentbench.com/en/submit](https://callagentbench.com/en/submit#mode=correction).

## Primary-Source Verification Rules

Every pricing or compliance change must include a **publicly verifiable primary source URL**:

1. **Published Pricing Changes**: Link directly to the vendor's live `/pricing` page, API rate card, or official billing documentation. We never fabricate estimated pricing for custom-quote enterprise tiers.
2. **HIPAA BAA / GDPR / EU AI Act / § 203 StGB / APPI / SOC 2 Claims**: Link directly to the vendor's public Trust Center, signed DPA/AVV page, ISO/IEC 27001 / PrivacyMark registration number, or documented HIPAA BAA pricing tier.
3. **Zero Paid Placement**: Commercial affiliate relationships never alter deterministic pricing rankings, overage-trap warnings, or compliance badges.

## Running Local Validation Before Opening a PR

```bash
node scripts/verify-dataset.mjs
```

Verified primary-source corrections are reviewed and merged within **48 business hours**, and mirrored to the live calculator, MCP server (`/api/mcp`), and open-data endpoints at `https://callagentbench.com`.
