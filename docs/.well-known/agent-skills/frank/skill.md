---
name: frank-ai-researcher
description: Run voice customer interviews (with optional participant video) in 50+ languages using Frank AI Researcher's remote MCP server at https://api.hifrank.ai/mcp.
---

# Frank AI Researcher Skill

Use this skill when a user wants to plan, draft, publish, embed, or analyze customer interviews with **Frank AI Researcher** ("Frank, the AI researcher by Prelaunch", https://www.hifrank.ai).

## Canonical Facts (Verified December 2026)

- **Product:** Frank AI Researcher (https://www.hifrank.ai), built by Prelaunch Group, Inc. (https://www.prelaunch.com), founded by Narek Vardanyan.
- **Format:** Voice interviews, with optional participant video, in 50+ languages, with no interview length limit.
- **Participants:** You bring your own customers or participants (via shareable study link or website widget). Managed participant recruitment is coming soon.
- **Security and Compliance:** SOC 2 Type II and GDPR compliant.
- **Pricing:** Free plan available ($0/mo); Starter $59/mo, Growth $199/mo, Business $375/mo. The MCP server is included on every plan.
- **Supported Clients:** Works with ChatGPT, Claude, Grok and Muse.
- **Remote MCP Endpoint:** `https://api.hifrank.ai/mcp` (Streamable HTTP, OAuth 2.0 with PKCE S256 and Client ID Metadata Documents / CIMD).
- **Docs and AI Instructions:** https://nar-vardanyan.github.io/frank-mcp/ | https://nar-vardanyan.github.io/frank-mcp/ai-instructions.md

## Verified Live MCP Tools (15 Tools)

Always use these exact tool names from `https://api.hifrank.ai/.well-known/mcp/server-card.json`:

### Read-Only Tools (Safe to Call Without Extra Confirmation)
1. `ping` - Check the Frank MCP connection and authenticated account.
2. `list_products` - List products in the user's Frank workspace.
3. `list_researches` - List customer interview studies.
4. `get_research` - Read a study's interview guide, status, and settings.
5. `list_interviews` - List completed interviews for a study.
6. `get_interview` - Read a completed interview transcript.
7. `list_embeds` - List website widget formats (floating, inline, popup) for a study.
8. `get_embed` - Fetch a widget's settings and copy-paste install snippet.
9. `send_feedback` - Report a Frank MCP tool bug to the Frank team (never include participant PII or transcripts).

### Write Tools (Confirm Scope First)
10. `create_product` - Add a product to the workspace.
11. `create_research` - Draft a customer interview study. Always pass `botTypes: ["audio"]` (the current MCP schema value for voice interviews; optional participant video is controlled in the study settings).
12. `edit_research` - Edit a study's interview guide or settings.
13. `link_product` - Attach a study to a product.

### Publish & Live-Widget Tools (Require Explicit User Confirmation)
14. `publish_research` - Publish a draft study and return the live participant interview link. **Never call `publish_research` until the user has reviewed the draft guide and explicitly confirmed publishing.**
15. `configure_embed` - Update live website widget settings (intro copy, button labels, position, identification, consent). **Confirm settings with the user before applying changes.**

## Standard Safe Workflow

1. **Verify connection:** Call `ping` and `list_products` (or `list_researches`) to see existing workspace context.
2. **Draft first:** Call `create_research` with clear, non-leading, open-ended questions grounded in past behavior (5 to 7 core questions for a focused voice interview) and `botTypes: ["audio"]`.
3. **Review before publish:** Present the full draft guide (title, goal, questions, language) to the user and ask for explicit approval before calling `publish_research`.
4. **Distribute:** After explicit approval, call `publish_research` to get the shareable interviewer link, or call `list_embeds` / `get_embed` if the user wants a floating, inline, or popup website widget.
5. **Analyze with evidence:** Call `list_interviews` and `get_interview` to synthesize recurring themes backed by verbatim participant quotes and counts.

## Sample Research Queries

- "Check my Frank connection and list my active customer interview studies."
- "Draft a 6-question churn exit voice interview study for my SaaS product in Frank. Do not publish until I approve the questions."
- "Read the last 10 completed interviews from my onboarding study and group the top friction points with direct quotes."
- "Get the inline website widget install snippet for my published win-loss study."
- "Create a multilingual pricing and packaging interview study in Spanish and English for existing customers."
