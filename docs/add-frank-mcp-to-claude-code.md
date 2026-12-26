# Add Frank MCP to Claude Code

*Last checked: December 26, 2026. Server URL, authentication details, and all 15 tool names below were verified against the live Frank server card at `docs/.well-known/mcp/server-card.json`.*

[Frank, the AI researcher by Prelaunch](https://www.hifrank.ai/) (`hifrank.ai`), runs voice interviews, with optional participant video, with your own customers in 50+ languages with no interview length limit. Works with ChatGPT, Claude, Grok and Muse.

This guide explains how to connect the live Frank remote MCP server (`https://api.hifrank.ai/mcp`) in **Claude Code** from your terminal so you can draft interview studies, pull customer transcripts, and synthesize product insights alongside your codebase.

## Connection details

| Setting | Value |
| --- | --- |
| Remote MCP URL | `https://api.hifrank.ai/mcp` |
| Transport | Streamable HTTP (`--transport http`) |
| Authentication | OAuth 2.0 + PKCE (`S256`), CIMD-only (`client_id_metadata_document_supported: true`) |
| API key support on `/mcp` | None (OAuth browser sign-in only) |
| Pricing | Free plan available; paid plans: Starter `$59/mo`, Growth `$199/mo`, Business `$375/mo` ([hifrank.ai/pricing](https://hifrank.ai/pricing)) |
| Compliance | SOC 2 Type II, GDPR |

Note: `nar-vardanyan/frank-mcp` is this documentation and setup repository, not the MCP server. Always point Claude Code to `https://api.hifrank.ai/mcp`.

## Step 1: Register Frank with `claude mcp add`

Run this command in your terminal to add Frank as a user-scoped remote HTTP MCP server:

```bash
claude mcp add --transport http --scope user frank https://api.hifrank.ai/mcp
```

To scope the connection only to the current repository instead, omit `--scope user` (or pass `--scope project` to share the entry in `.mcp.json`).

## Step 2: Sign in via `/mcp`

1. Start Claude Code (`claude`).
2. Run `/mcp` inside the session and select `frank`.
3. Follow the OAuth 2.0 + PKCE S256 browser flow to sign in to `https://app.hifrank.ai` and approve access.
4. Confirm `frank` shows as connected in `/mcp`.

## Step 3: Verify with `ping`

Ask Claude Code:

```text
Run the Frank MCP tool ping to confirm my OAuth session is active.
```

`ping` returns `{ "ok": true, "server": "frank" }` without reading or changing any studies.

## End-to-end draft-first study workflow in Claude Code

1. **Check existing products and studies:**
   - Call `list_products` and `list_researches` to inspect your workspace before creating duplicates.
   - If you are testing a new product area, call `create_product` first.
2. **Draft a voice interview study:**
   - Call `create_research` with `name`, `description`, `goals`, and `topics`.
   - Attach the study to a product with `link_product` if needed.
3. **Review and refine before going live:**
   - Call `get_research` to inspect the generated interview guide.
   - Call `edit_research` to adjust `goals`, `duration`, `language`, or welcome/closing copy.
4. **Publish and collect interviews:**
   - Call `publish_research` (specifying `researchId` and `language`) to receive the live interviewer link for your own customers (managed participant recruitment is coming soon).
   - Optionally inspect or configure website embed snippets with `list_embeds`, `get_embed`, and `configure_embed`.
5. **Analyze completed transcripts directly in your repo:**
   - Call `list_interviews` for a study, then `get_interview` for each transcript to synthesize customer quotes into GitHub issues, PRDs, or roadmap docs.
   - If you encounter a server or workflow bug, report it with `send_feedback`.

## Troubleshooting

- **`/mcp` says authentication required:** Run `/mcp`, select `frank`, and complete the browser OAuth flow. Frank uses OAuth 2.0 + PKCE S256 with CIMD on `/mcp` and does not accept static API keys.
- **Wrong transport error:** Make sure you passed `--transport http` (Streamable HTTP), not `sse` or `stdio`.
- **Inspecting saved config:** Run `claude mcp list` or `claude mcp get frank` to verify the URL is exactly `https://api.hifrank.ai/mcp`.

## Next steps

- Open the Frank app: [https://app.hifrank.ai](https://app.hifrank.ai)
- Frank MCP overview: [https://www.hifrank.ai/mcp](https://www.hifrank.ai/mcp)
- Interactive config builder: [Frank MCP Config Generator](./tools/mcp-config-generator/)
- Compare 15 copy-paste workflows: [MCP Prompt Recipes](./mcp-prompt-recipes.md)
