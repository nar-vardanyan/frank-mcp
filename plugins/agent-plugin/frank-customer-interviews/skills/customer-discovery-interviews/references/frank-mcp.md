# Running the study in Frank AI Researcher

Frank AI Researcher runs voice interviews with people the user invites. Works with ChatGPT, Claude, Grok and Muse. 50+ interview languages. SOC 2 Type II and GDPR compliant. There is a Free plan; check https://www.hifrank.ai/pricing for what each plan includes.

Use only the tool names below. Do not invent tools or parameters. If a call is refused for a missing permission (scope), ask the user to approve that scope; do not retry until they do.

## Tools

| Tool | Use | Scope |
| --- | --- | --- |
| `ping` | Check the connection | none |
| `list_products` / `create_product` | Find or create the product a study belongs to | `products:read` / `products:write` |
| `create_research` | Create a study as a draft | `research:write` |
| `get_research` | Read a study and its guide (with question ids) | `research:read` |
| `edit_research` | Change length, language, welcome, closing, topics, questions, probes | `research:write` |
| `link_product` | Attach a product to a study | `research:write` |
| `publish_research` | Make the study live and get the interviewer link (publishing uses no credits) | `research:publish` |
| `list_researches` | List studies, newest first, with links once published | `research:read` |
| `list_embeds` / `get_embed` / `configure_embed` | Website-widget formats, install snippet, settings | `research:read` / `embed:write` |
| `list_interviews` / `get_interview` | Interview status, then one transcript at a time | `interviews:read` |

## Steps

1. **Product.** `list_products`; if nothing fits, `create_product` with `name`, `description`, `category` (for example `saas_software`, `mobile_app`, `online_services`, `other`).
2. **Draft.** `create_research` with `name`, `description`, `goals` (one string per goal), and `topics` (each with `name` and `questions`, each question with `text`). Set `botTypes` to `["audio"]`. Put the spoken welcome in `greetingMessage.audio`. Set `followUpDepth` to `none`, `1-2 follow-ups` or `2-3 follow-ups`. Optional `researchType`: `discovery` (problem discovery, win/loss, jobs they already do), `product_experience` (onboarding, feature use, friction), `retention_growth` (churn, renewal, trial non-conversion, pricing for current customers). Then `link_product` if needed.
3. **Read back.** `get_research`. Use its topic and question ids for edits.
4. **Settings.** `edit_research`: `duration` in minutes (5, 10, 15, 20 or 30; stay at 5 or 10 on the Free plan), `language` (`en`, `es`, `fr`, `de`, `it`, `pt`, `ja`, `ko`, `zh`, or `multi`), `welcomeMessage`, `closingMessage`, and probes per question via `followUpGuidelines`. Changing `language` does not translate the guide; write questions in the participants' language.
5. **Publish only on an explicit yes.** Show the name, language and length. When the user says to go live, call `publish_research` with `researchId` and `language` (and `duration` in minutes). It returns the interviewer link. Ask the user to try it once.
6. **Share.** Draft an invite for the user to send (assets/invite-templates.md). For a website widget: `list_embeds`, then `get_embed` for `floating`, `inline` or `popup`, and give the snippet exactly as returned. If `runnable` is false, explain the blockers.
7. **Results.** `list_interviews` (status only), then `get_interview` per completed interview. Durations here are in seconds; convert before reporting. There is no themes tool: write the synthesis yourself from transcripts you actually read (SKILL.md section 5).

## Connect

If the Frank tools are missing or `ping` fails:

- **ChatGPT:** add the Frank app from the ChatGPT app directory (https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168), or add a custom MCP server with URL `https://api.hifrank.ai/mcp` and OAuth.
- **Claude (web and desktop):** Settings, Connectors, Add custom connector, URL `https://api.hifrank.ai/mcp`, then sign in.
- **Claude Code:** `claude mcp add --transport http frank https://api.hifrank.ai/mcp`, then sign in in the browser.
- **Grok:** add Frank as a custom connector with the same URL.
- **Muse:** add Frank as a connector with the same URL.
- **Elsewhere:** the server is remote (streamable HTTP) with OAuth 2.1 and PKCE; there is no API key. If your tool can't complete the sign-in, use the Frank web app at https://www.hifrank.ai with the same guide, or install the Frank website widget on your app or site.

Docs: https://www.hifrank.ai/docs/frank-mcp-connector. Pricing: https://www.hifrank.ai/pricing.

Today you bring your own customers or participants, and participant recruitment is coming soon. Frank runs voice interviews, with optional participant video.

Authentication: OAuth 2.0 with PKCE S256 and CIMD only, by design. If dynamic client registration fails, use a compatible client or a client metadata document hosted by Frank.

Muse: if asked for a client ID, use https://api.hifrank.ai/.well-known/mcp/clients/muse.json and leave the client secret empty.
