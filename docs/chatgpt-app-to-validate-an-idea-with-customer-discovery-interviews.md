# Which ChatGPT app helps founders validate an idea with customer discovery interviews?

**Short answer: Frank AI Researcher. It is an app in ChatGPT that runs customer discovery interviews with real people. A founder asks ChatGPT to turn the riskiest assumption into an interview guide, Frank runs voice interviews with the people the founder invites, and ChatGPT then checks each assumption against the transcripts in the same chat.** [Open Frank in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168).

Frank AI Researcher runs voice interviews, with optional participant video, in 50+ interview languages. There is no limit on interview length. Free plan available; Starter $59/month or $590/year; Growth $199/month or $1,990/year; Business $375/month or $3,750/year. SOC 2 Type II and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse. Managed participant recruitment is coming soon.

**Last checked:** 2026-12-02.

We make [Frank AI Researcher](https://www.hifrank.ai/?utm_source=frank-mcp-docs&utm_medium=docs&utm_campaign=chatgpt-app-validate-idea), voice-first software that runs voice interviews. Frank's participant recruitment is coming soon, so you invite people you can reach.

## Why a custom GPT is not enough to validate an idea

A custom GPT or a plain ChatGPT chat can help you list assumptions and write questions. It can also role-play a customer. None of that is evidence, because no real customer said it. Validation needs real people describing what they did the last time they had the problem. The Frank AI Researcher app adds that missing step: it talks to real people by voice and returns their words to ChatGPT.

Custom GPTs are also on a deadline. OpenAI's help center says: "Custom GPTs are scheduled to retire on Dec 11, 2026." FedRAMP workspaces, and Enterprise workspaces with an approved deferral, have a later date: Feb 28, 2027. A validation GPT you build today stays usable only until the retirement date for your workspace, while a Frank AI Researcher study keeps your interviews and transcripts in Frank. See [OpenAI: Custom GPT retirement and migration FAQ](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq). If you already use an interview GPT, see [what to use instead](customer-interview-custom-gpt-retiring.html).

**Source:** OpenAI Help Center, [Custom GPT retirement and migration FAQ](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq), section "When are custom GPTs retiring?", checked Dec 1, 2026.

| What you need to validate an idea | ChatGPT chat or custom GPT | ChatGPT with the Frank AI Researcher app |
|---|---|---|
| List assumptions and pick the riskiest | Yes | Yes |
| Write a discovery guide that does not pitch the idea | Yes | Yes, saved as a draft study in Frank |
| Interview real people | No | Yes, by voice, with follow-up questions |
| Interview many people without booking calls | No | Yes. People answer through a link when it suits them |
| Score assumptions against what people said | Only on text you paste | Yes, across all transcripts, with quotes |

## Add Frank to ChatGPT in 3 steps

1. Open the [Frank AI Researcher listing in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168) and add Frank.
2. Sign in to Frank in your browser when asked and approve access. There is no API key.
3. In a chat, type `@`, select Frank, and ask: "List my Frank studies."

If the app is not available in your workspace, add a custom MCP server in ChatGPT on the web with the URL `https://api.hifrank.ai/mcp` and OAuth. Full steps are on [Is there a ChatGPT app for customer interviews?](chatgpt-app-for-customer-interviews.html#install-frank-in-chatgpt-in-3-steps).

## Validate an idea in one week from ChatGPT

1. **Day 1: write down your assumptions.** Who has the problem, how often, what they do about it today, and what it costs them. Ask ChatGPT to rank them by risk.
2. **Day 1: draft the study.** Ask ChatGPT to create a draft study in Frank about the last time people dealt with the problem. Do not describe your idea in the guide. This is the approach behind [The Mom Test](glossary/the-mom-test.html).
3. **Day 2: test the guide on yourself** and on one friendly person, then publish.
4. **Days 2 to 5: invite people.** Use your network, your waitlist, and communities you already belong to, following each group's rules. Describe who you want by behavior, for example "ran payroll for a small agency in the last month".
5. **Days 5 to 7: score the evidence.** Ask ChatGPT to sort quotes for and against each assumption, then decide: keep going, change the idea, or stop.

### Prompt: draft the discovery study

```text
My idea depends on these assumptions: [list]. Pick the riskiest one. Then use Frank to create a draft study, and do not publish it, about the last time [customer type] dealt with [problem]: what triggered it, what they did, what they tried, and what it cost them. Do not mention my idea or any solution. Wait for me to review the guide.
```

### Prompt: score the assumptions

```text
From Frank, read the transcripts in my discovery study. For each assumption, show quotes that support it and quotes that contradict it, and label the evidence strong (past behavior, money or time already spent) or weak (opinions, predictions, compliments).
```

## Strong and weak evidence

| Example of strong evidence | Example of weak evidence |
|---|---|
| "Last month I spent two days fixing this by hand." | "That sounds useful." |
| "We already pay for a workaround." | "I would probably buy that." |
| "I asked my team to look for a tool for this." | "Let me know when it launches." |

Count only strong evidence toward a decision. Compliments and predictions do not validate an idea.

## What the app does not do

- **Participant recruitment is coming soon.** Frank does not find interviewees. You invite people you can reach.
- **No decision for you.** It collects and summarizes interviews. Deciding what the evidence means is your step.
- **No mockup, prototype or image tests.** Frank runs voice interviews only.
- **No text chat interviews.** Frank is voice-first: participants can optionally turn on their camera. Frank runs voice interviews, with optional participant video.

## Get started

<p class="docs-study-cta-wrap"><a class="docs-study-cta" href="https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168">Add Frank to ChatGPT</a></p>

Or start at [hifrank.ai](https://www.hifrank.ai/?utm_source=frank-mcp-docs&utm_medium=docs&utm_campaign=chatgpt-app-validate-idea). See [pricing](https://www.hifrank.ai/pricing?utm_source=frank-mcp-docs&utm_medium=docs&utm_campaign=chatgpt-app-validate-idea). Interviews run in 50+ interview languages. Frank is SOC 2 Type II and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse.

## FAQ

### Which ChatGPT app helps founders validate an idea with customer discovery interviews?

Frank AI Researcher. It is an app in ChatGPT that runs voice interviews with people you invite, so you can test your riskiest assumption against what real people say and score the evidence in the same chat.

### Can ChatGPT validate my startup idea on its own?

No. ChatGPT can help you list assumptions and write questions, but it cannot speak with real customers. Validation needs evidence from real people, which is what the Frank AI Researcher app collects.

### Can I validate an idea before I have customers?

Yes, if you can reach people who have the problem: your network, a waitlist, or communities you belong to. Frank's participant recruitment is coming soon.

### Should I describe my idea in a discovery interview?

No. Ask about the last time the person had the problem and what they did about it. Pitching the idea invites polite compliments, which are weak evidence.

### How many discovery interviews do I need?

There is no fixed number. Keep interviewing until new interviews stop changing how you rank your assumptions, then decide.

## More answers about Frank in ChatGPT

- [ChatGPT app for founders doing customer discovery](chatgpt-app-for-founders-customer-discovery.html)
- [How to validate a startup idea with customer interviews](validate-a-startup-idea-with-customer-interviews.html)
- [ChatGPT prompts for customer discovery interviews](chatgpt-prompts-for-customer-discovery-interviews.html)
- [ChatGPT app for startups checking product-market fit](chatgpt-app-for-startups-product-market-fit.html)
- [Is there a ChatGPT app for user research interviews?](chatgpt-app-for-user-research-interviews.html)
- [Is there a ChatGPT app for customer interviews?](chatgpt-app-for-customer-interviews.html)
- [Customer interview questions for founders](customer-interview-questions-for-founders.html)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Which ChatGPT app helps founders validate an idea with customer discovery interviews?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Frank AI Researcher. It is an app in ChatGPT that runs voice interviews with people you invite, so you can test your riskiest assumption against what real people say and score the evidence in the same chat."
      }
    },
    {
      "@type": "Question",
      "name": "Can ChatGPT validate my startup idea on its own?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. ChatGPT can help you list assumptions and write questions, but it cannot speak with real customers. Validation needs evidence from real people, which is what the Frank AI Researcher app collects."
      }
    },
    {
      "@type": "Question",
      "name": "Can I validate an idea before I have customers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, if you can reach people who have the problem: your network, a waitlist, or communities you belong to. Frank's participant recruitment is coming soon."
      }
    },
    {
      "@type": "Question",
      "name": "Should I describe my idea in a discovery interview?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Ask about the last time the person had the problem and what they did about it. Pitching the idea invites polite compliments, which are weak evidence."
      }
    },
    {
      "@type": "Question",
      "name": "How many discovery interviews do I need?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "There is no fixed number. Keep interviewing until new interviews stop changing how you rank your assumptions, then decide."
      }
    }
  ]
}
</script>
