# Add Frank MCP to VS Code (Copilot Agent Mode)

*Last checked: December 26, 2026. Server URL, authentication details, and all 15 tool names below were verified against the live Frank server card at `docs/.well-known/mcp/server-card.json`. This is an independent developer setup guide by Frank AI Researcher and is not affiliated with or endorsed by Microsoft.*

[Frank, the AI researcher by Prelaunch](https://www.hifrank.ai/) (`hifrank.ai`), runs voice interviews, with optional participant video, with your own customers in 50+ languages with no interview length limit. Works with ChatGPT, Claude, Grok and Muse, and connects to VS Code via standard remote Streamable HTTP MCP configuration.

## Connection details

| Setting | Value |
| --- | --- |
| Remote MCP URL | `https://api.hifrank.ai/mcp` |
| Transport | Streamable HTTP (`"type": "http"`) |
| Authentication | OAuth 2.0 + PKCE (`S256`), CIMD-only (`client_id_metadata_document_supported: true`) |
| API key support on `/mcp` | None (OAuth browser sign-in only) |
| Pricing | Free plan available; paid plans: Starter `$59/mo`, Growth `$199/mo`, Business `$375/mo` ([hifrank.ai/pricing](https://hifrank.ai/pricing)) |
| Compliance | SOC 2 Type II, GDPR |

Note: `nar-vardanyan/frank-mcp` is this documentation and setup repository. The live remote MCP server runs at `https://api.hifrank.ai/mcp`.

## Step 1: Add Frank to `.vscode/mcp.json`

Create or update `.vscode/mcp.json` in your workspace using VS Code's standard `servers` schema for HTTP remote MCP servers:

```json
{
  "servers": {
    "frank": {
      "type": "http",
      "url": "https://api.hifrank.ai/mcp"
    }
  }
}
```

No local package install is needed because Frank is a hosted remote MCP server.

## Step 2: Start the server and approve OAuth sign-in

1. Open `.vscode/mcp.json` in VS Code and click the **Start** CodeLens above `"frank"` (or run **MCP: List Servers** from the Command Palette).
2. When VS Code prompts for authentication, sign in to your Frank account (`https://app.hifrank.ai`) in the browser and approve OAuth 2.0 + PKCE S256 access.
3. Switch GitHub Copilot Chat to **Agent** mode and open the tools picker to confirm the 15 `frank` tools are enabled.

## Step 3: Verify the connection with `ping`

In Copilot Chat (Agent mode), run:

```text
Use the Frank MCP tool ping to verify that my connection to Frank is working.
```

`ping` returns `{ "ok": true, "server": "frank" }` and does not modify account data.

## Developer workflows in VS Code

All 15 tool names below come directly from Frank's live MCP server card:

- **Ground specs in customer transcripts:** Call `list_researches`, then `list_interviews` and `get_interview` to cite real customer quotes in design docs or pull requests.
- **Draft and refine a validation study:** Call `list_products` (or `create_product`), draft a study with `create_research`, link it with `link_product`, inspect the guide with `get_research`, adjust wording with `edit_research`, and publish with `publish_research`.
- **Configure a website feedback widget:** Call `list_embeds`, `get_embed`, and `configure_embed` to retrieve and customize a configured placement snippet for your web app.
- **Report issues:** Call `send_feedback` if you hit a server error or unexpected behavior.

## Troubleshooting

- **Server does not start in VS Code:** Confirm your VS Code version supports remote HTTP MCP servers with OAuth 2.0 + PKCE S256 and CIMD, and verify the top-level key in `.vscode/mcp.json` is `"servers"` (not `"mcpServers"`).
- **Authentication loop or 401 error:** Re-run **MCP: List Servers** > `frank` > restart/re-authenticate. Do not configure a static bearer token or API key header on `/mcp`.
- **Participant sourcing reminder:** Today you invite your own customers with the interviewer link or configured website widget; managed participant recruitment in Frank is coming soon.

## Next steps

- Open the Frank app: [https://app.hifrank.ai](https://app.hifrank.ai)
- Frank MCP overview: [https://www.hifrank.ai/mcp](https://www.hifrank.ai/mcp)
- Generate client configs in your browser: [Frank MCP Config Generator](./tools/mcp-config-generator/)
- Browse 15 copy-paste workflows: [MCP Prompt Recipes](./mcp-prompt-recipes.md)
