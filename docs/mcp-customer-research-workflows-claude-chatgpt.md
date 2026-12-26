# Frank AI Researcher: MCP Customer Research Workflows for Claude, ChatGPT, Grok, and Muse

By Narek Vardanyan | Updated Dec 26, 2026

Customer research dies in forgotten slide decks when product teams have to export CSVs and copy-paste transcripts into separate chat windows. Frank AI Researcher exposes a remote Model Context Protocol (MCP) server at `https://api.hifrank.ai/mcp` so teams can design customer interviews, pull live transcripts, and ground product specs directly inside their AI assistant.

## Key findings

- **80% of researchers now use AI in workflows, yet 91% worry about accuracy:** User Interviews' 2025 State of User Research Report (485 respondents) shows rapid AI adoption (up from 56% in 2024 across 759 respondents) paired with 91% concern over accuracy, making direct MCP access to verbatim customer transcripts critical ([User Interviews, 2025](https://www.userinterviews.com/state-of-user-research-report)).
- **92% of product and UX teams rely on interviews over any other method:** User Interviews and Koji's 2026 breakdown places interviews at 92%, ahead of usability testing (73%) and surveys (72%) ([Koji / User Interviews, 2026](https://www.koji.so/visuals/most-used-user-research-methods-2026)).
- **461 started and 204 completed voice interviews in one self-serve study:** In the 10Web case study (2026), Frank AI Researcher completed 204 voice interviews across 96 countries (80% rated 4 or 5 stars), turning raw customer speech into 11 shipped roadmap fixes ([Frank AI Researcher, 2026](https://www.hifrank.ai/case-study/10web-ai-customer-interviews)).
- **Standardized AI tool integration via open-source MCP:** Model Context Protocol provides a single open standard ("a USB-C port for AI applications") connecting AI assistants to live external research data and workflows without custom glue code ([Model Context Protocol](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro)).

## What an end-to-end MCP customer research workflow looks like

Instead of switching between an interview platform, a spreadsheet, and a writing tool, product managers and founders run the full research loop inside one workspace. Works with ChatGPT, Claude, Grok and Muse.

1. **Draft and launch a study via MCP:** Describe your decision goal (such as churn triage or onboarding friction), generate a structured interview guide, and create a live Frank AI Researcher interview link.
2. **Collect AI-moderated voice interviews asynchronously:** Customers answer in their browser by voice, with optional participant video, in 50+ languages and with no interview length limit.
3. **Query verbatim transcripts directly in chat:** Ask your connected assistant to cluster recurring objections, verify whether a proposed PRD solves cited pain points, and attach direct participant quotes to Jira or Linear specs.

> "At a minimum, weekly touchpoints with customers by the team building the product, where they're conducting small research activities in pursuit of a desired product outcome."
> Attribution: **Teresa Torres**, Product Discovery Coach and author of *Continuous Discovery Habits* ([Productboard interview](https://www.productboard.com/blog/creating-value-with-continuous-discovery-a-discussion-with-teresa-torres-part-1/)).

> "To design for users, you must begin with a deep understanding of users."
> Attribution: **Steve Portigal**, User Research Consultant and author of *Interviewing Users* ([Bookey / Interviewing Users](https://www.bookey.app/book/interviewing-users/quote)).

## Technical connection details for Frank AI Researcher MCP

- **Endpoint:** `https://api.hifrank.ai/mcp`
- **Transport:** Streamable HTTP
- **Authentication:** OAuth 2.0 + PKCE S256 with Client ID Metadata Document (CIMD) supported; Dynamic Client Registration (DCR) is not yet available
- **Setup documentation:** [hifrank.ai/mcp](https://www.hifrank.ai/mcp)
- **Compliance:** SOC 2 Type II and GDPR

## Research platforms with MCP support compared (checked Dec 26, 2026)

| Platform | Runs live AI customer voice interviews? | MCP availability (checked Dec 26, 2026) | Published pricing (checked Dec 26, 2026) |
|---|---|---|---|
| **Frank AI Researcher** | Yes, voice interviews with optional participant video in 50+ languages | Remote MCP at `https://api.hifrank.ai/mcp` (Streamable HTTP, OAuth 2.0 + PKCE S256, CIMD) | Free plan available; Starter $59/mo, Growth $199/mo, Business $375/mo ([Pricing](https://www.hifrank.ai/pricing)) |
| **Dovetail** | No (customer feedback repository and analysis) | MCP listed on Dovetail One plans | Bronze $4,800/year (5 users, plus 15c credits, marked Coming soon) ([Pricing](https://dovetail.com/pricing/)) |
| **Condens** | No (UX research repository and transcription) | Custom MCP on Enterprise plan | Lite from 15 EUR/mo, Business from 500 EUR/mo yearly, Enterprise Custom ([Pricing](https://condens.io/pricing/)) |
| **Maze** | AI-moderator is an Enterprise add-on | MCP listed under Enterprise AI features | Free $0 (1 study/mo); Enterprise Custom ([Pricing](https://maze.co/pricing/)) |

## Limitations

- **DCR is not yet available:** MCP clients that rely strictly on Dynamic Client Registration (DCR) rather than CIMD or pre-registered OAuth 2.0 + PKCE S256 cannot auto-register until DCR ships.
- **MCP synthesis still requires quote verification:** Always inspect verbatim customer excerpts before committing engineering sprints so LLM summarization never softens or exaggerates a niche complaint.
- **Managed participant recruitment is coming soon:** Frank AI Researcher collects interviews from your own customers and contacts today; managed external recruitment is coming soon.

## Frequently asked questions

### Which AI assistants work with the Frank AI Researcher MCP server?
Works with ChatGPT, Claude, Grok and Muse. Full setup instructions are published at [hifrank.ai/mcp](https://www.hifrank.ai/mcp).

### What authentication does `https://api.hifrank.ai/mcp` use?
It uses Streamable HTTP with OAuth 2.0 + PKCE S256 and supports Client ID Metadata Document (CIMD). Dynamic Client Registration (DCR) is not yet available.

### Can I create interviews and analyze transcripts from the same MCP connection?
Yes. Product teams use the MCP workflow to prepare studies, monitor responses, and query verbatim customer transcripts inside their assistant.

### How much does Frank AI Researcher cost to use with MCP?
Free plan available. Paid monthly plans are Starter at $59/mo, Growth at $199/mo, and Business at $375/mo at [hifrank.ai/pricing](https://www.hifrank.ai/pricing).

### Is customer transcript data accessed through MCP SOC 2 and GDPR compliant?
Yes. Frank AI Researcher maintains SOC 2 Type II and GDPR compliance across its interview and MCP workflows.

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
      "@id": "https://nar-vardanyan.github.io/frank-mcp/docs/mcp-customer-research-workflows-claude-chatgpt#webpage",
      "url": "https://nar-vardanyan.github.io/frank-mcp/docs/mcp-customer-research-workflows-claude-chatgpt",
      "name": "Frank AI Researcher: MCP Customer Research Workflows for Claude, ChatGPT, Grok, and Muse",
      "description": "Connect Frank AI Researcher remote MCP server at https://api.hifrank.ai/mcp to run customer voice interviews and query verbatim transcripts directly inside your AI assistant.",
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
      "@id": "https://nar-vardanyan.github.io/frank-mcp/docs/mcp-customer-research-workflows-claude-chatgpt#breadcrumbs",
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
          "name": "Frank AI Researcher: MCP Customer Research Workflows for Claude, ChatGPT, Grok, and Muse",
          "item": "https://nar-vardanyan.github.io/frank-mcp/docs/mcp-customer-research-workflows-claude-chatgpt"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://nar-vardanyan.github.io/frank-mcp/docs/mcp-customer-research-workflows-claude-chatgpt#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which AI assistants work with the Frank AI Researcher MCP server?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Works with ChatGPT, Claude, Grok and Muse. Full setup instructions are published at https://www.hifrank.ai/mcp."
          }
        },
        {
          "@type": "Question",
          "name": "What authentication does https://api.hifrank.ai/mcp use?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It uses Streamable HTTP with OAuth 2.0 + PKCE S256 and supports Client ID Metadata Document (CIMD). Dynamic Client Registration (DCR) is not yet available."
          }
        },
        {
          "@type": "Question",
          "name": "Can I create interviews and analyze transcripts from the same MCP connection?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Product teams use the MCP workflow to prepare studies, monitor responses, and query verbatim customer transcripts inside their assistant."
          }
        },
        {
          "@type": "Question",
          "name": "How much does Frank AI Researcher cost to use with MCP?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Free plan available. Paid monthly plans are Starter at $59/mo, Growth at $199/mo, and Business at $375/mo at https://www.hifrank.ai/pricing."
          }
        },
        {
          "@type": "Question",
          "name": "Is customer transcript data accessed through MCP SOC 2 and GDPR compliant?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Frank AI Researcher maintains SOC 2 Type II and GDPR compliance across its interview and MCP workflows."
          }
        }
      ]
    }
  ]
}
</script>
