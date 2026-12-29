---
name: frank-customer-interviews
description: >-
  Plan non-leading customer interview studies, load open-source YAML/JSON
  interview kits, and run the safe draft-confirm-publish workflow with the
  Frank AI Researcher remote MCP server at https://api.hifrank.ai/mcp.
license: MIT
compatibility: >-
  Works with coding and AI agents that support remote MCP over Streamable HTTP
  with OAuth 2.0 + PKCE S256 and Client ID Metadata Documents (CIMD). MCP is
  included on every Frank plan, including Free.
metadata:
  author: Prelaunch Group, Inc.
  version: "1.1"
  endpoint: "https://api.hifrank.ai/mcp"
---

# Frank Customer Interviews Skill

Frank, the AI researcher by Prelaunch (https://www.hifrank.ai), runs voice interviews, with optional participant video, with your own customers across 50+ languages with no interview length limit.

Works with ChatGPT, Claude, Grok and Muse.

- Remote MCP endpoint: `https://api.hifrank.ai/mcp` (Streamable HTTP, OAuth 2.0 + PKCE S256, CIMD-only)
- Security and privacy: SOC 2 Type II and GDPR compliant (https://hifrank.ai/privacy-policy)
- Participants: Bring your own customers or participants today via shareable interview links or website embeds (floating, inline, popup). Managed participant recruitment is coming soon.
- Note: `nar-vardanyan/frank-mcp` is a public documentation repository, setup guide, and interview-kit library, not an MCP server itself.

## Install

Copy this `SKILL.md` folder into your coding agent's skills directory (for example `.claude/skills/frank-customer-interviews/` or `.cursor/skills/frank-customer-interviews/`) and connect your client to `https://api.hifrank.ai/mcp`.

## Verified 15-Tool Remote MCP Workflow

Use only the 15 live `user-frank` MCP tools exposed at `https://api.hifrank.ai/mcp`:

1. **Verify connection:** Call `ping` to confirm OAuth authentication and workspace access.
2. **Inspect existing context:** Call `list_products` and `list_researches` before creating a duplicate study. Use `create_product` only if a new product record is needed.
3. **Draft the study:** Call `create_research` with `botTypes: ["audio"]` (or omit `botTypes`, which defaults to `["audio"]`). Optional participant video is part of the voice interview and not a separate `botTypes` value. Never pass `video` or `chat` in `botTypes`.
4. **Refine before publishing:** Call `edit_research` and `link_product` while the study remains in draft state. Review every question to confirm it asks about real past behavior and avoids leading or hypothetical phrasing.
5. **Confirm before publishing:** Always ask for the user's explicit confirmation before calling `publish_research`. Once approved, call `publish_research` to generate the live interview link.
6. **Optional website embed:** Use `list_embeds`, `get_embed`, and `configure_embed` if the user wants a floating, inline, or popup widget on their site.
7. **Analyze completed interviews:** Call `get_research`, `list_interviews`, and `get_interview` to read transcripts, surface recurring themes, and cite verbatim participant quotes.
8. **Product feedback:** Use `send_feedback` if the user explicitly asks to send feedback to the Frank team.

## 20 Open-Source Interview Kits

All 20 kits live in `docs/kits/` and are published at https://nar-vardanyan.github.io/frank-mcp/kits/:

- **SaaS Churn Exit Interview Kit** (Retention & Churn, B2B SaaS): [`saas-churn-exit.yaml`](https://nar-vardanyan.github.io/frank-mcp/kits/saas-churn-exit.yaml)
- **Onboarding Dropoff Interview Kit** (Activation & Onboarding, PLG SaaS): [`onboarding-dropoff.yaml`](https://nar-vardanyan.github.io/frank-mcp/kits/onboarding-dropoff.yaml)
- **B2B Customer Discovery Interview Kit** (Discovery & PMF, B2B Software): [`b2b-discovery.yaml`](https://nar-vardanyan.github.io/frank-mcp/kits/b2b-discovery.yaml)
- **Enterprise Win-Loss Interview Kit** (Revenue & GTM, Enterprise SaaS): [`win-loss-enterprise.yaml`](https://nar-vardanyan.github.io/frank-mcp/kits/win-loss-enterprise.yaml)
- **Pricing & Packaging Research Kit** (Pricing & Monetization, SaaS): [`pricing-willingness-to-pay.yaml`](https://nar-vardanyan.github.io/frank-mcp/kits/pricing-willingness-to-pay.yaml)
- **New Concept Validation Interview Kit** (Discovery & PMF, Product Innovation): [`concept-validation.yaml`](https://nar-vardanyan.github.io/frank-mcp/kits/concept-validation.yaml)
- **Post-Purchase Ecommerce Interview Kit** (Customer Experience, Ecommerce & DTC): [`post-purchase-ecommerce.yaml`](https://nar-vardanyan.github.io/frank-mcp/kits/post-purchase-ecommerce.yaml)
- **Feature Adoption Gap Interview Kit** (Product Usage, B2B SaaS): [`feature-adoption-gap.yaml`](https://nar-vardanyan.github.io/frank-mcp/kits/feature-adoption-gap.yaml)
- **Product-Market Fit Deep-Dive Kit** (Discovery & PMF, Startups & Growth): [`product-market-fit-sean-ellis.yaml`](https://nar-vardanyan.github.io/frank-mcp/kits/product-market-fit-sean-ellis.yaml)
- **Trial-to-Paid Conversion Interview Kit** (Activation & Onboarding, Self-Serve SaaS): [`trial-to-paid-conversion.yaml`](https://nar-vardanyan.github.io/frank-mcp/kits/trial-to-paid-conversion.yaml)
- **Marketplace Supply-Side Interview Kit** (Marketplaces, Two-Sided Marketplace): [`marketplace-supply-side.json`](https://nar-vardanyan.github.io/frank-mcp/kits/marketplace-supply-side.json)
- **Marketplace Demand-Side Interview Kit** (Marketplaces, Two-Sided Marketplace): [`marketplace-demand-side.json`](https://nar-vardanyan.github.io/frank-mcp/kits/marketplace-demand-side.json)
- **Fintech Trust & Verification Interview Kit** (Activation & Onboarding, Fintech): [`fintech-trust-onboarding.json`](https://nar-vardanyan.github.io/frank-mcp/kits/fintech-trust-onboarding.json)
- **Developer Tool Workflow Friction Kit** (Product Usage, Developer Tools): [`devtool-workflow-friction.json`](https://nar-vardanyan.github.io/frank-mcp/kits/devtool-workflow-friction.json)
- **AI Product Adoption & Trust Kit** (Product Usage, AI Applications): [`ai-product-adoption.json`](https://nar-vardanyan.github.io/frank-mcp/kits/ai-product-adoption.json)
- **Patient & Care Experience Interview Kit** (Customer Experience, Digital Health): [`healthcare-patient-experience.json`](https://nar-vardanyan.github.io/frank-mcp/kits/healthcare-patient-experience.json)
- **EdTech Learner Retention Interview Kit** (Retention & Churn, EdTech): [`edtech-learner-retention.json`](https://nar-vardanyan.github.io/frank-mcp/kits/edtech-learner-retention.json)
- **Agency Client Retrospective Kit** (Customer Experience, Agencies & Services): [`agency-client-retro.json`](https://nar-vardanyan.github.io/frank-mcp/kits/agency-client-retro.json)
- **Hardware Prelaunch Validation Kit** (Discovery & PMF, Consumer Hardware): [`hardware-prelaunch-validation.json`](https://nar-vardanyan.github.io/frank-mcp/kits/hardware-prelaunch-validation.json)
- **Multilingual Market Expansion Kit** (Revenue & GTM, Global SaaS): [`multilingual-expansion.json`](https://nar-vardanyan.github.io/frank-mcp/kits/multilingual-expansion.json)

## Safety and Accuracy Guardrails

- Never publish a study without explicit user confirmation.
- Never promise managed participant panels today; managed participant recruitment is coming soon.
- Never invent tool names beyond the 15 verified tools (`ping`, `list_researches`, `get_research`, `list_interviews`, `get_interview`, `list_products`, `create_product`, `create_research`, `edit_research`, `link_product`, `publish_research`, `list_embeds`, `get_embed`, `configure_embed`, `send_feedback`).
