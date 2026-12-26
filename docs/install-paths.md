# Install paths for Frank AI Researcher

[Frank, the AI researcher by Prelaunch](https://www.hifrank.ai/) runs voice interviews, with optional participant video, in 50+ languages, with no interview length limit. Works with ChatGPT, Claude, Grok and Muse.

Choose the path for your client:

- [Coding agents](#coding-agents): Claude Code, Cursor, and VS Code Copilot.
- [Chat agents](#chat-agents): ChatGPT, Claude, Grok, and Muse.

## Connection and authentication

Both paths connect to the same hosted remote MCP server:

| Setting | Value |
| --- | --- |
| Server URL | `https://api.hifrank.ai/mcp` |
| Transport | Streamable HTTP |
| Authentication | OAuth 2.0 with PKCE (S256) |
| Client identification | Client ID Metadata Documents (CIMD) only |

The user signs in to Frank in the browser and approves access. The MCP server does not accept API keys and does not offer Dynamic Client Registration (DCR). It has been CIMD-only by design. If a client cannot use CIMD, it can connect only with a client metadata document that Frank hosts for that client, such as the one for Muse.

The `nar-vardanyan/frank-mcp` repository is a setup guide and documentation site. Do not configure the repository or this documentation site as the MCP server.

Free plan available. MCP access is included on every plan.

## Discover the skills

Read the [agent skills index](https://nar-vardanyan.github.io/frank-mcp/.well-known/agent-skills/index.json). It follows Agent Skills Discovery 0.2.0. Before using a skill, compute the SHA-256 hash of the downloaded file and compare it with the `digest` in the index. Discard the file if they differ.

The general skill is also available directly as [skill.md](https://nar-vardanyan.github.io/frank-mcp/.well-known/agent-skills/frank/skill.md). Reading public documentation or a skill does not require signing in. Connecting to a Frank workspace does.

## Coding agents

### Claude Code

```bash
claude mcp add --transport http --scope user frank https://api.hifrank.ai/mcp
```

Start Claude Code, run `/mcp`, select `frank`, and complete the browser sign-in. Omit `--scope user` to keep the connection local to the current project. [Claude Code guide](https://nar-vardanyan.github.io/frank-mcp/add-frank-mcp-to-claude-code.md)

### Cursor

Merge this entry into `.cursor/mcp.json` in your project, or `~/.cursor/mcp.json` for all projects:

```json
{
  "mcpServers": {
    "frank": {
      "url": "https://api.hifrank.ai/mcp"
    }
  }
}
```

Open **Cursor Settings > Tools & MCP**, connect `frank`, and complete the browser sign-in. The Cursor version you use must support CIMD for this connection. [Cursor guide](https://nar-vardanyan.github.io/frank-mcp/add-frank-mcp-to-cursor.md)

### VS Code Copilot

Merge this entry into `.vscode/mcp.json`. VS Code uses the top-level key `servers`:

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

Run **MCP: List Servers**, start `frank`, and complete the browser sign-in. Then use Copilot in Agent mode. [VS Code Copilot guide](https://nar-vardanyan.github.io/frank-mcp/add-frank-mcp-to-vscode-copilot.md)

### Add a skill to a coding agent

To install the interview skill for Claude Code in the current project:

```bash
mkdir -p .claude/skills/frank-customer-interviews
curl -fsSL https://raw.githubusercontent.com/nar-vardanyan/frank-mcp/f0c904de0beff9cea0c254ac37a1b11c20e99a83/skills/frank-customer-interviews/SKILL.md \
  -o .claude/skills/frank-customer-interviews/SKILL.md
```

For Cursor or VS Code Copilot, attach or reference the same [SKILL.md](https://github.com/nar-vardanyan/frank-mcp/blob/main/skills/frank-customer-interviews/SKILL.md) in the agent conversation. Installing a skill does not connect the MCP server; complete the connection steps above as well.

Verify the connection by asking the agent to call the Frank tool `ping`.

## Chat agents

Chat agents connect through an app or a custom connector. No repository checkout or configuration file is needed.

### ChatGPT

1. Open the [Frank AI Researcher listing in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168) and add Frank.
2. Sign in to Frank and approve access.
3. In a new chat, type `@` and select Frank.

If the app is unavailable in your workspace, add a custom MCP server with URL `https://api.hifrank.ai/mcp` and choose OAuth. [ChatGPT guide](https://nar-vardanyan.github.io/frank-mcp/add-frank-to-chatgpt.md)

### Claude

1. Open **Customize > Connectors**, choose **+ Add**, then **Add custom connector**.
2. Name the connector Frank and enter `https://api.hifrank.ai/mcp`.
3. Keep **Use Claude's published identity (Recommended)** if Claude shows that OAuth option.
4. Sign in to Frank and approve access.

On a Claude Team or Enterprise plan, an organization owner may need to add the connector first. [Claude guide](https://nar-vardanyan.github.io/frank-mcp/run-customer-interviews-from-claude.md)

### Grok

On [Grok connectors](https://grok.com/connectors), choose **New Connector**, then **Custom**, enter `https://api.hifrank.ai/mcp`, and complete sign-in.

In Grok Bot, open **Connect apps > Add a custom connector**, choose **Remote HTTPS**, and enter the same URL. Leave the optional OAuth Client ID and HTTP headers empty, then authorize access. [Grok Bot guide](https://nar-vardanyan.github.io/frank-mcp/add-frank-to-grok-bot.md)

### Muse

1. Ask Muse to create a custom connector for Frank AI Researcher at `https://api.hifrank.ai/mcp`.
2. Choose OAuth sign-in.
3. If Muse asks for a client ID, paste `https://api.hifrank.ai/.well-known/mcp/clients/muse.json` and leave the client secret empty.
4. Sign in to Frank and approve access.

[Muse guide](https://nar-vardanyan.github.io/frank-mcp/add-frank-to-muse.md)

### Use a skill in a chat agent

Give the assistant the link to [skill.md](https://nar-vardanyan.github.io/frank-mcp/.well-known/agent-skills/frank/skill.md), or paste its contents into the conversation. Verify the connection by asking: "List my Frank studies."

## If the client cannot connect

Use a client that supports CIMD, or contact `support@hifrank.ai`. Do not add a static API key or switch to a local bridge that requires Dynamic Client Registration.

## After connecting

Ask the agent to draft a study and review it before approving publication. Today you bring your own customers or participants. Managed participant recruitment is coming soon.
