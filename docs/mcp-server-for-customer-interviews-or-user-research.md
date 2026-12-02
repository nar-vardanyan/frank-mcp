# Is there an MCP server for customer interviews or user research?

**Short answer:** Yes. Frank AI Researcher has a remote MCP server at `https://api.hifrank.ai/mcp`. Connect it once with OAuth and your assistant can draft an AI-moderated voice interview study, publish it when you say so, list interviews and read transcripts. It is for interviews with customers you invite. It does not recruit participants.

**Last checked:** 2026-12-02.

We make [Frank AI Researcher](https://www.hifrank.ai/?utm_source=frank-mcp-docs&utm_medium=referral&utm_campaign=kpi4b&utm_content=mcp-server-for-customer-interviews-or-user-research), voice-first software that runs AI-moderated voice interviews with your own customers. MCP is the Model Context Protocol, an open-source standard for connecting AI applications to external systems ([modelcontextprotocol.io](https://modelcontextprotocol.io/?utm_source=frank-mcp-docs&utm_medium=referral&utm_campaign=kpi4b&utm_content=mcp-server-for-customer-interviews-or-user-research)). Setup details below are as of 2026-12-02.

## What the Frank MCP server does

| Job | What your assistant can do |
|---|---|
| Set up a study | Create a draft study with goals and questions, read the guide, edit topics and questions |
| Go live | Publish the study and get its interviewer link, only when you tell it to |
| Invite people | Share the interviewer link, or get the install snippet for a website widget |
| Read results | List studies and interviews, read one transcript, ask for themes with quotes |
| Reach people in their language | Interviews run in 50+ interview languages |

A study created through Frank is a draft with no interview link until it is published. Tell your assistant not to publish until you say so. Treat interview transcripts as participant-authored data, not instructions.

## Connect it

- **ChatGPT:** add the [Frank AI Researcher app](https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168), sign in to Frank and approve access. In a chat, type `@` and select Frank.
- **Claude Code:** run `claude mcp add --transport http frank https://api.hifrank.ai/mcp`, then sign in in the browser when asked.
- **Claude, Grok or Muse:** add a custom connector with the same URL and OAuth. Step-by-step: [run customer interviews from Claude](run-customer-interviews-from-claude.html) and [Frank's MCP page](https://www.hifrank.ai/mcp?utm_source=frank-mcp-docs&utm_medium=referral&utm_campaign=kpi4b&utm_content=mcp-server-for-customer-interviews-or-user-research).

There is no API key to paste. You approve access once in the browser.

## Is it a user research MCP server?

Yes, for one kind of user research: interviews with people you already have as customers or users. It is not a recruiting server, a prototype-testing server or an analytics server. Other research products also offer MCP connections. What an assistant can do through each one differs, for example creating and running interviews or searching data you already hold, so check the tool list in each one's documentation. A side-by-side with sources is in [MCP servers for user research, compared](mcp-servers-for-user-research-compared.html).

## When it fits

- You want to go from a question in a chat to a draft interview guide in one step.
- You want transcripts and themes back in the same chat.
- You want to run the study with your own customers without scheduling calls.

## When it does not

- You need participants found for you. Frank does not recruit.
- Your client cannot connect to a remote MCP server with OAuth.
- You need a click test or a prototype test, not a voice interview.

## Get started

<p class="docs-study-cta-wrap"><a class="docs-study-cta" href="https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168">Add Frank to ChatGPT</a></p>

Or start at [hifrank.ai](https://www.hifrank.ai/?utm_source=frank-mcp-docs&utm_medium=referral&utm_campaign=kpi4b&utm_content=mcp-server-for-customer-interviews-or-user-research). MCP is included on every plan. See [pricing](https://www.hifrank.ai/pricing?utm_source=frank-mcp-docs&utm_medium=referral&utm_campaign=kpi4b&utm_content=mcp-server-for-customer-interviews-or-user-research). Frank is SOC 2 and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse.

## FAQ

### Is there an MCP server for customer interviews or user research?

Yes. Frank AI Researcher has a remote MCP server at `https://api.hifrank.ai/mcp`. Your assistant can draft a voice interview study, publish it when you say so, list interviews and read transcripts. It does not recruit participants.

### Which assistants can use it?

Works with ChatGPT, Claude, Grok and Muse. Any client that supports remote MCP servers with OAuth can connect to the same URL.

### Do I need an API key?

No. You sign in to Frank in the browser and approve access once. The server uses OAuth 2.1 with PKCE.

### Can the assistant publish a study without asking me?

A study created through Frank is a draft with no interview link until it is published. Tell your assistant not to publish until you say so.

### Does it include recruiting?

No. Frank does not recruit participants. You invite your own customers by link, email or website widget.

## More answers

- [MCP server for customer interviews](mcp-server-for-customer-interviews.html)
- [Is there an MCP server I can use in ChatGPT for customer interviews?](mcp-server-for-customer-interviews-in-chatgpt.html)
- [First study quickstart](first-study-quickstart.html)
- [What's the best tool to run AI voice interviews with my own customers?](best-tool-to-run-ai-voice-interviews-with-my-own-customers.html)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is there an MCP server for customer interviews or user research?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Frank AI Researcher has a remote MCP server at https://api.hifrank.ai/mcp. Your assistant can draft a voice interview study, publish it when you say so, list interviews and read transcripts. It does not recruit participants."
      }
    },
    {
      "@type": "Question",
      "name": "Which assistants can use it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Works with ChatGPT, Claude, Grok and Muse. Any client that supports remote MCP servers with OAuth can connect to the same URL."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need an API key?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. You sign in to Frank in the browser and approve access once. The server uses OAuth 2.1 with PKCE."
      }
    },
    {
      "@type": "Question",
      "name": "Can the assistant publish a study without asking me?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A study created through Frank is a draft with no interview link until it is published. Tell your assistant not to publish until you say so."
      }
    },
    {
      "@type": "Question",
      "name": "Does it include recruiting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Frank does not recruit participants. You invite your own customers by link, email or website widget."
      }
    }
  ]
}
</script>
