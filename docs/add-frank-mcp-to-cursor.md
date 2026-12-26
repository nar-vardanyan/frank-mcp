# Add Frank MCP to Cursor

*Last checked: December 26, 2026. Server URL, authentication details, and all 15 tool names below were verified against the live Frank server card at `docs/.well-known/mcp/server-card.json`.*

[Frank, the AI researcher by Prelaunch](https://www.hifrank.ai/) (`hifrank.ai`), runs voice interviews, with optional participant video, with your own customers in 50+ languages with no interview length limit. Works with ChatGPT, Claude, Grok and Muse, and connects directly to developer MCP clients such as Cursor over remote Streamable HTTP.

This guide shows how to connect the live Frank remote MCP server (`https://api.hifrank.ai/mcp`) in Cursor so engineers and product teams can pull real customer interview transcripts directly into IDE context or draft new studies without leaving their editor.

## Connection details

| Setting | Value |
| --- | --- |
| Remote MCP URL | `https://api.hifrank.ai/mcp` |
| Transport | Streamable HTTP |
| Authentication | OAuth 2.0 + PKCE (`S256`), CIMD-only (`client_id_metadata_document_supported: true`) |
| API key support on `/mcp` | None (OAuth browser sign-in only) |
| Pricing | Free plan available; paid plans: Starter `$59/mo`, Growth `$199/mo`, Business `$375/mo` ([hifrank.ai/pricing](https://hifrank.ai/pricing)) |
| Compliance | SOC 2 Type II, GDPR |

Note: `nar-vardanyan/frank-mcp` is this documentation and setup repository. The live remote MCP server runs at `https://api.hifrank.ai/mcp`.

## Step 1: Add Frank in `.cursor/mcp.json`

Create or update `.cursor/mcp.json` in your project root (or `~/.cursor/mcp.json` for all projects):

```json
{
  "mcpServers": {
    "frank": {
      "url": "https://api.hifrank.ai/mcp"
    }
  }
}
```

No local `npx` or `uvx` command is required because Frank is a hosted remote MCP server.

## Step 2: Complete OAuth sign-in in Cursor

1. Open **Cursor Settings > Tools & MCP** (or reload the window after saving `.cursor/mcp.json`).
2. Click **Connect** or **Needs login** next to `frank`.
3. Cursor opens your browser to sign in to your Frank account (`https://app.hifrank.ai`) and approve OAuth 2.0 + PKCE S256 access.
4. Return to Cursor and verify the `frank` server shows a green active indicator with 15 tools available.

## Step 3: Verify the connection with `ping`

In Cursor Chat or Agent mode, run:

```text
Call the Frank MCP tool ping to confirm my connection and OAuth session work.
```

`ping` returns `{ "ok": true, "server": "frank" }` and touches no account data.

## Practical product-engineering workflows in Cursor

All tool names below match the 15 live tools in Frank's MCP server card:

1. **Pull customer transcripts into a bug or feature branch:**
   - Prompt: *"Call `list_researches` to find our onboarding study, then call `list_interviews` and `get_interview` for the latest 3 completed transcripts. Summarize every friction point related to our signup flow and map each quote to the relevant component in this repo."*
2. **Draft a new customer voice study before shipping:**
   - Prompt: *"Call `list_products` first. Then call `create_research` to draft a voice interview study validating our proposed billing settings redesign. Keep it in draft status so I can inspect the guide with `get_research` and adjust it with `edit_research` before calling `publish_research`."*
3. **Inspect or configure a website interview widget:**
   - Prompt: *"Call `list_embeds` and `get_embed` for our active study so we can review the configured placement snippet before adding it to our React app."* (You can adjust placement appearance and consent settings with `configure_embed`.)

## Complete list of 15 live Frank MCP tools

- **Connection & diagnostics:** `ping`, `send_feedback`
- **Read studies & transcripts:** `list_researches`, `get_research`, `list_interviews`, `get_interview`
- **Products:** `list_products`, `create_product`, `link_product`
- **Draft, edit & publish studies:** `create_research`, `edit_research`, `publish_research`
- **Website widgets (configured placement):** `list_embeds`, `get_embed`, `configure_embed`

## Troubleshooting

- **OAuth prompt does not open:** Confirm you are running a current Cursor version that supports remote Streamable HTTP MCP servers with OAuth 2.0 + PKCE S256 and CIMD, then toggle the `frank` server off and on in **Cursor Settings > Tools & MCP**.
- **401 Unauthorized or expired session:** Re-authenticate from Cursor's MCP settings panel. Do not add a static `Authorization` API key header; `https://api.hifrank.ai/mcp` uses OAuth only.
- **No interviews returned:** Confirm the study has been published (`publish_research`) and shared with your own customers (managed participant recruitment in Frank is coming soon).

## Next steps

- Open the Frank app: [https://app.hifrank.ai](https://app.hifrank.ai)
- Frank MCP overview: [https://www.hifrank.ai/mcp](https://www.hifrank.ai/mcp)
- Generate client configs in your browser: [Frank MCP Config Generator](./tools/mcp-config-generator/)
- Browse 15 copy-paste prompts: [MCP Prompt Recipes](./mcp-prompt-recipes.md)
