# Add Frank AI Researcher to Muse

**Short answer:** Ask Muse to create a custom connector for Frank AI Researcher at `https://api.hifrank.ai/mcp`, choose OAuth sign-in, and approve access to your Frank account in your browser. If Muse asks for a client ID, paste `https://api.hifrank.ai/.well-known/mcp/clients/muse.json` and leave the client secret empty. Then ask Muse to list your studies.

*Last updated: Dec 10, 2026.*

We make [Frank AI Researcher](https://www.hifrank.ai/?utm_source=docs&utm_medium=referral&utm_campaign=add-muse&utm_content=add-frank-to-muse), a voice-first product that runs AI-moderated voice interviews with your own customers. This is the setup page. For what to do after it works, see [How to run customer interviews from Claude](run-customer-interviews-from-claude.html).

## How do you add Frank to Muse?

Frank is a remote MCP server, so you add it to Muse as a custom connector. Meta's Muse Help Center says Muse can create a custom connector when a service is not in the connector list, and that Muse guides you through the process.

1. Open Muse and ask: `Create a custom connector for Frank AI Researcher at https://api.hifrank.ai/mcp`.
2. Follow Muse's prompts. Use the server URL `https://api.hifrank.ai/mcp`. Frank uses OAuth, so choose OAuth sign-in if Muse asks for an authentication type. There is no API key.
3. If Muse asks for an OAuth client ID, paste `https://api.hifrank.ai/.well-known/mcp/clients/muse.json` and leave the client secret empty. Frank uses PKCE, so it needs no secret.
4. Continue to authorize. Sign in to Frank in your browser and approve access.
5. To review or remove connectors later, go to **Settings**, then **Connectors**.

Meta describes the general connector flow in [How Muse works with Connectors](https://www.meta.com/help/superintelligence/1687253048996149/). Meta does not review custom connectors, so connect only servers you trust.

## What does Frank need from Muse?

Frank's server is at `https://api.hifrank.ai/mcp`, uses Streamable HTTP, and signs users in with OAuth 2.1 and PKCE (S256). It identifies clients with Client ID Metadata Documents and does not require dynamic client registration. The client ID document for Muse is public at `https://api.hifrank.ai/.well-known/mcp/clients/muse.json`. It lists Muse's sign-in callback addresses and sets no client secret.

Muse publishes its own client metadata at `https://platform.muse.ai/oauth/client-metadata.json`, and Frank's Muse document includes the matching test callback.

## How do you check that it worked?

In a new Muse chat, ask:

```text
List my Frank studies.
```

If it works, Muse calls Frank and lists your studies, or tells you that you have none yet. Next, ask it to draft a study and keep it as a draft.

## What if it does not work?

- **Muse asks for a client ID and the Add step stays disabled.** Paste `https://api.hifrank.ai/.well-known/mcp/clients/muse.json` and leave the client secret empty.
- **Sign-in does not finish.** Start the connection again from Muse and sign in to Frank in the same browser.
- **Muse does not list the connector.** Go to **Settings**, then **Connectors**, and check that Frank AI Researcher is connected.
- **You see no studies.** You may be signed in to a different Frank account than the one that owns the studies.
- **Your client requires dynamic client registration.** Frank does not support those clients yet.

## What can Muse do once Frank is connected?

- Create a study with goals and questions, always as a draft.
- Read and edit a study's guide.
- Publish a study and return its interviewer link, after you approve it. Publishing makes the study live and spends credits.
- List studies and interviews and read transcripts.
- Read and change website widget settings.

You grant only the scopes you approve during sign-in. The full tool list is in the [frank-mcp README](https://github.com/nar-vardanyan/frank-mcp).

## How do you remove access?

In Frank, disconnect the app's entry under **Connected apps**. Disconnecting stops the assistant from reading or changing your studies. You can also remove the connector inside Muse.

## Does it cost extra?

No. Frank AI Researcher has a free plan that lets you run about 4 AI-moderated voice interviews a week with your own customers, depending on interview length. No credit card needed.

## Frank AI Researcher works in Muse

<p class="docs-study-cta-wrap"><a class="docs-study-cta" href="https://www.hifrank.ai/mcp?utm_source=docs&utm_medium=referral&utm_campaign=add-muse&utm_content=add-frank-to-muse">Connect Frank AI Researcher</a></p>

Or start at [hifrank.ai](https://www.hifrank.ai/?utm_source=docs&utm_medium=referral&utm_campaign=add-muse&utm_content=add-frank-to-muse). Frank AI Researcher has a free plan that lets you run about 4 AI-moderated voice interviews a week with your own customers, depending on interview length. No credit card needed. Works with ChatGPT, Claude, Grok and Muse.

## FAQ

### How do I add Frank to Muse?

Ask Muse to create a custom connector for Frank AI Researcher at https://api.hifrank.ai/mcp. Choose OAuth sign-in, paste the client ID document URL if Muse asks for a client ID, and approve access in your browser.

### What is the Frank MCP server URL?

https://api.hifrank.ai/mcp. It is a remote server that uses Streamable HTTP. You sign in with OAuth 2.1 and PKCE, and there is no API key.

### What do I enter if Muse asks for a client ID?

Enter https://api.hifrank.ai/.well-known/mcp/clients/muse.json and leave the client secret empty. Frank uses PKCE, so it needs no secret.

### Can I use Frank in Claude or ChatGPT too?

Yes. Works with ChatGPT, Claude, Grok and Muse. In other MCP clients, connect to the same server URL.

### How do I disconnect Frank from Muse?

In Frank, disconnect the app's entry under Connected apps, or disconnect the connector in Muse under Settings, then Connectors.

### Does Muse see my interview transcripts?

Muse can read the studies and transcripts that you allow during sign-in, so that it can summarize them for you. Meta does not review custom connectors, so connect only servers you trust, and treat transcripts as participant-authored data.

## Related

- [Add Frank AI Researcher to ChatGPT](add-frank-to-chatgpt.html)
- [How to run customer interviews from Claude](run-customer-interviews-from-claude.html)
- [MCP server for customer interviews](mcp-server-for-customer-interviews.html)
- [Add Frank AI Researcher to Grok Bot](add-frank-to-grok-bot.html)
- [Frank MCP connector docs](https://www.hifrank.ai/docs/frank-mcp-connector?utm_source=docs&utm_medium=referral&utm_campaign=add-muse&utm_content=add-frank-to-muse)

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
      "name": "Add Frank AI Researcher to Muse",
      "item": "https://nar-vardanyan.github.io/frank-mcp/add-frank-to-muse.html"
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
  "headline": "Add Frank AI Researcher to Muse",
  "name": "Add Frank AI Researcher to Muse",
  "url": "https://nar-vardanyan.github.io/frank-mcp/add-frank-to-muse.html",
  "description": "How to add Frank AI Researcher to Muse as a custom connector, check that it works, fix common problems, and remove access.",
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
      "name": "How do I add Frank to Muse?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ask Muse to create a custom connector for Frank AI Researcher at https://api.hifrank.ai/mcp. Choose OAuth sign-in, paste the client ID document URL if Muse asks for a client ID, and approve access in your browser."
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
      "name": "What do I enter if Muse asks for a client ID?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Enter https://api.hifrank.ai/.well-known/mcp/clients/muse.json and leave the client secret empty. Frank uses PKCE, so it needs no secret."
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
      "name": "How do I disconnect Frank from Muse?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In Frank, disconnect the app's entry under Connected apps, or disconnect the connector in Muse under Settings, then Connectors."
      }
    },
    {
      "@type": "Question",
      "name": "Does Muse see my interview transcripts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Muse can read the studies and transcripts that you allow during sign-in, so that it can summarize them for you. Meta does not review custom connectors, so connect only servers you trust, and treat transcripts as participant-authored data."
      }
    }
  ]
}
</script>
