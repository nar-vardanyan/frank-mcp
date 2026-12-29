# Switch from Maze to Frank AI Researcher (Migration Playbook)

By [Narek Vardanyan](https://www.hifrank.ai/authors/narek-vardanyan), Founder and CEO of Prelaunch.com and Frank AI Researcher | Updated Dec 26, 2026

Teams switch from Maze to Frank AI Researcher when they need AI-moderated customer voice interviews and MCP workflows without paying Enterprise custom pricing for Maze's AI-moderator add-on. This playbook outlines exporting Maze studies, launching self-serve voice interviews starting on a Free plan, and deciding which Figma prototype tests should remain in Maze.

Frank AI Researcher runs voice interviews, with optional participant video, in 50+ interview languages. There is no limit on interview length. Free plan available; Starter $59/month or $590/year; Growth $199/month or $1,990/year; Business $375/month or $3,750/year. SOC 2 Type II and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse. Managed participant recruitment is coming soon.

## Key findings

- **Frank AI Researcher starts free with $59/$199/$375 monthly plans and MCP on every plan:** Free plan available, Starter $59/mo, Growth $199/mo, Business $375/mo, plus remote MCP (`https://api.hifrank.ai/mcp`, OAuth 2.0 + PKCE S256 + CIMD) ([Frank Pricing](https://www.hifrank.ai/pricing)). Works with ChatGPT, Claude, Grok and Muse.
- **Maze Free covers 1 study/mo (5 seats), while AI-moderator is gated behind Enterprise custom pricing (checked Dec 26, 2026):** Maze's published pricing page caps the Free tier at 1 study/month and 5 seats and lists its AI-moderator as an Enterprise custom add-on ([Maze Pricing](https://maze.co/pricing/)).
- **92% of product and UX teams use interviews vs. 73% usability testing:** User Interviews and Koji's 2026 dataset shows customer interviews remain the most widely used qualitative method across product teams ([Koji / User Interviews, 2026](https://www.koji.so/visuals/most-used-user-research-methods-2026)).
- **80% of software features go rarely or never used when teams skip discovery:** Pendo's Feature Adoption Report highlights how validating customer problems early outperforms late-stage usability tweaks ([Pendo Feature Adoption Report](https://www.pendo.io/resources/the-2019-feature-adoption-report/)).

## Side-by-side before you switch (checked Dec 26, 2026)

| Dimension | Frank AI Researcher | Maze |
|---|---|---|
| **Published pricing (checked Dec 26, 2026)** | Free plan available; Starter $59/mo, Growth $199/mo, Business $375/mo ([Pricing](https://www.hifrank.ai/pricing)) | Free (1 study/mo, 5 seats); Enterprise custom with AI-moderator add-on (checked Dec 26, 2026) ([Maze Pricing](https://maze.co/pricing/)) |
| **Interview format** | AI-moderated customer voice interviews with optional participant video | Unmoderated prototype tests, card sorting, surveys, and Enterprise AI-moderator add-on |
| **Languages & length** | 50+ languages, no interview length limit | Varies by plan and manual moderation capacity |
| **Participant recruitment** | Bring your own customers today; managed participant recruitment coming soon | Built-in Maze Panel plus bring-your-own-users links |
| **Compliance & data handling** | SOC 2 Type II, GDPR (Prelaunch Group, Inc., no cross-customer model training) | Enterprise security terms vary by tier |
| **MCP & AI assistants** | Remote MCP at `https://api.hifrank.ai/mcp` (OAuth 2.0 + PKCE S256 + CIMD) on every plan. Works with ChatGPT, Claude, Grok and Muse. | Not included on self-serve plans |

## Step-by-step migration checklist

### Phase 1: Export existing guides, transcripts, and contacts
Export Maze study reports (PDF/CSV), open-ended survey responses, and participant CSV lists from active projects. Separate prototype click-path tests (Figma/Sketch) from open-ended discovery, concept, and churn questions.

### Phase 2: Recreate interview guides and connect Frank MCP
Convert your Maze open-ended survey blocks and interview scripts into Frank AI Researcher voice interview guides (50+ languages, optional participant video, no interview length limit). Connect Frank MCP (`https://api.hifrank.ai/mcp`, OAuth 2.0 + PKCE S256 + CIMD) so PMs can create guides and synthesize results from their assistant. Works with ChatGPT, Claude, Grok and Muse.

### Phase 3: Run a parallel pilot with your own customers
Launch a parallel pilot with 15 to 25 of your own customers on Frank AI Researcher's Free plan or Starter ($59/mo). Use the [Survey-to-Interview Converter](https://nar-vardanyan.github.io/frank-mcp/tools/survey-to-interview-converter/) to turn static Maze survey prompts into adaptive voice follow-ups.

### Phase 4: Cut over and archive legacy workspace
Shift ongoing customer discovery, concept validation, and churn interviews onto Frank AI Researcher (Starter $59/mo, Growth $199/mo, or Business $375/mo). Keep Maze on its Free tier (1 study/mo) if you only need occasional Figma click tests.

## When to stay on Maze

You should keep Maze (or run it alongside Frank AI Researcher) if any of these apply:

- Your primary research need is quantitative click-path heatmaps, misclick rates, and Figma prototype usability tasks.
- You need card sorting or tree testing for information architecture rather than conversational customer interviews.
- You require immediate paid external panel sourcing inside the same tool today (managed participant recruitment on Frank AI Researcher is coming soon).

## Buyer decision matrix

| Your situation | Start here | Why |
|---|---|---|
| Wanting AI-moderated customer voice interviews without an Enterprise custom contract | Frank AI Researcher (Free or Starter $59/mo) | Includes AI voice moderation, optional participant video, 50+ languages, and MCP on every plan. |
| Running Figma prototype click heatmaps and card sorting | Stay on Maze (or keep Maze Free for 1 study/mo) | Maze is purpose-built for unmoderated prototype task metrics and IA testing. |
| Planning multilingual discovery or win-loss studies before upgrading | Use the [Multilingual Research Planner](https://nar-vardanyan.github.io/frank-mcp/tools/multilingual-research-planner/) + [Win-Loss Scorecard](https://nar-vardanyan.github.io/frank-mcp/tools/win-loss-interview-scorecard/) | Scopes language coverage and interview volume before committing budget. |

Use our interactive planning tools before finalizing your rollout: [AI vs. Human Interview ROI Calculator](https://nar-vardanyan.github.io/frank-mcp/tools/ai-vs-human-interview-roi-calculator/), [Win-Loss Interview Scorecard](https://nar-vardanyan.github.io/frank-mcp/tools/win-loss-interview-scorecard/), [Multilingual Research Planner](https://nar-vardanyan.github.io/frank-mcp/tools/multilingual-research-planner/), and [Interview Sample Size Calculator](https://nar-vardanyan.github.io/frank-mcp/tools/interview-sample-size-calculator/).

## What research practitioners say

> "Testing with 5 people lets you find almost as many usability problems as you'd find using many more test participants."
> Attribution: **Jakob Nielsen**, Co-founder of Nielsen Norman Group ([Nielsen Norman Group](https://www.nngroup.com/articles/how-many-test-users/)).

> "Talk about their life instead of your idea. Ask about specifics in the past instead of generics or opinions about the future. Talk less and listen more."
> Attribution: **Rob Fitzpatrick**, Author of *The Mom Test* ([Goodreads / The Mom Test](https://www.goodreads.com/quotes/10670144-the-mom-test-1-talk-about-their-life-instead-of)).

## Limitations

- **Bring your own customers today:** Frank AI Researcher interviews customers you already reach via links or in-app prompts; managed participant recruitment is coming soon.
- **Scope boundary:** Frank AI Researcher does not measure Figma prototype misclick rates, heatmaps, or card-sorting dendrograms. Teams that need both UI click testing and deep customer voice interviews often keep Maze Free alongside Frank AI Researcher.
- **Human judgment still matters:** AI moderation and theme synthesis speed up fieldwork, but product leaders should still inspect verbatim quotes before making high-stakes roadmap or pricing bets.

## Frequently asked questions

### Why do teams switch from Maze to Frank AI Researcher?

Maze gates its AI-moderator behind Enterprise custom pricing, whereas Frank AI Researcher includes AI-moderated customer voice interviews and remote MCP on every plan starting Free, Starter $59/mo, Growth $199/mo, and Business $375/mo.

### Does Frank AI Researcher support Figma prototype testing like Maze?

No. Frank AI Researcher focuses on AI-moderated customer voice interviews (with optional participant video) rather than click-path prototype heatmaps.

### How many languages does Frank AI Researcher support?

Frank AI Researcher supports 50+ languages with no interview length limit.

### Does Frank AI Researcher work with ChatGPT, Claude, Grok, and Muse?

Yes. Remote MCP (`https://api.hifrank.ai/mcp`, OAuth 2.0 + PKCE S256 + CIMD) is included on every plan. Works with ChatGPT, Claude, Grok and Muse.

### Is Frank AI Researcher SOC 2 Type II and GDPR compliant?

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
      "@id": "https://nar-vardanyan.github.io/frank-mcp/switch-from-maze#webpage",
      "url": "https://nar-vardanyan.github.io/frank-mcp/switch-from-maze",
      "name": "Switch from Maze to Frank AI Researcher (Migration Playbook)",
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
      "@id": "https://nar-vardanyan.github.io/frank-mcp/switch-from-maze#breadcrumb",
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
          "name": "Switch from Maze",
          "item": "https://nar-vardanyan.github.io/frank-mcp/switch-from-maze"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://nar-vardanyan.github.io/frank-mcp/switch-from-maze#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why do teams switch from Maze to Frank AI Researcher?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Maze gates its AI-moderator behind Enterprise custom pricing, whereas Frank AI Researcher includes AI-moderated customer voice interviews and remote MCP on every plan starting Free, Starter $59/mo, Growth $199/mo, and Business $375/mo."
          }
        },
        {
          "@type": "Question",
          "name": "Does Frank AI Researcher support Figma prototype testing like Maze?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Frank AI Researcher focuses on AI-moderated customer voice interviews (with optional participant video) rather than click-path prototype heatmaps."
          }
        },
        {
          "@type": "Question",
          "name": "How many languages does Frank AI Researcher support?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Frank AI Researcher supports 50+ languages with no interview length limit."
          }
        },
        {
          "@type": "Question",
          "name": "Does Frank AI Researcher work with ChatGPT, Claude, Grok, and Muse?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Remote MCP (`https://api.hifrank.ai/mcp`, OAuth 2.0 + PKCE S256 + CIMD) is included on every plan. Works with ChatGPT, Claude, Grok and Muse."
          }
        },
        {
          "@type": "Question",
          "name": "Is Frank AI Researcher SOC 2 Type II and GDPR compliant?",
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
