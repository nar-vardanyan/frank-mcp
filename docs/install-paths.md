# Install paths for Frank AI Researcher

[Frank, the AI researcher by Prelaunch](https://www.hifrank.ai/) runs voice interviews, with optional participant video, in 50+ languages, with no interview length limit. Works with ChatGPT, Claude, Grok and Muse.

Choose the path for your client:

- [Coding agents](#coding-agents): Claude Code, Cursor, and VS Code Copilot.
- [Chat agents](#chat-agents): ChatGPT, Claude, Grok, and Muse.
- [Copy and paste prompts to connect](#copy-and-paste-prompts-to-connect)
- [Sample MCP sessions](#sample-mcp-sessions)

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

## Copy and paste prompts to connect

Paste the prompt for your assistant. Each prompt helps you connect to https://api.hifrank.ai/mcp. Complete the Frank AI Researcher sign in yourself in the browser.

### ChatGPT prompt

```text
ChatGPT, help me connect Frank AI Researcher. Guide me through adding Frank from https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168 or, if it is unavailable, through adding a custom MCP server with the URL https://api.hifrank.ai/mcp and OAuth. I will sign in myself. Once I have enabled Frank in this chat, call its ping tool to check the connection and then list_researches. Do not create or publish anything yet.```

### Claude prompt

```text
Claude, help me connect Frank AI Researcher. If you are Claude Code, use my existing Frank connection if there is one; otherwise ask me before running: claude mcp add --transport http frank https://api.hifrank.ai/mcp. Then tell me to run /mcp, select frank, and sign in. If you are Claude on the web or desktop, guide me to Customize > Connectors > Add custom connector, name it Frank, and enter https://api.hifrank.ai/mcp. I will complete the sign in myself. After connecting, call ping and then list_researches. Do not create or publish anything yet.```

### Cursor prompt

```text
Cursor, help me connect Frank AI Researcher. Show me the change first and, after I agree, merge {"mcpServers":{"frank":{"url":"https://api.hifrank.ai/mcp"}}} into .cursor/mcp.json, preserving existing servers and settings. Ask me to open Cursor Settings > Tools & MCP and complete the browser sign in myself. After connecting, call the Frank ping tool and then list_researches. Do not create or publish anything yet, and never ask me to paste passwords or tokens here.```

### Grok prompt

```text
Grok, help me connect Frank AI Researcher. Guide me to https://grok.com/connectors, where I choose New Connector, then Custom, and enter https://api.hifrank.ai/mcp. I will complete the sign in myself. Once the connector is enabled, call the Frank ping tool and then list_researches. Do not create or publish anything yet.```

## Sample MCP sessions

**Example data only.** These are illustrative sessions, not recorded conversations. Every product, study, interview, identifier and participant quote below is fictional. Replace the identifiers with those returned by your own calls, and use the input schemas advertised by https://api.hifrank.ai/mcp.

### Session 1: Create, publish and review a churn study

This session uses ten tools: ping, list_products, create_product, create_research, get_research, edit_research, link_product, publish_research, list_interviews and get_interview. Start by creating a product only if none fits.

```text
User: I want to learn why customers canceled our project planning app.

1. ping {}
   Example result: The connection works.

2. list_products {}
   Example result: No products match.

Agent: There is no matching product. Should I create one for Example Planner?
User: Yes, create it.

3. create_product {"name":"Example Planner","description":"A project planning app for small teams.","category":"saas_software"}
   Example result: productId "example_product_1"

4. create_research {"name":"Example cancellation interviews","description":"Voice interviews with customers who canceled Example Planner.","goals":["Learn what happened before customers canceled"],"researchType":"retention_growth","botTypes":["audio"],"topics":[{"name":"Cancellation","questions":[{"text":"Walk me through what happened before you canceled."}]}]}
   Example result: researchId "example_study_1", status Draft

5. get_research {"researchId":"example_study_1"}
   Example result: Saved draft with one question.

User: Add a question about what people use now.

6. edit_research {"researchId":"example_study_1","changes":[{"action":"add_topic","name":"Current alternative","questions":[{"text":"What are you using now, and how did you choose it?"}]}]}
   Example result: Updated draft.

7. link_product {"researchId":"example_study_1","productId":"example_product_1"}
   Example result: The study is linked to Example Planner.

8. get_research {"researchId":"example_study_1"}
   Example result: Saved draft with both questions.

Agent: Here is the saved study. Publishing makes it live and cannot be reversed through this tool. Should I publish this study in English?
   The agent stops here. It calls publish_research only if the human confirms publishing this specific study. Otherwise the study remains a draft.
User: Yes, publish this study in English.

9. publish_research {"researchId":"example_study_1","language":"en"}
   Example result: The study is active, and the agent gives the user an example interviewer link.

User later: What did participants say?

10. list_interviews {"researchId":"example_study_1"}
    Example result: One completed interview, "example_interview_1".

11. get_interview {"interviewId":"example_interview_1"}
    Example result: Transcript excerpt, "Our team stopped using it when we changed how we track projects."

Agent: This example participant described a change in the team's workflow.```

### Session 2: Review earlier win/loss interviews

```text
User: Summarize what buyers told us in our last win/loss study.

1. list_researches {}
   Example result: "Example win/loss interviews", researchId "example_study_2", active.

2. get_research {"researchId":"example_study_2"}
   Example result: The study asked buyers how they chose between Example Planner and another product.

3. list_interviews {"researchId":"example_study_2"}
   Example result: Two completed interviews, "example_interview_2" and "example_interview_3".

4. get_interview {"interviewId":"example_interview_2"}
   Example result: Transcript excerpt, "We chose the other product because our sales team already used it."

5. get_interview {"interviewId":"example_interview_3"}
   Example result: Transcript excerpt, "Example Planner was easier for new team members to learn."

Agent: In these two example interviews, one buyer chose another product their team already used, and another buyer found Example Planner easier to learn.```

### Session 3: Add a website widget to a published study

```text
User: I want to offer my published discovery interview as an inline widget on our feedback page.

1. list_researches {}
   Example result: "Example discovery interviews", researchId "example_study_3", active.

2. list_embeds {"researchId":"example_study_3"}
   Example result: Existing widgets for the study.

User: Use an inline widget and do not ask participants for their name or email.

3. configure_embed {"researchId":"example_study_3","type":"inline","identityMode":"anonymous"}
   The agent makes only the changes the user requested.
   Example result: Inline widget configured.

4. get_embed {"researchId":"example_study_3","type":"inline"}
   Example result: Widget configuration and install snippet.

Agent: Here is the inline widget snippet. Which feedback page should receive it?
   The agent places the snippet only on the page the user approves.```

### All 15 tools

| Tool | Purpose | Required input |
| --- | --- | --- |
| `ping` | Check the connection and sign in. | None |
| `list_researches` | List studies in the user's account. | None |
| `get_research` | Read one study and its interview guide. | `researchId` |
| `list_interviews` | List interviews for a study. | `researchId` |
| `get_interview` | Read one interview and its transcript. | `interviewId` |
| `list_products` | List products in the user's account. | None |
| `create_product` | Create a product after the user agrees. | `name`, `description`, `category` |
| `create_research` | Create a draft study. | `name`, `description`, `goals`, `topics` |
| `edit_research` | Change a study as requested by the user. | `researchId` |
| `link_product` | Link a study to a product. | `researchId`, `productId` |
| `publish_research` | Publish a specific study after the human confirms. | `researchId`, `language` |
| `list_embeds` | List website widgets for a study. | `researchId` |
| `get_embed` | Read a website widget's configuration. | `researchId`, `type` |
| `configure_embed` | Change a website widget as requested by the user. | `researchId`, `type` |
| `send_feedback` | Report a problem with Frank AI Researcher. | `goal`, `problem` |

### If a tool fails

Use ping if the connection stops working, because ping checks that the server is reachable and your sign in works. The send_feedback tool reports a problem with Frank to the Frank AI Researcher team. Before reporting, check the current state after an unclear write, and do not include participant details or credentials in a report.

For more copy and paste research prompts, see [MCP prompt recipes](https://nar-vardanyan.github.io/frank-mcp/mcp-prompt-recipes.md).

## If the client cannot connect

Use a client that supports CIMD, or contact `support@hifrank.ai`. Do not add a static API key or switch to a local bridge that requires Dynamic Client Registration.

## After connecting

Ask the agent to draft a study and review it before approving publication. Today you bring your own customers or participants. Managed participant recruitment is coming soon.
