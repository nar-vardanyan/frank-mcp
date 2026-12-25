# Connect Your First MCP Server

**Short answer.** A remote MCP server is an HTTPS endpoint that lets an AI assistant use another service's tools through the Model Context Protocol. On a remote OAuth server such as Frank AI Researcher at `https://api.hifrank.ai/mcp`, the client uses Streamable HTTP, and sign-in uses OAuth 2.0 Authorization Code with PKCE (`S256`) and a Client ID Metadata Document, where the `client_id` is an HTTPS URL. Connect in three steps: add the server URL in the client, sign in to the service in your browser and approve the scopes needed for the task, then run one read-only tool call to confirm the connection.

*Last checked: December 25, 2026. Server facts below were read from the live Frank authorization metadata and server card on that date.*

We make [Frank, the AI researcher by Prelaunch](https://www.hifrank.ai/). Frank AI Researcher runs voice interviews, with optional participant video, with your own customers. Works with ChatGPT, Claude, Grok and Muse.

## What you need before you start

Connecting a remote MCP server takes three things:

1. **A client that can add a remote MCP server.** The menus differ. The server URL does not.
2. **An account on the service.** For the worked example, that is a Frank account. Free plan available.
3. **The server URL.** It is an HTTPS address, often ending in `/mcp`. For Frank AI Researcher it is `https://api.hifrank.ai/mcp`.

MCP servers are not all remote, and they do not all use the same sign-in. Check the service's own docs before you follow a tutorial written for a different server.

| Type | What you are given | What the client does |
|---|---|---|
| Remote, OAuth | An HTTPS URL, and a browser sign-in | Adds the URL, then opens the service so you can approve access |
| Remote, API key | An HTTPS URL, and a key from the service | Stores the key in a header or config field the service documents |
| Local, command | A command such as `npx` or `uvx` | Starts that process on your machine |

A remote server needs no local install. Frank AI Researcher's MCP server is remote and uses OAuth only. It does not accept an API key on `/mcp`. API keys, where Frank offers them, are for the REST API.

The repository `frank-mcp` is a setup guide and docs site. It is not the MCP server. The live remote MCP server is `https://api.hifrank.ai/mcp`.

## Worked example: connecting Frank AI Researcher

| Item | Frank AI Researcher |
|---|---|
| Server URL | `https://api.hifrank.ai/mcp` |
| Transport | Streamable HTTP |
| Sign-in | OAuth 2.0 Authorization Code with PKCE `S256`, in the browser |
| Client identity | Client ID Metadata Document (CIMD). The `client_id` is an HTTPS URL |
| API key on `/mcp` | Not used. `/mcp` is OAuth only |
| Tools | 15, listed on the [server card](https://api.hifrank.ai/.well-known/mcp/server-card.json) |
| Assistants | Works with ChatGPT, Claude, Grok and Muse. |
| Plan | Free plan available. Paid plans, billed monthly: Starter $59, Growth $199, Business $375. See [pricing](https://www.hifrank.ai/pricing). |
| Interviews | Voice interviews, with optional participant video, in 50+ languages |
| Participants | Participant recruitment is coming soon (today you bring your own customers or participants). |

### How CIMD works on this server

Frank's MCP authorization has been CIMD-only by design since August 21, 2026. That is the intended architecture.

1. The client reads [`https://api.hifrank.ai/.well-known/oauth-authorization-server`](https://api.hifrank.ai/.well-known/oauth-authorization-server).
2. On December 25, 2026 that document set `client_id_metadata_document_supported` to `true`, listed `S256` as the PKCE method, and listed `none` as the token endpoint authentication method. It did not advertise a `registration_endpoint`.
3. A CIMD client uses the HTTPS URL of its client metadata document as the `client_id`. It does not need to register first.
4. Frank reads that document and checks that the `redirect_uri` is one the document declares.
5. The browser goes to Frank's consent screen. After you sign in and approve, the client exchanges the authorization code at `https://api.hifrank.ai/oauth/token` with the PKCE verifier, then calls tools with the access token.

A `client_id` that is not an HTTPS metadata URL is rejected with `400 invalid_client` and the description `client_id must be the https URL of a client ID metadata document`. An authorize request that omits `scope` is returned to the client with `invalid_scope`.

Some clients do not host their own metadata document. For those clients, Frank can host a metadata document. That is already done for Muse: if Muse asks for a client ID, use `https://api.hifrank.ai/.well-known/mcp/clients/muse.json` and leave the client secret empty. Frank accepts public clients with PKCE, so there is no client secret to paste.

Dynamic Client Registration is a different way for a client to obtain a `client_id`. A client that supports CIMD does not need a registration endpoint. If a client can only register dynamically, and it cannot send a CIMD URL or use a Frank-hosted metadata document, it cannot obtain a client ID from this server today.

On December 25, 2026, an unauthenticated authorize request that used a client's CIMD URL, a documented callback, PKCE `S256` and a scope was redirected to Frank's consent screen for the ChatGPT, Claude, Claude Code and Muse client documents. That check shows the authorization step can start. It is not a recorded consent, token exchange and tool call.

## Step-by-step client setup

Every client below uses the same server URL and the same approval step. What changes is where you add the connector, and whether the client asks for a client ID.

### ChatGPT

Frank AI Researcher is available from its listing in ChatGPT. You can also add it as a custom MCP server.

1. Open the Frank AI Researcher listing in ChatGPT and add Frank. If the listing is not available in your workspace, add a custom MCP server with the URL `https://api.hifrank.ai/mcp` and OAuth.
2. Sign in to Frank in your browser and approve access. Review the scopes and approve only the ones needed for the task.
3. In a chat, select Frank, then run the check in [Verify your connection](#verify-your-connection).

ChatGPT supports CIMD and sends a metadata document URL as the `client_id` when the server advertises CIMD. If the listing is missing, check the account, the workspace policy, the app's availability and the client version. A workspace admin may need to allow it.

More detail: [Add Frank AI Researcher to ChatGPT](add-frank-to-chatgpt.html).

### Claude (web and desktop)

1. In Claude, open **Settings**, then **Connectors**.
2. Add a custom connector named Frank AI Researcher, and set the URL to `https://api.hifrank.ai/mcp`.
3. Continue, sign in to Frank in the browser, and review the permission screen. Approve only the scopes needed for the intended task.
4. Enable the connector in a chat, then run the check in [Verify your connection](#verify-your-connection).

Claude uses CIMD when the authorization server metadata has `client_id_metadata_document_supported: true` and `none` in `token_endpoint_auth_methods_supported`. Frank publishes both.

More detail: [How to run customer discovery interviews with Claude and Frank](how-to-run-customer-discovery-interviews-with-claude-and-frank-mcp.html).

### Claude Code

Add the remote server, then authenticate:

```bash
claude mcp add --transport http frank https://api.hifrank.ai/mcp
```

Claude Code supports servers that use CIMD instead of Dynamic Client Registration, and discovers that automatically. When it asks you to authenticate, open the URL it prints, sign in to Frank, approve access, and return to the terminal.

Check the saved server:

```bash
claude mcp list
```

You should see `frank` with the URL `https://api.hifrank.ai/mcp`. If the server is listed but a tool call fails, check the sign-in and the scopes that were granted.

### Grok and Muse

**Grok Bot.** Open **Connect apps**, choose **Add a custom connector**, set the type to **Remote HTTPS**, and enter `https://api.hifrank.ai/mcp`. Leave an optional OAuth Client ID empty unless Grok asks for a metadata URL. Sign in to Frank in the browser and approve access. Confirm that Frank AI Researcher is installed and does not show **Needs auth**. In a chat, type `@` to attach Frank.

**Muse.** Ask Muse to create a custom connector:

```
Create a custom connector named Frank AI Researcher using https://api.hifrank.ai/mcp.
```

Choose OAuth if Muse asks for an authentication type. If Muse asks for a client ID, paste `https://api.hifrank.ai/.well-known/mcp/clients/muse.json` and leave the client secret empty. Sign in to Frank and approve access.

More detail: [Add Frank AI Researcher to Grok Bot](add-frank-to-grok-bot.html) and [Add Frank AI Researcher to Muse](add-frank-to-muse.html).

### Troubleshooting and client auth compatibility

| Client or situation | How the client identifies itself | What to check on Frank |
|---|---|---|
| ChatGPT | CIMD. Sends its metadata document URL as the `client_id` when CIMD is advertised | Add the listing, or a custom MCP server at `https://api.hifrank.ai/mcp` with OAuth. Finish the browser sign-in |
| Claude web and desktop | CIMD, when the server advertises CIMD and public-client authentication | Add a custom connector with the same URL. Approve only the scopes needed for the task |
| Claude Code | CIMD, discovered automatically | `claude mcp add --transport http frank https://api.hifrank.ai/mcp`, then authenticate |
| Grok | Custom remote HTTPS connector | Add `https://api.hifrank.ai/mcp`. Leave an optional client ID empty unless the client asks for a metadata URL |
| Muse | Frank-hosted CIMD | If asked for a client ID, use `https://api.hifrank.ai/.well-known/mcp/clients/muse.json` and leave the secret empty |
| `mcp-remote` | The default path uses Dynamic Client Registration. CIMD is used only when `--client-metadata-url` is set and the server advertises CIMD | `npx mcp-remote https://api.hifrank.ai/mcp` follows the default registration path, and Frank does not advertise a registration endpoint. `--client-metadata-url` helps only if that document lists `mcp-remote`'s localhost callback. Frank does not host `https://api.hifrank.ai/.well-known/mcp/clients/mcp-remote.json`, and the Muse document lists Muse callbacks, not a localhost callback |
| A client that only supports Dynamic Client Registration | Asks the server to register it and issue a `client_id` | Check whether the client can send a CIMD URL, or whether a Frank-hosted metadata document exists for that client and the client lets you enter that URL as the client ID. If it can do neither, it cannot obtain a client ID from this server today |

| What you see | What it means | What to do |
|---|---|---|
| `401` with `Authentication required` | The request had no access token. Sign-in did not finish | Reconnect and finish the browser sign-in |
| `400 invalid_client` with `client_id must be the https URL of a client ID metadata document` | The `client_id` was not an HTTPS metadata URL | Check whether the client is sending a CIMD URL, or a Frank-hosted metadata document URL if one exists for that client |
| `invalid_scope` on the redirect back to the client | The authorize request did not include a scope | Retry from the client so it requests the scopes the server advertises |
| A page that says there is nothing to authorize | The consent page was opened directly | Start again from the client's connect flow |
| The connector is listed, but tools fail | Sign-in may be incomplete, or the granted scopes may not cover the tool | Reconnect, then review and approve only the scopes needed for the intended task |
| The study list is empty | Several causes are possible, including a different Frank account | Check that you signed in to the account that owns the studies |

## Verify your connection

A connected label in settings is not enough. Run one read-only tool and read the result.

1. Ask: `Run the Frank ping tool.` A working connection returns a small result with `ok` set to true. `ping` returns no account data.
2. Ask: `List my Frank studies.` This calls `list_researches`. A working connection returns the studies in the signed-in account, or an empty list if that account has none.

Then use one of these prompts to set up or read a real customer voice interview study. Keep the first write as a draft.

1. `Create a draft voice interview study that asks customers who cancelled why they left. Do not publish it.`
2. `Show me the interview guide for that draft, including each topic and question, so I can review it before anything goes live.`
3. `List the completed interviews for this study and read each transcript. Name the interview ID next to each excerpt.`

Publishing is a separate step. `publish_research` makes a study live and returns the interviewer link you send to your own customers or participants. Ask the assistant to publish only after you have reviewed the draft.

## What you can do once connected

The live server card lists 15 tools.

**Read**

| Tool | What it does |
|---|---|
| `ping` | Confirms the server is reachable and the sign-in works |
| `list_researches` | Lists the studies in the account |
| `get_research` | Returns one study, including its guide |
| `list_interviews` | Lists the interviews for one study |
| `get_interview` | Returns one interview, including the transcript |
| `list_products` | Lists the products in the account |
| `list_embeds` | Lists the website widget formats for one study |
| `get_embed` | Returns one widget format's settings and install snippet |

**Setup**

| Tool | What it does |
|---|---|
| `create_product` | Creates a product, the offer customers are interviewed about |
| `create_research` | Creates a draft study with goals and an interview guide |
| `edit_research` | Edits a study's guide and settings |
| `link_product` | Points a study at a product |
| `configure_embed` | Changes one widget format's settings |

**Publish**

| Tool | What it does |
|---|---|
| `publish_research` | Makes a study live and returns the interviewer link |

**Support**

| Tool | What it does |
|---|---|
| `send_feedback` | Reports a problem with Frank to the Frank team |

Frank AI Researcher runs voice interviews, with optional participant video, in 50+ languages. Free plan available. Participant recruitment is coming soon (today you bring your own customers or participants). Works with ChatGPT, Claude, Grok and Muse.

## FAQ

### What is a remote MCP server?

A remote MCP server is an HTTPS endpoint that lets an AI assistant use another service's tools through the Model Context Protocol. You add the URL in the client, approve access, and the assistant can call the server's tools from the conversation. A remote server needs no local install.

### What is the Frank AI Researcher MCP server URL?

The live remote MCP server is `https://api.hifrank.ai/mcp`. It uses Streamable HTTP and OAuth 2.0. The `frank-mcp` repository is a setup guide and docs site, not the server itself.

### Does Frank require Dynamic Client Registration?

No. Frank's MCP authorization is CIMD-only by design: the `client_id` is an HTTPS metadata URL, and the authorization server metadata sets `client_id_metadata_document_supported` to `true`. A client that supports CIMD does not need a registration endpoint. A client that cannot use CIMD, and cannot use a Frank-hosted metadata document, cannot obtain a client ID from this server today.

### Which assistants work with Frank AI Researcher?

Works with ChatGPT, Claude, Grok and Muse. In each one, add `https://api.hifrank.ai/mcp`, sign in to Frank in the browser, and approve access.

### Does Frank recruit participants?

Participant recruitment is coming soon (today you bring your own customers or participants). After a study is published, you share the interviewer link with people you can reach.

## What to read next

- [Frank AI Researcher MCP server for customer interviews or user research](mcp-server-for-customer-interviews-or-user-research.html)
- [Add Frank AI Researcher to ChatGPT](add-frank-to-chatgpt.html)
- [Add Frank AI Researcher to Grok Bot](add-frank-to-grok-bot.html)
- [Add Frank AI Researcher to Muse](add-frank-to-muse.html)
- [Frank pricing](https://www.hifrank.ai/pricing)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Frank AI Researcher docs",
      "item": "https://nar-vardanyan.github.io/frank-mcp/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Connect Your First MCP Server",
      "item": "https://nar-vardanyan.github.io/frank-mcp/connect-your-first-mcp-server.html"
    }
  ]
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": ["WebPage", "TechArticle"],
  "headline": "Connect Your First MCP Server",
  "name": "Connect Your First MCP Server",
  "url": "https://nar-vardanyan.github.io/frank-mcp/connect-your-first-mcp-server.html",
  "description": "How to connect your first remote MCP server, with Frank AI Researcher at https://api.hifrank.ai/mcp as the worked example: Streamable HTTP, OAuth 2.0 PKCE, and Client ID Metadata Documents.",
  "datePublished": "2026-12-25",
  "dateModified": "2026-12-25",
  "author": {
    "@type": "Organization",
    "name": "Frank AI Researcher",
    "url": "https://www.hifrank.ai"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Frank AI Researcher",
    "url": "https://www.hifrank.ai"
  }
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "Connect your first MCP server",
  "description": "Connect a remote MCP server in three steps, using Frank AI Researcher at https://api.hifrank.ai/mcp as the worked example.",
  "step": [
    {
      "@type": "HowToStep",
      "position": 1,
      "name": "Add the server URL",
      "text": "In the client, add a custom remote MCP server and enter https://api.hifrank.ai/mcp."
    },
    {
      "@type": "HowToStep",
      "position": 2,
      "name": "Sign in and approve",
      "text": "Sign in to Frank in your browser and approve only the scopes needed for the task. The client identifies itself with a Client ID Metadata Document."
    },
    {
      "@type": "HowToStep",
      "position": 3,
      "name": "Verify with a read-only tool",
      "text": "Ask the assistant to run the Frank ping tool, then ask it to list your Frank studies."
    }
  ]
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is a remote MCP server?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A remote MCP server is an HTTPS endpoint that lets an AI assistant use another service's tools through the Model Context Protocol. You add the URL in the client, approve access, and the assistant can call the server's tools from the conversation. A remote server needs no local install."
      }
    },
    {
      "@type": "Question",
      "name": "What is the Frank AI Researcher MCP server URL?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The live remote MCP server is https://api.hifrank.ai/mcp. It uses Streamable HTTP and OAuth 2.0. The frank-mcp repository is a setup guide and docs site, not the server itself."
      }
    },
    {
      "@type": "Question",
      "name": "Does Frank require Dynamic Client Registration?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Frank's MCP authorization is CIMD-only by design: the client_id is an HTTPS metadata URL, and the authorization server metadata sets client_id_metadata_document_supported to true. A client that supports CIMD does not need a registration endpoint. A client that cannot use CIMD, and cannot use a Frank-hosted metadata document, cannot obtain a client ID from this server today."
      }
    },
    {
      "@type": "Question",
      "name": "Which assistants work with Frank AI Researcher?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Works with ChatGPT, Claude, Grok and Muse. In each one, add https://api.hifrank.ai/mcp, sign in to Frank in the browser, and approve access."
      }
    },
    {
      "@type": "Question",
      "name": "Does Frank recruit participants?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Participant recruitment is coming soon (today you bring your own customers or participants). After a study is published, you share the interviewer link with people you can reach."
      }
    }
  ]
}
</script>
