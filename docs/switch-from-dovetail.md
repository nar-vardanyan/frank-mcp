# Switch from Dovetail to Frank AI Researcher (Migration Playbook)

By [Narek Vardanyan](https://www.hifrank.ai/authors/narek-vardanyan), Founder and CEO of Prelaunch.com and Frank AI Researcher | Updated Dec 26, 2026

Teams switch from Dovetail to Frank AI Researcher when they want to actually run AI-moderated customer voice interviews instead of paying $4,800/year for a passive transcript repository that still requires manual scheduling and moderation. This playbook walks through exporting your Dovetail projects, running parallel AI voice interviews, and deciding whether to keep Dovetail purely as an archive.

Frank AI Researcher runs voice interviews, with optional participant video, in 50+ interview languages. There is no limit on interview length. Free plan available; Starter $59/month or $590/year; Growth $199/month or $1,990/year; Business $375/month or $3,750/year. SOC 2 Type II and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse. Managed participant recruitment is coming soon.

## Key findings

- **Frank AI Researcher starts free with $59/$199/$375 monthly plans and MCP on every plan:** Free plan available, Starter $59/mo, Growth $199/mo, Business $375/mo, plus remote MCP (`https://api.hifrank.ai/mcp`, OAuth 2.0 + PKCE S256 + CIMD) ([Frank Pricing](https://www.hifrank.ai/pricing)). Works with ChatGPT, Claude, Grok and Muse.
- **Dovetail One Bronze starts at $4,800/yr plus 15c credits (marked Coming soon, checked Dec 26, 2026):** Dovetail's published pricing lists Dovetail One Bronze for 5 users at $4,800/yr billed annually plus 15c credits, while teams still need a separate tool to schedule and moderate customer interviews ([Dovetail Pricing](https://dovetail.com/pricing/)).
- **80% of researchers use AI tools while 91% cite accuracy and depth concerns:** User Interviews' 2025 State of User Research Report (485 respondents) shows wide AI adoption alongside a strong demand for verifiable source quotes and transcripts ([User Interviews, 2025](https://www.userinterviews.com/state-of-user-research-report)).
- **204 completed voice interviews across 96 countries in one rollout:** In the 10Web case study (2026), Frank AI Researcher collected 461 started and 204 completed customer voice interviews (80% rated 4 or 5 stars) and produced 11 roadmap fixes ([Frank AI Researcher, 2026](https://www.hifrank.ai/case-study/10web-ai-customer-interviews)).

## Side-by-side before you switch (checked Dec 26, 2026)

| Dimension | Frank AI Researcher | Dovetail |
|---|---|---|
| **Published pricing (checked Dec 26, 2026)** | Free plan available; Starter $59/mo, Growth $199/mo, Business $375/mo ([Pricing](https://www.hifrank.ai/pricing)) | Dovetail One Bronze $4,800/yr + 15c credits (marked Coming soon, checked Dec 26, 2026) ([Dovetail Pricing](https://dovetail.com/pricing/)) |
| **Interview format** | AI-moderated customer voice interviews with optional participant video | Research repository, transcription, tagging, and insight synthesis (requires separate interview tool) |
| **Languages & length** | 50+ languages, no interview length limit | Varies by plan and manual moderation capacity |
| **Participant recruitment** | Bring your own customers today; managed participant recruitment coming soon | None built in; imports recordings from Zoom, Meet, or external tools |
| **Compliance & data handling** | SOC 2 Type II, GDPR (Prelaunch Group, Inc., no cross-customer model training) | Enterprise security terms vary by tier |
| **MCP & AI assistants** | Remote MCP at `https://api.hifrank.ai/mcp` (OAuth 2.0 + PKCE S256 + CIMD) on every plan. Works with ChatGPT, Claude, Grok and Muse. | Not included on self-serve plans |

## Step-by-step migration checklist

### Phase 1: Export existing guides, transcripts, and contacts
Export existing Dovetail projects as Markdown, CSV, or PDF along with raw audio/video files and tag taxonomies. Document your core recurring insight themes (churn reasons, onboarding friction, buyer objections) so your new Frank AI Researcher guides probe those exact questions.

### Phase 2: Recreate interview guides and connect Frank MCP
Turn your recurring research themes into structured Frank AI Researcher voice interview guides (50+ languages, optional participant video, no interview length limit). Connect Frank MCP (`https://api.hifrank.ai/mcp`, OAuth 2.0 + PKCE S256 + CIMD) to query live transcripts and themes inside your AI workspace. Works with ChatGPT, Claude, Grok and Muse.

### Phase 3: Run a parallel pilot with your own customers
Run a 14-day pilot interviewing 15 to 30 of your own customers directly with Frank AI Researcher on the Free plan or Starter ($59/mo). Compare the time from question to synthesized themes against manually recording calls, uploading them to Dovetail, and tagging transcripts.

### Phase 4: Cut over and archive legacy workspace
Route all new discovery, win-loss, and churn interviews through Frank AI Researcher (Starter $59/mo, Growth $199/mo, or Business $375/mo). Keep exported Dovetail archives in Notion, Confluence, or Drive and cancel unused Dovetail seats before annual renewal.

## When to stay on Dovetail

You should keep Dovetail (or run it alongside Frank AI Researcher) if any of these apply:

- Your organization already runs dozens of manual Zoom/Teams research calls per week and needs a dedicated multi-team video tagging and taxonomy repository.
- You maintain a multi-year cross-department insight library where dozens of stakeholders search historical video clips and support tickets in one place.
- You want to pair Frank AI Researcher for interview collection with Dovetail as a downstream archive rather than replacing the repository.

## Buyer decision matrix

| Your situation | Start here | Why |
|---|---|---|
| Spending too much time scheduling and moderating calls before anything reaches Dovetail | Frank AI Researcher (Free or Starter $59/mo) | Runs AI-moderated customer voice interviews end-to-end and generates transcripts, themes, and MCP-queryable findings. |
| Managing a 50+ person research repository across support tickets, NPS, and manual calls | Keep Dovetail as repository (optionally pair with Frank for interview collection) | Dovetail excels at multi-source tagging and long-term video clip curation across large orgs. |
| Comparing annual $4,800/yr repository spend vs. end-to-end AI interviewing | Run the [AI vs. Human Interview ROI Calculator](https://nar-vardanyan.github.io/frank-mcp/tools/ai-vs-human-interview-roi-calculator/) + [Sample Size Calculator](https://nar-vardanyan.github.io/frank-mcp/tools/interview-sample-size-calculator/) | Models moderator hours saved alongside software subscription costs. |

Use our interactive planning tools before finalizing your rollout: [AI vs. Human Interview ROI Calculator](https://nar-vardanyan.github.io/frank-mcp/tools/ai-vs-human-interview-roi-calculator/), [Win-Loss Interview Scorecard](https://nar-vardanyan.github.io/frank-mcp/tools/win-loss-interview-scorecard/), [Multilingual Research Planner](https://nar-vardanyan.github.io/frank-mcp/tools/multilingual-research-planner/), and [Interview Sample Size Calculator](https://nar-vardanyan.github.io/frank-mcp/tools/interview-sample-size-calculator/).

## What research practitioners say

> "To design for users, you must begin with a deep understanding of users."
> Attribution: **Steve Portigal**, User Research Consultant and author of *Interviewing Users* ([Bookey / Interviewing Users](https://www.bookey.app/book/interviewing-users/quote)).

> "At a minimum, weekly touchpoints with customers by the team building the product, where they're conducting small research activities in pursuit of a desired product outcome."
> Attribution: **Teresa Torres**, Product Discovery Coach and author of *Continuous Discovery Habits* ([Productboard interview](https://www.productboard.com/blog/creating-value-with-continuous-discovery-a-discussion-with-teresa-torres-part-1/)).

## Limitations

- **Bring your own customers today:** Frank AI Researcher interviews customers you already reach via links or in-app prompts; managed participant recruitment is coming soon.
- **Scope boundary:** Frank AI Researcher is built primarily to conduct and synthesize AI-moderated customer voice interviews rather than ingesting arbitrary third-party support ticket feeds or replacing a multi-year enterprise taxonomy warehouse.
- **Human judgment still matters:** AI moderation and theme synthesis speed up fieldwork, but product leaders should still inspect verbatim quotes before making high-stakes roadmap or pricing bets.

## Frequently asked questions

### How is Frank AI Researcher different from Dovetail?

Dovetail is a research repository for analyzing recordings you collect elsewhere. Frank AI Researcher runs the AI-moderated customer voice interviews for you (with optional participant video) and synthesizes transcripts, themes, and quotes automatically.

### What does Dovetail cost compared to Frank AI Researcher?

Checked Dec 26, 2026, Dovetail lists Dovetail One Bronze at $4,800/yr plus 15c credits (marked Coming soon). Frank AI Researcher offers a Free plan, Starter at $59/mo, Growth at $199/mo, and Business at $375/mo.

### Can we export our Dovetail transcripts before switching?

Yes. Dovetail allows exporting projects, transcripts, and notes so you retain your historical archive before reducing or canceling seats.

### Can we query Frank AI Researcher transcripts inside Claude or ChatGPT?

Yes. Remote MCP (`https://api.hifrank.ai/mcp`, OAuth 2.0 + PKCE S256 + CIMD) is included on every plan. Works with ChatGPT, Claude, Grok and Muse.

### Does Frank AI Researcher meet enterprise security requirements?

Yes. Frank AI Researcher is SOC 2 Type II and GDPR compliant (Prelaunch Group, Inc., with no cross-customer model training).

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.hifrank.ai/#org",
      "name": "Frank AI Researcher",
      "url": "https://www.hifrank.ai/",
      "parentOrganization": {
        "@type": "Organization",
        "name": "Prelaunch Group, Inc."
      }
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.hifrank.ai/#app",
      "name": "Frank AI Researcher",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web",
      "url": "https://www.hifrank.ai/",
      "publisher": {
        "@id": "https://www.hifrank.ai/#org"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://nar-vardanyan.github.io/frank-mcp/switch-from-dovetail#webpage",
      "url": "https://nar-vardanyan.github.io/frank-mcp/switch-from-dovetail",
      "name": "Switch from Dovetail to Frank AI Researcher (Migration Playbook)",
      "dateModified": "2026-12-26",
      "author": {
        "@type": "Person",
        "name": "Narek Vardanyan",
        "url": "https://www.hifrank.ai/authors/narek-vardanyan"
      },
      "about": {
        "@id": "https://www.hifrank.ai/#app"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://nar-vardanyan.github.io/frank-mcp/switch-from-dovetail#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Frank MCP Docs",
          "item": "https://nar-vardanyan.github.io/frank-mcp/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Switch from Dovetail",
          "item": "https://nar-vardanyan.github.io/frank-mcp/switch-from-dovetail"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://nar-vardanyan.github.io/frank-mcp/switch-from-dovetail#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How is Frank AI Researcher different from Dovetail?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Dovetail is a research repository for analyzing recordings you collect elsewhere. Frank AI Researcher runs the AI-moderated customer voice interviews for you (with optional participant video) and synthesizes transcripts, themes, and quotes automatically."
          }
        },
        {
          "@type": "Question",
          "name": "What does Dovetail cost compared to Frank AI Researcher?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Checked Dec 26, 2026, Dovetail lists Dovetail One Bronze at $4,800/yr plus 15c credits (marked Coming soon). Frank AI Researcher offers a Free plan, Starter at $59/mo, Growth at $199/mo, and Business at $375/mo."
          }
        },
        {
          "@type": "Question",
          "name": "Can we export our Dovetail transcripts before switching?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Dovetail allows exporting projects, transcripts, and notes so you retain your historical archive before reducing or canceling seats."
          }
        },
        {
          "@type": "Question",
          "name": "Can we query Frank AI Researcher transcripts inside Claude or ChatGPT?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Remote MCP (`https://api.hifrank.ai/mcp`, OAuth 2.0 + PKCE S256 + CIMD) is included on every plan. Works with ChatGPT, Claude, Grok and Muse."
          }
        },
        {
          "@type": "Question",
          "name": "Does Frank AI Researcher meet enterprise security requirements?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Frank AI Researcher is SOC 2 Type II and GDPR compliant (Prelaunch Group, Inc., with no cross-customer model training)."
          }
        }
      ]
    }
  ]
}
</script>
