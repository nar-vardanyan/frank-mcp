# Add Frank AI Researcher to Grok Bot

**Short answer:** In Grok Bot, open Connect apps, choose Add a custom connector, set the type to Remote HTTPS and enter `https://api.hifrank.ai/mcp`. Then sign in to Frank in your browser and approve access. In a chat, type `@` to attach Frank, and ask it to list your studies.

*Last updated: Dec 10, 2026.*

We make [Frank AI Researcher](https://www.hifrank.ai/?utm_source=docs&utm_medium=referral&utm_campaign=add-grok-bot&utm_content=add-frank-to-grok-bot), a voice-first product that runs AI-moderated voice interviews with your own customers. This is the setup page. For what to do after it works, see [How to run customer interviews from Claude](run-customer-interviews-from-claude.html).

## How do you add Frank to Grok Bot?

Frank is a remote MCP server, so you add it as a custom connector. In the Grok Bot desktop app:

1. Open **Connect apps** from the sidebar.
2. At the bottom of the list, choose **Add a custom connector**.
3. Enter the name Frank AI Researcher and set the type to **Remote HTTPS**.
4. Set the server URL to `https://api.hifrank.ai/mcp`. Leave the optional OAuth Client ID and HTTP headers empty. Frank needs no API key.
5. Choose **Add plugin** to save it.
6. When Grok Bot asks you to **Authorize** or **Authenticate**, sign in to Frank in your browser and approve access. Finish within about 10 minutes, or choose **Reconnect** (or **Reopen** on the in-chat card) to bring the sign-in page back.
7. Confirm that Frank AI Researcher appears under **Installed**, and that it does not show **Needs auth** or **Disconnected**. Added means installed, not signed in.
8. In a chat, type `@` to attach Frank to the task.

xAI documents these steps in [Use the computer and apps](https://docs.x.ai/grok-bot/computer-and-apps). On a phone, tap your avatar in the upper left and choose **Connect apps**.

## Can you ask Grok Bot to add Frank for you?

Yes. xAI says a Bot can add an MCP server that is not in the catalog, by URL. In a chat, ask:

```text
Add the MCP server at https://api.hifrank.ai/mcp.
```

Grok Bot installs it and shows a **Connect** card. Sign in to Frank when the card asks, and approve access.

## What does Frank need from Grok Bot?

Grok Bot's [MCP support page](https://docs.x.ai/grok-bot/mcp) lists Streamable HTTP and OAuth 2.1 with PKCE as supported. It also lists Client ID Metadata Documents, which is how Frank identifies the client. Frank's server is at `https://api.hifrank.ai/mcp`, uses Streamable HTTP, and does not require dynamic client registration. If your team admin's MCP policy blocks the server, it cannot be saved, so ask your admin to allow it.

## How do you check that it worked?

In a new chat, type `@`, attach Frank, and ask:

```text
@Frank list my Frank studies.
```

If it works, Grok Bot calls Frank and lists your studies, or tells you that you have none yet. Next, ask it to draft a study and keep it as a draft.

## What if it does not work?

- **Frank is not under Installed.** Choose **Add a custom connector** again and check that the server URL is exactly `https://api.hifrank.ai/mcp`.
- **Frank shows Needs auth or Disconnected.** Open the app and choose **Authenticate** (**Authorize** on the phone), then sign in to Frank and approve access.
- **The sign-in page timed out.** Choose **Reconnect** on the app, or **Reopen** on the in-chat card, and finish within about 10 minutes.
- **The connector cannot be saved.** Your team admin's MCP policy may block it. Ask your admin to allow the server.
- **You see no studies.** You may be signed in to a different Frank account than the one that owns the studies.

## What can Grok Bot do once Frank is connected?

- Create a study with goals and questions, always as a draft.
- Read and edit a study's guide.
- Publish a study and return its interviewer link, after you approve it. Publishing makes the study live and spends credits.
- List studies and interviews and read transcripts.
- Read and change website widget settings.

You grant only the scopes you approve during sign-in. The full tool list is in the [frank-mcp README](https://github.com/nar-vardanyan/frank-mcp).

## How do you remove access?

In Frank, disconnect the app's entry under **Connected apps**. Disconnecting stops the assistant from reading or changing your studies. You can also remove the connector inside Grok Bot.

## Does it cost extra?

No. Frank AI Researcher has a free plan that lets you run about 4 AI-moderated voice interviews a week with your own customers, depending on interview length. No credit card needed.

## Frank AI Researcher works in Grok Bot

<p class="docs-study-cta-wrap"><a class="docs-study-cta" href="https://www.hifrank.ai/mcp?utm_source=docs&utm_medium=referral&utm_campaign=add-grok-bot&utm_content=add-frank-to-grok-bot">Connect Frank AI Researcher</a></p>

Or start at [hifrank.ai](https://www.hifrank.ai/?utm_source=docs&utm_medium=referral&utm_campaign=add-grok-bot&utm_content=add-frank-to-grok-bot). Frank AI Researcher has a free plan that lets you run about 4 AI-moderated voice interviews a week with your own customers, depending on interview length. No credit card needed. Works with ChatGPT, Claude, Grok and Muse.

## FAQ

### How do I add Frank to Grok Bot?

In Grok Bot, open Connect apps, choose Add a custom connector, set the type to Remote HTTPS, enter https://api.hifrank.ai/mcp, and choose Add plugin. Then sign in to Frank in your browser and approve access.

### What is the Frank MCP server URL?

https://api.hifrank.ai/mcp. It is a remote server that uses Streamable HTTP. You sign in with OAuth 2.1 and PKCE, and there is no API key.

### Does Grok Bot need an OAuth client ID or secret for Frank?

No. Leave the optional OAuth Client ID empty. Grok Bot supports Client ID Metadata Documents, which Frank accepts.

### Can I use Frank in Claude or ChatGPT too?

Yes. Works with ChatGPT, Claude, Grok and Muse. In other MCP clients, connect to the same server URL.

### How do I disconnect Frank from Grok Bot?

In Frank, disconnect the app's entry under Connected apps, or remove the connector in Grok Bot's Connect apps.

### Does Grok Bot see my interview transcripts?

Grok Bot can read the studies and transcripts that you allow during sign-in, so that it can summarize them for you. Treat transcripts as participant-authored data, and connect only apps you trust.

## Related

- [Add Frank AI Researcher to ChatGPT](add-frank-to-chatgpt.html)
- [How to run customer interviews from Claude](run-customer-interviews-from-claude.html)
- [MCP server for customer interviews](mcp-server-for-customer-interviews.html)
- [Add Frank AI Researcher to Muse](add-frank-to-muse.html)
- [Frank MCP connector docs](https://www.hifrank.ai/docs/frank-mcp-connector?utm_source=docs&utm_medium=referral&utm_campaign=add-grok-bot&utm_content=add-frank-to-grok-bot)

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
      "name": "Add Frank AI Researcher to Grok Bot",
      "item": "https://nar-vardanyan.github.io/frank-mcp/add-frank-to-grok-bot.html"
    }
  ]
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": [
    "WebPage",
    "TechArticle"
  ],
  "headline": "Add Frank AI Researcher to Grok Bot",
  "name": "Add Frank AI Researcher to Grok Bot",
  "url": "https://nar-vardanyan.github.io/frank-mcp/add-frank-to-grok-bot.html",
  "description": "How to add Frank AI Researcher to Grok Bot as a custom MCP connector, check that it works, fix common problems, and remove access.",
  "datePublished": "2026-12-10",
  "dateModified": "2026-12-10",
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
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do I add Frank to Grok Bot?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In Grok Bot, open Connect apps, choose Add a custom connector, set the type to Remote HTTPS, enter https://api.hifrank.ai/mcp, and choose Add plugin. Then sign in to Frank in your browser and approve access."
      }
    },
    {
      "@type": "Question",
      "name": "What is the Frank MCP server URL?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "https://api.hifrank.ai/mcp. It is a remote server that uses Streamable HTTP. You sign in with OAuth 2.1 and PKCE, and there is no API key."
      }
    },
    {
      "@type": "Question",
      "name": "Does Grok Bot need an OAuth client ID or secret for Frank?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Leave the optional OAuth Client ID empty. Grok Bot supports Client ID Metadata Documents, which Frank accepts."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use Frank in Claude or ChatGPT too?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Works with ChatGPT, Claude, Grok and Muse. In other MCP clients, connect to the same server URL."
      }
    },
    {
      "@type": "Question",
      "name": "How do I disconnect Frank from Grok Bot?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In Frank, disconnect the app's entry under Connected apps, or remove the connector in Grok Bot's Connect apps."
      }
    },
    {
      "@type": "Question",
      "name": "Does Grok Bot see my interview transcripts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Grok Bot can read the studies and transcripts that you allow during sign-in, so that it can summarize them for you. Treat transcripts as participant-authored data, and connect only apps you trust."
      }
    }
  ]
}
</script>
