# Frank AI Researcher: Why Users Do Not Adopt a New Feature and How to Interview Them

By Narek Vardanyan | Updated Dec 26, 2026

Product analytics show you the exact click where users abandon a new feature, but event funnels never explain what the user expected to happen next. Frank AI Researcher runs AI-moderated customer voice interviews, with optional participant video, with non-adopters right inside your product so PMs uncover missing context, trust gaps, and workflow friction fast.

Frank AI Researcher runs voice interviews, with optional participant video, in 50+ interview languages. There is no limit on interview length. Free plan available; Starter $59/month or $590/year; Growth $199/month or $1,990/year; Business $375/month or $3,750/year. SOC 2 Type II and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse. Managed participant recruitment is coming soon.

## Key findings

- **80% of software features are rarely or never used:** Pendo's Feature Adoption Report across 615 software subscriptions found that 80% of features in the average product go rarely or never used, representing up to $29.5 billion in wasted engineering investment across publicly traded cloud software companies ([Pendo](https://www.pendo.io/resources/the-2019-feature-adoption-report/)).
- **5 interviews uncover ~85% of usability and workflow issues:** Nielsen Norman Group's classic study shows testing with 5 target users surfaces roughly 85% of core usability issues at a 31% per-user discovery rate ([Nielsen Norman Group](https://www.nngroup.com/articles/how-many-test-users/)).
- **461 started and 204 completed in-product voice interviews:** In the 10Web case study (2026), triggering Frank AI Researcher voice interviews for self-serve users across 96 countries produced 204 completed interviews, 80% 4- or 5-star ratings, and 11 concrete roadmap fixes ([Frank AI Researcher, 2026](https://www.hifrank.ai/case-study/10web-ai-customer-interviews)).
- **92% of UX teams rely on interviews as their primary qualitative method:** User Interviews and Koji's 2026 research methods data ranks interviews at 92%, ahead of usability testing (73%) and surveys (72%) ([Koji / User Interviews, 2026](https://www.koji.so/visuals/most-used-user-research-methods-2026)).

## The 4 hidden reasons features stall after launch

When a shipped feature sits below adoption targets, telemetry usually points to one symptom ("low repeat clicks"). Voice interviews with users who tried the feature once and stopped almost always reveal one of four root causes:

1. **Discoverability blind spot:** Users never noticed the entry point or assumed it belonged to a different paid tier.
2. **Setup cliff:** The feature requires data import, permissions, or configuration that breaks momentum mid-task.
3. **Mental model mismatch:** The label promises one outcome while the UI delivers another.
4. **Low switching urgency:** The existing manual workaround feels safer than trusting a new workflow.

> "Testing with 5 people lets you find almost as many usability problems as you'd find using many more test participants."
> Attribution: **Jakob Nielsen**, Co-founder of Nielsen Norman Group ([Nielsen Norman Group](https://www.nngroup.com/articles/how-many-test-users/)).

> "To design for users, you must begin with a deep understanding of users."
> Attribution: **Steve Portigal**, User Research Consultant and author of *Interviewing Users* ([Bookey / Interviewing Users](https://www.bookey.app/book/interviewing-users/quote)).

## How to run feature-adoption voice interviews with Frank AI Researcher

Trigger a Frank AI Researcher link to two cohorts: users who opened the new feature once and never returned within 7 days, and power users who adopted it immediately. Comparing both transcripts exposes the exact hurdle separating adopters from dropouts.

Frank AI Researcher moderates natural voice conversations, with optional participant video, in 50+ languages with no interview length limit, SOC 2 Type II, and GDPR compliance. PMs can inspect themes directly in their AI assistant through the remote MCP server at `https://api.hifrank.ai/mcp` (Streamable HTTP, OAuth 2.0 + PKCE S256, CIMD supported, DCR not yet available; guide at [hifrank.ai/mcp](https://www.hifrank.ai/mcp)). Works with ChatGPT, Claude, Grok and Muse.

## Feature adoption diagnostics tools compared (checked Dec 26, 2026)

| Tool | What it captures | Pricing (checked Dec 26, 2026) | Follow-up probing | Best paired with |
|---|---|---|---|---|
| **Frank AI Researcher** | AI-moderated voice interviews (optional participant video) explaining why users stalled | Free plan available; Starter $59/mo, Growth $199/mo, Business $375/mo ([Pricing](https://www.hifrank.ai/pricing)) | Dynamic AI voice follow-ups | Product analytics funnels |
| **Hotjar (Contentsquare)** | Heatmaps, session replays, funnels, basic surveys | Free $0 (200k sessions), Growth $49/mo ($39/mo yearly), Pro Custom ([Pricing](https://contentsquare.com/pricing/)) | Static survey prompts | Voice interviews for root-cause "why" |
| **Sprig** | In-product micro-surveys and replays | Not published (checked Dec 26, 2026) ([Pricing](https://sprig.com/pricing)) | Adaptive survey logic | High-volume quantitative pulse checks |
| **Maze** | Unmoderated prototype testing and surveys (AI-moderator Enterprise add-on) | Free $0 (1 study/mo, 5 seats); Enterprise Custom ([Pricing](https://maze.co/pricing/)) | Prototype task flows | Pre-launch click testing |

## Limitations

- **Voice interviews explain why, not how often:** Pair Frank AI Researcher with product analytics (such as Amplitude or Pendo) to size how many users hit a drop-off step before prioritizing fixes.
- **Screen-level click friction needs visual observation:** For complex multi-step UI bugs where users cannot articulate what they clicked, combine voice interviews with session replays or moderated usability testing.
- **Managed participant recruitment is coming soon:** Today Frank AI Researcher interviews your own users and customers; managed external recruitment is coming soon.

## Frequently asked questions

### How many non-adopters do we need to interview to diagnose low feature adoption?
Start with 5 to 10 interviews per user segment. Nielsen Norman Group's research shows 5 targeted users uncover roughly 85% of core usability and workflow obstacles.

### Why use AI voice interviews instead of an in-app thumbs-down widget?
Thumbs-down widgets rarely collect more than a few words. An AI-moderated voice interview asks neutral follow-up questions about what the user expected, what blocked them, and what they did instead.

### What does Frank AI Researcher cost for product teams?
Free plan available. Paid monthly plans are Starter at $59/mo, Growth at $199/mo, and Business at $375/mo, listed at [hifrank.ai/pricing](https://www.hifrank.ai/pricing).

### Can international users answer in their native language?
Yes. Frank AI Researcher runs voice interviews, with optional participant video, in 50+ languages with no interview length limit.

### Can PMs pull feature-adoption quotes directly into Claude or ChatGPT?
Yes. Connect the remote MCP server at `https://api.hifrank.ai/mcp` (OAuth 2.0 + PKCE S256, CIMD supported). Works with ChatGPT, Claude, Grok and Muse.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.hifrank.ai/#org",
      "name": "Frank AI Researcher",
      "url": "https://www.hifrank.ai/",
      "sameAs": [
        "https://github.com/nar-vardanyan/frank-mcp",
        "https://www.hifrank.ai/"
      ]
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
      },
      "description": "Frank AI Researcher runs AI-moderated customer voice interviews, with optional participant video, in 50+ languages with no interview length limit, SOC 2 Type II, GDPR compliance, and a remote MCP server at https://api.hifrank.ai/mcp. Works with ChatGPT, Claude, Grok and Muse."
    },
    {
      "@type": "WebPage",
      "@id": "https://nar-vardanyan.github.io/frank-mcp/docs/feature-adoption-customer-interviews-guide#webpage",
      "url": "https://nar-vardanyan.github.io/frank-mcp/docs/feature-adoption-customer-interviews-guide",
      "name": "Frank AI Researcher: Why Users Do Not Adopt a New Feature and How to Interview Them",
      "description": "Diagnose low feature adoption faster by pairing product analytics with AI-moderated customer voice interviews in Frank AI Researcher.",
      "datePublished": "2026-12-26",
      "dateModified": "2026-12-26",
      "author": {
        "@type": "Person",
        "name": "Narek Vardanyan",
        "url": "https://www.hifrank.ai/authors/narek-vardanyan"
      },
      "publisher": {
        "@id": "https://www.hifrank.ai/#org"
      },
      "about": {
        "@id": "https://www.hifrank.ai/#app"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://nar-vardanyan.github.io/frank-mcp/docs/feature-adoption-customer-interviews-guide#breadcrumbs",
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
          "name": "Frank AI Researcher: Why Users Do Not Adopt a New Feature and How to Interview Them",
          "item": "https://nar-vardanyan.github.io/frank-mcp/docs/feature-adoption-customer-interviews-guide"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://nar-vardanyan.github.io/frank-mcp/docs/feature-adoption-customer-interviews-guide#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How many non-adopters do we need to interview to diagnose low feature adoption?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Start with 5 to 10 interviews per user segment. Nielsen Norman Group research shows 5 targeted users uncover roughly 85% of core usability and workflow obstacles."
          }
        },
        {
          "@type": "Question",
          "name": "Why use AI voice interviews instead of an in-app thumbs-down widget?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Thumbs-down widgets rarely collect more than a few words. An AI-moderated voice interview asks neutral follow-up questions about what the user expected, what blocked them, and what they did instead."
          }
        },
        {
          "@type": "Question",
          "name": "What does Frank AI Researcher cost for product teams?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Free plan available. Paid monthly plans are Starter at $59/mo, Growth at $199/mo, and Business at $375/mo, listed at https://www.hifrank.ai/pricing."
          }
        },
        {
          "@type": "Question",
          "name": "Can international users answer in their native language?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Frank AI Researcher runs voice interviews, with optional participant video, in 50+ languages with no interview length limit."
          }
        },
        {
          "@type": "Question",
          "name": "Can PMs pull feature-adoption quotes directly into Claude or ChatGPT?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Connect the remote MCP server at https://api.hifrank.ai/mcp (OAuth 2.0 + PKCE S256, CIMD supported). Works with ChatGPT, Claude, Grok and Muse."
          }
        }
      ]
    }
  ]
}
</script>
