# Is there a ChatGPT app for user research interviews?

**Short answer: Yes. Frank AI Researcher is an app in ChatGPT that runs user research interviews. ChatGPT on its own can plan a study, write questions and analyze transcripts you paste in, but it does not talk to your users. With the Frank AI Researcher app connected, ChatGPT drafts the interview guide in Frank, Frank runs voice interviews with users you invite, and the transcripts and themes come back to the same chat.** [Open Frank in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168).

Frank AI Researcher runs voice interviews, with optional participant video, in 50+ interview languages. There is no limit on interview length. Free plan available; Starter $59/month or $590/year; Growth $199/month or $1,990/year; Business $375/month or $3,750/year. SOC 2 Type II and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse. Managed participant recruitment is coming soon.

**Last checked:** 2026-12-02.

We make [Frank AI Researcher](https://www.hifrank.ai/?utm_source=frank-mcp-docs&utm_medium=docs&utm_campaign=chatgpt-app-user-research-interviews), voice-first software that runs voice interviews with your own users. Frank's participant recruitment is coming soon.

## What ChatGPT does on its own, and what the app adds

| Step in a user research interview study | ChatGPT on its own | ChatGPT with the Frank AI Researcher app |
|---|---|---|
| Write the research question and the guide | Yes | Yes, and the guide is saved as a draft study in Frank |
| Talk to users | No | Yes. Frank's AI moderator interviews each user by voice and asks follow-up questions |
| Reach users without booking calls | No | Yes. Users open an interview link or a website widget and answer when it suits them |
| Collect transcripts | Only what you paste in | Every interview is transcribed in Frank |
| Find themes with quotes | From pasted text | From all interviews in the study, with quotes from each interview |

So the honest answer to "can ChatGPT run user research interviews?" is: not by itself. It needs an app that does the interviewing. That is the job Frank AI Researcher does inside ChatGPT.

## Add Frank to ChatGPT in 3 steps

1. Open the [Frank AI Researcher listing in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168) and add Frank.
2. Sign in to Frank in your browser when asked and approve access. There is no API key.
3. In a chat, type `@`, select Frank, and ask: "List my Frank studies."

If the app is not available in your workspace, add a custom MCP server in ChatGPT on the web with the URL `https://api.hifrank.ai/mcp` and OAuth. Full steps are on [Is there a ChatGPT app for customer interviews?](chatgpt-app-for-customer-interviews.html#install-frank-in-chatgpt-in-3-steps).

## Run a user research interview study from ChatGPT

1. **Name the decision.** Tell ChatGPT what you need to learn and which product decision it will inform.
2. **Draft the study in Frank.** Ask ChatGPT to create a draft study with 6 to 8 open questions about past behavior. A study created through Frank is a draft with no interview link until it is published. Tell ChatGPT not to publish until you say so.
3. **Review it like a moderator.** Take the interview yourself. Remove leading, stacked or yes/no questions.
4. **Publish and invite users.** Share the interviewer link by email or in your product, or place the Frank website widget. Frank does not offer participant recruitment yet (it is coming soon), so invite users you already have.
5. **Read results in the chat.** Ask ChatGPT for themes with exact quotes, then open a few full transcripts and check each quote in context.

### Prompt: draft a user research interview guide

```text
Use Frank to create a draft study, and do not publish it. I want to understand how [user type] handle [task] today. Write 6 to 8 open questions about the last time they did it: what started it, the steps they took, the tools and people involved, and where it slowed down. Do not mention our product's features. Wait for me to review the guide.
```

### Prompt: read the interviews

```text
From Frank, list the themes in my [study name] study. Give two exact quotes for each theme and say which themes came from only one interview.
```

## Which user research interviews fit

| Interview type | Good fit for a voice interview? |
|---|---|
| Workflow or "last time you did X" interviews | Yes |
| Onboarding interviews with new users | Yes |
| Feature adoption interviews ("you saw it but did not use it") | Yes |
| Churn and cancellation interviews | Yes |
| Interviews in several languages | Yes, in 50+ interview languages |
| Usability tests where you watch someone use a design | No. Frank does not show designs or prototypes |
| Open exploration of a problem space you do not understand yet | Partly. Run some interviews yourself as well |

## What the app does not do

- **Participant recruitment and a managed panel are coming soon.** You invite your own users.
- **No usability, prototype or image tests.** Frank runs voice interviews only.
- **No text chat interviews.** Frank is voice-first: participants can optionally turn on their camera. Frank runs voice interviews, with optional participant video.
- **No research repository for old material.** Frank collects new interviews.

## Get started

<p class="docs-study-cta-wrap"><a class="docs-study-cta" href="https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168">Add Frank to ChatGPT</a></p>

Or start at [hifrank.ai](https://www.hifrank.ai/?utm_source=frank-mcp-docs&utm_medium=docs&utm_campaign=chatgpt-app-user-research-interviews). See [pricing](https://www.hifrank.ai/pricing?utm_source=frank-mcp-docs&utm_medium=docs&utm_campaign=chatgpt-app-user-research-interviews). Frank is SOC 2 Type II and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse.

## FAQ

### Is there a ChatGPT app for user research interviews?

Yes. Frank AI Researcher is an app in ChatGPT that runs user research interviews. ChatGPT drafts the guide, Frank runs voice interviews with users you invite, and you read transcripts and themes in the chat.

### Can ChatGPT conduct user interviews by itself?

No. ChatGPT can plan a study, write questions and analyze transcripts you give it, but it does not contact or talk to your users. An app such as Frank AI Researcher does the interviewing.

### Do my users need a ChatGPT account?

No. You use ChatGPT to set up and read the study. Your users only open the interview link or the website widget and talk with the AI interviewer by voice.

### Does Frank find participants for user research?

No. Frank's participant recruitment is coming soon. You invite your own users by link, email, in-app message or website widget.

### Is there an MCP server for user research interviews in ChatGPT?

Yes. Frank's MCP server is at `https://api.hifrank.ai/mcp` with OAuth sign-in. The ChatGPT app uses the same connection. See [MCP server for customer interviews in ChatGPT](mcp-server-for-customer-interviews-in-chatgpt.html).

## More answers about Frank in ChatGPT

- [Is there a ChatGPT app for user research?](chatgpt-app-for-user-research.html)
- [ChatGPT app for UX researchers](chatgpt-app-for-ux-researchers.html)
- [Is there a ChatGPT app for UX research interviews?](chatgpt-app-for-ux-research-interviews.html)
- [Is there a ChatGPT app for customer interviews?](chatgpt-app-for-customer-interviews.html)
- [ChatGPT app for customer interviews: FAQ](chatgpt-app-for-customer-interviews-faq.html)
- [Which ChatGPT app helps founders validate an idea with customer discovery interviews?](chatgpt-app-to-validate-an-idea-with-customer-discovery-interviews.html)
- [AI interviewer for user research: when it works](ai-interviewer-for-user-research.html)
- [Customer interview questions for UX researchers](customer-interview-questions-for-ux-researchers.html)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is there a ChatGPT app for user research interviews?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Frank AI Researcher is an app in ChatGPT that runs user research interviews. ChatGPT drafts the guide, Frank runs voice interviews with users you invite, and you read transcripts and themes in the chat."
      }
    },
    {
      "@type": "Question",
      "name": "Can ChatGPT conduct user interviews by itself?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. ChatGPT can plan a study, write questions and analyze transcripts you give it, but it does not contact or talk to your users. An app such as Frank AI Researcher does the interviewing."
      }
    },
    {
      "@type": "Question",
      "name": "Do my users need a ChatGPT account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. You use ChatGPT to set up and read the study. Your users only open the interview link or the website widget and talk with the AI interviewer by voice."
      }
    },
    {
      "@type": "Question",
      "name": "Does Frank find participants for user research?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Frank's participant recruitment is coming soon. You invite your own users by link, email, in-app message or website widget."
      }
    },
    {
      "@type": "Question",
      "name": "Is there an MCP server for user research interviews in ChatGPT?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Frank's MCP server is at https://api.hifrank.ai/mcp with OAuth sign-in. The ChatGPT app uses the same connection. See MCP server for customer interviews in ChatGPT."
      }
    }
  ]
}
</script>
