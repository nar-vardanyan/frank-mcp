# 5 One-Prompt First-Study Starters for Frank AI Researcher

**Short answer.** Copy one of the five prompts below into your assistant after you connect Frank AI Researcher at `https://api.hifrank.ai/mcp`. The assistant checks the connection, creates a draft voice interview study, and shows you the study plan and questions. It publishes the study only after you explicitly confirm, then gives you the shareable interviewer link.

Frank AI Researcher runs voice interviews, with optional participant video, in 50+ interview languages. There is no limit on interview length. Free plan available; Starter $59/month or $590/year; Growth $199/month or $1,990/year; Business $375/month or $3,750/year. SOC 2 Type II and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse. Managed participant recruitment is coming soon.

*Tool names below were checked against the live Frank MCP server card on December 26, 2026.*

We make [Frank, the AI researcher by Prelaunch](https://www.hifrank.ai/). Frank AI Researcher runs voice interviews, with optional participant video, with your own customers. Works with ChatGPT, Claude, Grok and Muse.

## Connect, then run a starter in 3 steps

1. **Add the server URL.** In ChatGPT, Claude, Claude Code, Grok or Muse, add `https://api.hifrank.ai/mcp` as a remote MCP server. New to this? Follow [Connect Your First MCP Server](connect-your-first-mcp-server.html).
2. **Sign in and approve.** Sign in to Frank in your browser and approve access. Frank uses OAuth 2.0 Authorization Code with PKCE (`S256`), and the client identifies itself with a Client ID Metadata Document (CIMD). Free plan available.
3. **Paste one starter.** Replace the `[BRACKETED PLACEHOLDERS]`, paste the prompt, review the draft, and say "publish" only when the study plan and questions look right.

**Safety note.** Every starter runs `ping` first, creates a **draft** study with `create_research` and `botTypes: ["audio"]`, and shows you the exact study plan and questions for review with `get_research`. A draft has no interviewer link. The assistant calls `publish_research` **only after you explicitly confirm**. Frank does not recruit participants for you: after publishing, you share the interviewer link with customers or participants you can already reach.

Tool sequence in every starter: `ping` -> `create_research` -> `get_research` (show the draft and wait for your "publish") -> `publish_research` -> shareable interviewer link. If you ask for changes before publishing, the assistant uses `edit_research`.

## 1. Churn Exit Interview

**Who it's for:** For founders, product managers and customer success teams who saw recent cancellations and want the real trigger event, not the reason picked in the cancel form.

**Copy-paste prompt:**

```text
Using the Frank AI Researcher MCP server (https://api.hifrank.ai/mcp), set up a voice interview study with customers who cancelled [PRODUCT] in the last [TIME WINDOW, for example 30 days].

1. Call ping to confirm the Frank connection.
2. Call create_research to create a DRAFT study with:
   - name: "[PRODUCT] churn exit interviews"
   - description: "Voice interviews with customers who recently cancelled [PRODUCT], to find the trigger event behind the cancellation."
   - goals: ["Find the trigger event that led to the cancellation","Learn what the customer uses instead now"]
   - researchType: "retention_growth"
   - botTypes: ["audio"]
   - topics: one section, "The decision to cancel", with these questions in this order:
     1. Walk me through the day you decided to cancel. What happened in the days before that?
     2. Tell me about the moment you first thought about leaving. What was going on then?
     3. Tell me about the last time you tried to get the job done that you had signed up for. What got in the way?
     4. Tell me about what you started using instead after you left. How did you choose it?
     5. Tell me about the last conversation you had with anyone on your team about cancelling. What did you say?
3. Call get_research and show me the study plan and the exact interview questions. If I ask for changes, apply them with edit_research and show me the draft again.
4. Stop and wait. Do not call publish_research until I explicitly say "publish".
5. Only after I say "publish", call publish_research with the draft researchId and language "[LANGUAGE, for example en]", then give me the shareable interviewer link so I can send it to people I can already reach.

If Frank is not connected, tell me how to add https://api.hifrank.ai/mcp and sign in.
```

**Expected output:**

- A draft summary: the study name, goals and the 5 interview questions, shown for your review. Nothing is live yet.
- Once you confirm with "publish": a shareable voice interview link to send to people you can already reach.
- After interviews come in, paste this follow-up: "Call list_interviews for this study, then call get_interview for each completed interview. Group the trigger events by theme, quote the exact words customers used for the moment they decided, and list what they switched to."

## 2. Pricing and Packaging Test

**Who it's for:** For founders and pricing owners who are changing plans or prices and want evidence from past budget decisions, alternatives evaluated and friction in how customers are charged.

**Copy-paste prompt:**

```text
Using the Frank AI Researcher MCP server (https://api.hifrank.ai/mcp), set up a voice interview study with customers or prospects who recently made a buying or budget decision about [PRODUCT OR CATEGORY].

1. Call ping to confirm the Frank connection.
2. Call create_research to create a DRAFT study with:
   - name: "[PRODUCT] pricing and packaging interviews"
   - description: "Voice interviews about past budget decisions, alternatives evaluated and friction in how customers are charged for [PRODUCT OR CATEGORY]."
   - goals: ["Learn how customers decided a past purchase was worth the cost","Learn which alternatives they compared and how charging caused friction"]
   - researchType: "discovery"
   - botTypes: ["audio"]
   - topics: one section, "Past budget decisions", with these questions in this order:
     1. Tell me about the last time you paid for something like this. How did you decide it was worth the cost?
     2. Walk me through the most recent time you compared options before choosing a plan. What did you look at?
     3. Tell me about the last budget decision you made for this kind of purchase. Who else was involved?
     4. Describe the last time the way you were charged caused you to change how you used it. What happened?
     5. Tell me about the last time you changed plans or stopped paying for something like this. What led up to it?
3. Call get_research and show me the study plan and the exact interview questions. If I ask for changes, apply them with edit_research and show me the draft again.
4. Stop and wait. Do not call publish_research until I explicitly say "publish".
5. Only after I say "publish", call publish_research with the draft researchId and language "[LANGUAGE, for example en]", then give me the shareable interviewer link so I can send it to people I can already reach.

If Frank is not connected, tell me how to add https://api.hifrank.ai/mcp and sign in.
```

**Expected output:**

- A draft summary: the study name, goals and the 5 interview questions, shown for your review. Nothing is live yet.
- Once you confirm with "publish": a shareable voice interview link to send to people you can already reach.
- After interviews come in, paste this follow-up: "Call list_interviews for this study, then call get_interview for each completed interview. List the past purchases customers described, what they compared, how they judged value, and where the way they were charged caused them to change behavior."

## 3. Onboarding Drop-Off Interview

**Who it's for:** For product and growth teams whose new signups stop during the first session and who want to hear where, and why, each person stalled.

**Copy-paste prompt:**

```text
Using the Frank AI Researcher MCP server (https://api.hifrank.ai/mcp), set up a voice interview study with people who signed up for [PRODUCT] in the last [TIME WINDOW] and did not finish [KEY FIRST STEP].

1. Call ping to confirm the Frank connection.
2. Call create_research to create a DRAFT study with:
   - name: "[PRODUCT] onboarding drop-off interviews"
   - description: "Voice interviews with new signups who stalled during their first session with [PRODUCT], to find the exact moment they stopped."
   - goals: ["Find the exact moment new signups stalled in their first session","Learn what they did next and whether they came back"]
   - researchType: "product_experience"
   - botTypes: ["audio"]
   - topics: one section, "The first session", with these questions in this order:
     1. Walk me through the first time you signed up. Where did you get stuck, if anywhere?
     2. Tell me about the moment during your first session when you stopped. What were you trying to do?
     3. Describe what you did right after you got stuck the first time.
     4. Tell me about what you expected to finish on your first day. What did you actually finish?
     5. Tell me about the last time you came back after that first session. What brought you back?
3. Call get_research and show me the study plan and the exact interview questions. If I ask for changes, apply them with edit_research and show me the draft again.
4. Stop and wait. Do not call publish_research until I explicitly say "publish".
5. Only after I say "publish", call publish_research with the draft researchId and language "[LANGUAGE, for example en]", then give me the shareable interviewer link so I can send it to people I can already reach.

If Frank is not connected, tell me how to add https://api.hifrank.ai/mcp and sign in.
```

**Expected output:**

- A draft summary: the study name, goals and the 5 interview questions, shown for your review. Nothing is live yet.
- Once you confirm with "publish": a shareable voice interview link to send to people you can already reach.
- After interviews come in, paste this follow-up: "Call list_interviews for this study, then call get_interview for each completed interview. Build a timeline of the first session for each participant, mark the moment they stopped, and group the reasons by theme with direct quotes."

## 4. Feature Validation Interview

**Who it's for:** For product managers and founders deciding whether to build [FEATURE OR CAPABILITY], who want to audit how people handle the job today and what they use as a workaround.

**Copy-paste prompt:**

```text
Using the Frank AI Researcher MCP server (https://api.hifrank.ai/mcp), set up a voice interview study with current or prospective users of [PRODUCT] who regularly deal with [JOB TO BE DONE].

1. Call ping to confirm the Frank connection.
2. Call create_research to create a DRAFT study with:
   - name: "[PRODUCT] validation interviews: [JOB TO BE DONE]"
   - description: "Voice interviews about how people recently handled [JOB TO BE DONE] and the workarounds they use today, before building [FEATURE OR CAPABILITY]."
   - goals: ["Learn how people recently handled the job and what they used","Learn which workarounds they rely on today"]
   - researchType: "discovery"
   - botTypes: ["audio"]
   - topics: one section, "How the job gets done today", with these questions in this order:
     1. Tell me about the last time you tried to get this job done. What did you use for it?
     2. Walk me through the most recent time this task took longer than you expected. What happened?
     3. Tell me about the workaround you used the last time this came up.
     4. Describe the last time you looked for a different way to handle this. What did you try?
     5. Tell me about who else was involved the last time you did this.
3. Call get_research and show me the study plan and the exact interview questions. If I ask for changes, apply them with edit_research and show me the draft again.
4. Stop and wait. Do not call publish_research until I explicitly say "publish".
5. Only after I say "publish", call publish_research with the draft researchId and language "[LANGUAGE, for example en]", then give me the shareable interviewer link so I can send it to people I can already reach.

If Frank is not connected, tell me how to add https://api.hifrank.ai/mcp and sign in.
```

**Expected output:**

- A draft summary: the study name, goals and the 5 interview questions, shown for your review. Nothing is live yet.
- Once you confirm with "publish": a shareable voice interview link to send to people you can already reach.
- After interviews come in, paste this follow-up: "Call list_interviews for this study, then call get_interview for each completed interview. Summarize how each participant handled the job, list the workarounds they use, and note where the current approach broke down, with direct quotes."

## 5. Win / Loss Interview

**Who it's for:** For founders, sales leaders and product marketers who want to reconstruct the buying timeline, shortlist and deciding moment behind recent closed-won or closed-lost deals.

**Copy-paste prompt:**

```text
Using the Frank AI Researcher MCP server (https://api.hifrank.ai/mcp), set up a voice interview study with buyers from deals that were closed-won or closed-lost in the last [TIME WINDOW].

1. Call ping to confirm the Frank connection.
2. Call create_research to create a DRAFT study with:
   - name: "[PRODUCT] win / loss interviews"
   - description: "Voice interviews with buyers from recent closed-won and closed-lost deals, to reconstruct the buying timeline, shortlist and deciding moment."
   - goals: ["Reconstruct the buying timeline and shortlist","Find the deciding moment and who made the final call"]
   - researchType: "discovery"
   - botTypes: ["audio"]
   - topics: one section, "The buying decision", with these questions in this order:
     1. Walk me through when you first realized you needed something like this. What was happening then?
     2. Tell me about the other options on your shortlist before the decision. How did each one get there?
     3. Describe the moment the decision was made. What happened that day?
     4. Tell me about the last conversation with your team before the decision. Who had the final say?
     5. Walk me through what you chose in the end. What made that the deciding factor?
3. Call get_research and show me the study plan and the exact interview questions. If I ask for changes, apply them with edit_research and show me the draft again.
4. Stop and wait. Do not call publish_research until I explicitly say "publish".
5. Only after I say "publish", call publish_research with the draft researchId and language "[LANGUAGE, for example en]", then give me the shareable interviewer link so I can send it to people I can already reach.

If Frank is not connected, tell me how to add https://api.hifrank.ai/mcp and sign in.
```

**Expected output:**

- A draft summary: the study name, goals and the 5 interview questions, shown for your review. Nothing is live yet.
- Once you confirm with "publish": a shareable voice interview link to send to people you can already reach.
- After interviews come in, paste this follow-up: "Call list_interviews for this study, then call get_interview for each completed interview. Separate closed-won from closed-lost interviews, reconstruct the timeline and shortlist for each, and list the deciding moments with direct quotes."

## Frank AI Researcher facts

| Item | Detail |
|---|---|
| Name | Frank, the AI researcher by Prelaunch (Frank AI Researcher) |
| MCP server | `https://api.hifrank.ai/mcp`, OAuth 2.0 with PKCE `S256` and CIMD |
| Plan | Free plan available |
| Paid plans, billed monthly | Starter $59/mo, Growth $199/mo, Business $375/mo. See [pricing](https://www.hifrank.ai/pricing). |
| Interviews | Voice interviews, with optional participant video |
| Languages | 50+ languages |
| Security | SOC 2 Type II |
| Participants | Managed participant recruitment coming soon (today you bring your own customers or participants) |
| Assistants | Works with ChatGPT, Claude, Grok and Muse. |

## FAQ

### What are the Frank first-study starters?

They are five copy-paste prompts, one each for churn exit, pricing and packaging, onboarding drop-off, feature validation, and win / loss interviews. Each prompt takes you from a connected Frank AI Researcher MCP server to a draft study, and then to a published study once you confirm.

### Will a starter publish my study without asking?

No. Each starter creates a draft study, shows you the study plan and questions, and tells the assistant to call publish_research only after you explicitly say publish.

### Which Frank tools do the starters use?

ping, create_research, get_research, edit_research when you ask for changes, and publish_research after you confirm. After interviews come in, list_interviews and get_interview help you review them.

### Which assistants work with Frank AI Researcher?

Works with ChatGPT, Claude, Grok and Muse. In each one, add https://api.hifrank.ai/mcp, sign in to Frank in the browser, and approve access.

### Does Frank recruit participants?

Managed participant recruitment is coming soon (today you bring your own customers or participants). After a study is published, you share the interviewer link with people you can reach.

## What to read next

- [Connect Your First MCP Server](connect-your-first-mcp-server.html)
- [First Study Quickstart](first-study-quickstart.html)
- [Add Frank AI Researcher to ChatGPT](add-frank-to-chatgpt.html)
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
      "name": "5 One-Prompt First-Study Starters for Frank AI Researcher",
      "item": "https://nar-vardanyan.github.io/frank-mcp/first-study-starters.html"
    }
  ]
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "Run a Frank first-study starter",
  "description": "Connect Frank AI Researcher at https://api.hifrank.ai/mcp, paste one starter prompt, review the draft study, and publish only after you confirm.",
  "step": [
    {
      "@type": "HowToStep",
      "position": 1,
      "name": "Add the server URL",
      "text": "In ChatGPT, Claude, Claude Code, Grok or Muse, add https://api.hifrank.ai/mcp as a remote MCP server."
    },
    {
      "@type": "HowToStep",
      "position": 2,
      "name": "Sign in and approve",
      "text": "Sign in to Frank in your browser and approve access. Frank uses OAuth 2.0 Authorization Code with PKCE (S256), and the client identifies itself with a Client ID Metadata Document (CIMD)."
    },
    {
      "@type": "HowToStep",
      "position": 3,
      "name": "Paste one starter",
      "text": "Replace the bracketed placeholders, paste the prompt, review the draft, and say publish only when the study plan and questions look right."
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
      "name": "What are the Frank first-study starters?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "They are five copy-paste prompts, one each for churn exit, pricing and packaging, onboarding drop-off, feature validation, and win / loss interviews. Each prompt takes you from a connected Frank AI Researcher MCP server to a draft study, and then to a published study once you confirm."
      }
    },
    {
      "@type": "Question",
      "name": "Will a starter publish my study without asking?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Each starter creates a draft study, shows you the study plan and questions, and tells the assistant to call publish_research only after you explicitly say publish."
      }
    },
    {
      "@type": "Question",
      "name": "Which Frank tools do the starters use?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ping, create_research, get_research, edit_research when you ask for changes, and publish_research after you confirm. After interviews come in, list_interviews and get_interview help you review them."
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
        "text": "Managed participant recruitment is coming soon (today you bring your own customers or participants). After a study is published, you share the interviewer link with people you can reach."
      }
    }
  ]
}
</script>
