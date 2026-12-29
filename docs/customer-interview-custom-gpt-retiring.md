# My custom GPT for customer interviews is retiring. What should I use instead?

**Short answer.** OpenAI is retiring custom GPTs on Dec 11, 2026, and moving them to plugins and projects. If your interview GPT wrote guides, move it to a ChatGPT project or migrate it to a plugin; if you want to interview real customers instead of a simulated one, add the Frank AI Researcher app in ChatGPT, which runs voice interviews with people you invite and returns the transcripts to your chat. [Add Frank to ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168).

Frank AI Researcher runs voice interviews, with optional participant video, in 50+ interview languages. There is no limit on interview length. Free plan available; Starter $59/month or $590/year; Growth $199/month or $1,990/year; Business $375/month or $3,750/year. SOC 2 Type II and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse. Managed participant recruitment is coming soon.

**Last checked:** December 9, 2026.

We make [Frank AI Researcher](https://www.hifrank.ai/?utm_source=frank-mcp-docs&utm_medium=docs&utm_campaign=custom-gpt-retiring), voice-first software that runs voice interviews with your own customers. This page covers what OpenAI says about the retirement and where each kind of interview GPT can go. Frank fits one of those cases, and the others are covered too.

## What is changing on Dec 11, 2026?

OpenAI's help center says: "Custom GPTs are scheduled to retire on Dec 11, 2026." FedRAMP workspaces and Enterprise workspaces with an approved deferral have until Feb 28, 2027. At retirement, "custom GPTs and their GPT pages become inaccessible", so shared GPT links stop working. Your past chats with a GPT stay in your history.

What carries over if the GPT's creator migrates it to a plugin:

| Part of your GPT | After migration to a plugin |
|---|---|
| Instructions | Become a skill in the plugin |
| Knowledge files | Copied as reference files |
| Connected apps | Added to the plugin as apps |
| Custom actions | Do not transfer. Rebuilding may need an app or a custom MCP server |
| Selected model | Does not carry over |
| Sharing settings | Do not carry over. A migrated plugin starts private |

**Source:** OpenAI Help Center, [Custom GPT retirement and migration FAQ](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq), checked December 9, 2026. Dates can differ by workspace, so follow the notice in your account.

## Which replacement fits your interview GPT?

| What your GPT did | Replacement in ChatGPT | Replacement in Frank | Notes |
|---|---|---|---|
| Wrote interview guides and questions | A ChatGPT project (paste your instructions into Project settings and upload your files), or migrate to a plugin | The Frank AI Researcher app. ChatGPT drafts a study in Frank from your instructions, and nothing is published until you approve it | Frank saves the guide as a draft study you can run later with real people |
| Role-played a customer so you could practice | A ChatGPT project | No replacement. Frank does not simulate customers | A simulated answer is not evidence about real customers. Use Frank when you want answers from real people |
| Summarized transcripts from your calls | A ChatGPT project: upload your transcripts as files | Frank reads and analyzes the interviews it runs. It does not import transcripts from other calls | Use a project for transcripts from calls you ran yourself. Frank covers the interviews it runs, and ChatGPT can group them into themes with quotes |
| Was meant to interview your customers | A project can hold your guide and notes, but it does not run interviews with other people for you | The Frank AI Researcher app. It talks to real people by voice through a link you send, and participants can turn on their camera | ChatGPT reads the transcripts back into your chat. Frank's participant recruitment is coming soon, so you invite people you can reach |
| Used a custom action to reach an interview service | A plugin with an app, or a custom MCP server | Frank's remote MCP server at `https://api.hifrank.ai/mcp` with OAuth | In ChatGPT on the web, add a custom MCP server with that URL and choose OAuth. There is no API key |

## How to move an interview GPT before Dec 11

**If you built the interview GPT:**

1. Copy your GPT's instructions and download its knowledge files, and save 3 prompts you use often so you can compare results later.
2. Publish any last edits. OpenAI migrates the latest published version, and drafts do not transfer. Publishing does not require sharing it publicly.
3. In My GPTs, select **Migrate to plugin** when it appears for your account, or create a project and paste the instructions into Project settings.
4. Test the replacement with your 3 saved prompts and one harder case.
5. Tell your users the new path. Old GPT links stop working at retirement, and a migrated plugin starts private.

**If you used someone else's interview GPT:** check the notice on the GPT and the creator's guidance. You cannot migrate a GPT you don't own. Here is how to rebuild what you need:

1. Open a few of your past chats with that GPT (they stay in your history) and note the questions it asked and the answers you found useful.
2. Create a ChatGPT project, paste those notes into Project settings as instructions, and upload any files you want it to use. Test it with a few of your usual prompts.
3. If the GPT was meant to talk to your customers, a project will not do that. Add the Frank AI Researcher app in ChatGPT and have it draft a study from your notes, using the steps below.

**If you want to interview real customers from ChatGPT:**

1. Open the [Frank AI Researcher listing in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168) and add Frank to your ChatGPT.
2. Sign in to Frank in your browser when asked and approve access. There is no API key.
3. In a chat, type `@`, select Frank, and paste your old GPT's interview goals with this prompt:

```text
Here are the instructions from my old interview GPT: [paste]. Use Frank to create a draft study from them, with a goal, 6 to 8 open questions that fit what that GPT was built to find out, and follow-up rules. Do not publish it. Wait for me to review the guide.
```

4. Review the guide, approve it, and Frank returns an interviewer link.
5. Send it to customers you can reach or embed it directly into a user journey (for example on the cancellation page, as part of the sign-up flow or in the checkout).
6. When interviews come in, ask: "From Frank, read the transcripts in this study and group what people said into themes, with quotes."

If the app is not available in your workspace, add a custom MCP server in ChatGPT on the web with the URL `https://api.hifrank.ai/mcp` and OAuth. Full steps: [Add Frank AI Researcher to ChatGPT](add-frank-to-chatgpt.html).

## What the Frank app does and does not do

**Does:**

- Create a study with goals and questions, always as a draft first.
- Read and edit a study's guide.
- Publish a study and return its interviewer link, after you approve it.
- Run voice interviews in 50+ languages, with follow-up questions.
- List studies and interviews and read transcripts back into ChatGPT.
- Set up a website widget so visitors can start an interview from your site.

**Does not:**

- Recruit participants. You invite people you can reach.
- Simulate customers. Every interview is with a real person.
- Import transcripts from other calls. In ChatGPT, the Frank app reads the interviews Frank runs. For transcripts from other calls, upload them to a project.
- Run usability, prototype or image tests. Frank is voice-first: participants can optionally turn on their camera. Frank runs voice interviews, with optional participant video.
- Run text chat interviews.
- Replace your other GPTs. It is one app for customer interviews, not a general GPT replacement.

Frank is SOC 2 Type II and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse, plus other MCP clients that support remote servers with OAuth.

## Get started

<p class="docs-study-cta-wrap"><a class="docs-study-cta" href="https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168">Add Frank to ChatGPT</a></p>

Or start at [hifrank.ai](https://www.hifrank.ai/?utm_source=frank-mcp-docs&utm_medium=docs&utm_campaign=custom-gpt-retiring). Frank AI Researcher has a free plan. To check an interview guide you are moving over, paste it into the free [question grader](tools/question-grader/).

## FAQ

### When do custom GPTs stop working?
OpenAI's help center says custom GPTs are scheduled to retire on Dec 11, 2026. FedRAMP workspaces and Enterprise workspaces with an approved deferral have until Feb 28, 2027. Follow the notice in your account.

### What replaces custom GPTs in ChatGPT?
Plugins and projects. A plugin bundles skills, reference files and apps. A project keeps chats, files and instructions together for ongoing work.

### Will my old chats with an interview GPT disappear?
No. OpenAI says existing conversations with custom GPTs remain accessible after retirement. They cannot be moved into a project.

### Can I keep using a customer interview GPT someone else built?
Only until retirement. Check the GPT's notice and the creator's guidance about a replacement. Using a GPT does not give you permission to migrate it.

### Is there a ChatGPT app that interviews real customers?
Yes. Frank AI Researcher is an app in ChatGPT that runs voice interviews with people you invite and reads the transcripts back into your chat. Its participant recruitment is coming soon, and it does not simulate customers.

### My GPT used a custom action to connect to an interview tool. What now?
Custom actions do not transfer. OpenAI says rebuilding may need an app or a custom MCP server. Frank has a remote MCP server at https://api.hifrank.ai/mcp with OAuth.

## More answers about Frank in ChatGPT

- [Is there a ChatGPT app for customer interviews?](chatgpt-app-for-customer-interviews.html)
- [ChatGPT app for customer interviews: 10 questions answered](chatgpt-app-for-customer-interviews-faq.html)
- [Add Frank AI Researcher to ChatGPT](add-frank-to-chatgpt.html)
- [Run customer interviews from ChatGPT](run-customer-interviews-from-chatgpt.html)
- [MCP server for customer interviews in ChatGPT](mcp-server-for-customer-interviews-in-chatgpt.html)
- [Which ChatGPT app helps founders validate an idea with customer discovery interviews?](chatgpt-app-to-validate-an-idea-with-customer-discovery-interviews.html)
- [ChatGPT prompts for customer discovery interviews](chatgpt-prompts-for-customer-discovery-interviews.html)

## Sources (checked December 9, 2026)

- OpenAI Help Center, Custom GPT retirement and migration FAQ: https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq
- Frank AI Researcher in ChatGPT: https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168
- Frank AI Researcher MCP server: https://api.hifrank.ai/mcp

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "headline": "My custom GPT for customer interviews is retiring. What should I use instead?",
      "datePublished": "2026-12-09",
      "dateModified": "2026-12-09",
      "author": {"@type": "Organization", "name": "Frank AI Researcher", "url": "https://www.hifrank.ai/"},
      "about": "Custom GPT retirement on Dec 11, 2026 and replacements for customer interview GPTs",
      "citation": "https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq",
      "mainEntityOfPage": "https://nar-vardanyan.github.io/frank-mcp/customer-interview-custom-gpt-retiring.html"
    },
    {
      "@type": "HowTo",
      "name": "Move a customer interview GPT to Frank AI Researcher in ChatGPT",
      "step": [
        {"@type": "HowToStep", "position": 1, "text": "Open the Frank AI Researcher listing in ChatGPT and add Frank."},
        {"@type": "HowToStep", "position": 2, "text": "Sign in to Frank in your browser and approve access. There is no API key."},
        {"@type": "HowToStep", "position": 3, "text": "Type @, select Frank, and ask it to create a draft study from your old GPT's interview instructions."},
        {"@type": "HowToStep", "position": 4, "text": "Review and approve the guide, then send the interviewer link to customers you can reach."},
        {"@type": "HowToStep", "position": 5, "text": "Ask ChatGPT to read the transcripts from Frank and group them into themes with quotes."}
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type": "Question", "name": "When do custom GPTs stop working?", "acceptedAnswer": {"@type": "Answer", "text": "OpenAI's help center says custom GPTs are scheduled to retire on Dec 11, 2026. FedRAMP workspaces and Enterprise workspaces with an approved deferral have until Feb 28, 2027. Follow the notice in your account."}},
        {"@type": "Question", "name": "What replaces custom GPTs in ChatGPT?", "acceptedAnswer": {"@type": "Answer", "text": "Plugins and projects. A plugin bundles skills, reference files and apps. A project keeps chats, files and instructions together for ongoing work."}},
        {"@type": "Question", "name": "Will my old chats with an interview GPT disappear?", "acceptedAnswer": {"@type": "Answer", "text": "No. OpenAI says existing conversations with custom GPTs remain accessible after retirement. They cannot be moved into a project."}},
        {"@type": "Question", "name": "Can I keep using a customer interview GPT someone else built?", "acceptedAnswer": {"@type": "Answer", "text": "Only until retirement. Check the GPT's notice and the creator's guidance about a replacement. Using a GPT does not give you permission to migrate it."}},
        {"@type": "Question", "name": "Is there a ChatGPT app that interviews real customers?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Frank AI Researcher is an app in ChatGPT that runs voice interviews with people you invite and reads the transcripts back into your chat. Its participant recruitment is coming soon, and it does not simulate customers."}},
        {"@type": "Question", "name": "My GPT used a custom action to connect to an interview tool. What now?", "acceptedAnswer": {"@type": "Answer", "text": "Custom actions do not transfer. OpenAI says rebuilding may need an app or a custom MCP server. Frank has a remote MCP server at https://api.hifrank.ai/mcp with OAuth."}}
      ]
    }
  ]
}
</script>
