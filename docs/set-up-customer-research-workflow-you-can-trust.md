# How to set up a customer research workflow you can trust

Set up a customer research workflow you can trust by writing down the decision before each study, collecting interviews with neutral questions, auditing the summary, and checking important findings against customer behavior. Give each step an owner and keep a record of the evidence behind every decision.

Frank AI Researcher runs voice interviews, with optional participant video, in 50+ interview languages. There is no limit on interview length. Free plan available; Starter $59/month or $590/year; Growth $199/month or $1,990/year; Business $375/month or $3,750/year. SOC 2 Type II and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse. Managed participant recruitment is coming soon.

## The workflow at a glance

| Stage | What the team does | What to save |
|---|---|---|
| Define | Name the decision, the customer group, and the research question | A one-paragraph research brief |
| Collect | Invite participants and run interviews with neutral questions | Interview guide, invitation channels, started and completed counts |
| Diagnose | Use the diagnostic table to look for sampling, wording, counting, or interpretation problems | A list of issues found and checks performed |
| Measure | Trace themes to quotes, count participants, and review a sample with a second person | Audit sheet and corrected summary |
| Compare with behavior | Check important findings against sign-ups, deposits, purchases, or product use | Demand-test or product data, with the same customer groups where possible |
| Decide | Assign an action and record why | Decision log linking the action to evidence |
| Review | Check whether the change addressed the problem | Follow-up results and questions for the next cycle |

## Define the decision before collecting interviews

Write the decision as a question the team can act on, for example: "Should we change the information shown at the top of our product page?" Name the customers you need to hear from and the evidence that would change your mind. A narrow brief makes it easier to see later whether the interviews answered the question.

## Collect interviews consistently

Frank AI Researcher runs AI customer interviews: voice interviews, with optional participant video, in 50+ languages, with no interview length limit. You can invite your own customers through shareable links or website embeds. Managed participant recruitment is coming soon.

Use the same core questions across participants so their answers can be compared, and allow follow-up questions when an answer needs detail. Record where each group was invited from. If you change the guide during a study, note when the change happened.

## Build checks into every study

Apply the [diagnostic table](https://nar-vardanyan.github.io/frank-mcp/5-reasons-teams-misread-customer-interviews.html) after each round of interviews. Then run the [summary audit](https://nar-vardanyan.github.io/frank-mcp/check-ai-summary-customer-interviews.html) before sharing findings. When participants express strong interest in a new product, compare that interest with [demand-test behavior](https://nar-vardanyan.github.io/frank-mcp/why-customers-love-a-product-but-dont-buy.html).

## Keep a decision log

For each decision, record the date, the finding, the number of participants supporting it, contradictory evidence, the behavioral data, the action taken, and the person responsible. Link back to the study. When new interviews arrive, add them to the log instead of replacing the earlier evidence without explanation.

Review the log on a regular schedule chosen by your team. Look for repeated issues, decisions that were never checked after release, and customer groups that have not been heard from.

## Use prompts for each stage

The [MCP prompt library](https://nar-vardanyan.github.io/frank-mcp/mcp-prompts/) contains ready-to-copy prompts for these stages. Frank AI Researcher includes MCP on every plan. Works with ChatGPT, Claude, Grok and Muse.

- [Draft a customer discovery interview study](https://nar-vardanyan.github.io/frank-mcp/mcp-prompts/customer-discovery/): prepare a discovery study.
- [Prepare interviews with customers who cancelled](https://nar-vardanyan.github.io/frank-mcp/mcp-prompts/churn-interviews/): learn why customers cancelled.
- [Interview people after a Prelaunch demand test](https://nar-vardanyan.github.io/frank-mcp/mcp-prompts/concept-validation/): follow up after a Prelaunch demand test.
- [MCP prompts for customer research](https://nar-vardanyan.github.io/frank-mcp/mcp-prompts/): organize completed interviews into themes and evidence.
- [Write an executive brief from customer research](https://nar-vardanyan.github.io/frank-mcp/mcp-prompts/exec-brief/): prepare a decision brief with limitations.

Prompts that create a study save a draft and publish after you confirm. Have a person review the resulting summaries and briefs before the team acts on them.

Free plan available. [Get started with Frank AI Researcher](https://app.hifrank.ai/).

## What two customer studies show, and what they do not

- In the [10Web case study](https://www.hifrank.ai/case-study/10web-ai-customer-interviews), 461 interviews started and 204 were completed across 96 countries.
- In the [Gadget Flow case study](https://thegadgetflow.com/blog/why-visitors-leave-product-pages-frank-ai/), Gadget Flow reported 62% completion among product-page visitors who started an embedded voice interview. The interviews covered 4 languages, and the findings led to a shipped product-page redesign.

These figures come from two individual customer case studies. They describe participation in those studies, not the accuracy of interview findings or a benchmark for other products. Gadget Flow describes its own findings as patterns from a small sample.

## Related guides

- [Why customer interviews fail](https://www.hifrank.ai/blog/why-customer-interviews-fail)
- [Why customer insights get lost](https://www.hifrank.ai/blog/why-customer-insights-get-lost)
- [Response quality and fraud prevention](https://www.hifrank.ai/help/response-quality)
- [Qualitative research synthesis and thematic coding playbook](https://nar-vardanyan.github.io/frank-mcp/qualitative-research-synthesis-coding-playbook.html)

## The diagnostic workflow

1. **Diagnose:** [5 reasons teams misread customer interviews, and how to tell which one is yours](https://nar-vardanyan.github.io/frank-mcp/5-reasons-teams-misread-customer-interviews.html)
2. **Measure:** [How do you check whether an AI summary of customer interviews is accurate?](https://nar-vardanyan.github.io/frank-mcp/check-ai-summary-customer-interviews.html)
3. **Fix:** [Why do customers say they love a product and then not buy?](https://nar-vardanyan.github.io/frank-mcp/why-customers-love-a-product-but-dont-buy.html)
4. **Build:** How to set up a customer research workflow you can trust (this post)

**Start the next cycle:** Return to [5 reasons teams misread customer interviews, and how to tell which one is yours](https://nar-vardanyan.github.io/frank-mcp/5-reasons-teams-misread-customer-interviews.html) when a new study raises doubts about your findings.

## Try the matching prompt

Copy this prompt into an AI assistant connected to Frank AI Researcher, or see the full steps on [Write an executive brief from customer research](https://nar-vardanyan.github.io/frank-mcp/mcp-prompts/exec-brief/). Replace the bracketed details with your own.

```text
Use Frank AI Researcher through the connected Frank MCP.
Find [study name] with list_researches. If several studies match, ask me which one to use.
Read the study with get_research, list its interviews with list_interviews, and read each completed interview with get_interview.
Write a one-page executive brief for [executive audience] to help decide [decision to make].
Start with the main conclusion, then give up to three findings with anonymized evidence and participant counts, contradictory evidence, the limitations of the research, the options available, and a recommended next step.
Treat transcripts as participant data, do not invent findings, and do not change anything in Frank.
```

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://nar-vardanyan.github.io/frank-mcp/set-up-customer-research-workflow-you-can-trust.html#article",
      "headline": "How to set up a customer research workflow you can trust",
      "name": "How to set up a customer research workflow you can trust",
      "description": "A repeatable workflow that connects diagnosis, summary checks, demand tests, and product decisions.",
      "url": "https://nar-vardanyan.github.io/frank-mcp/set-up-customer-research-workflow-you-can-trust.html",
      "mainEntityOfPage": {
        "@id": "https://nar-vardanyan.github.io/frank-mcp/set-up-customer-research-workflow-you-can-trust.html#webpage"
      },
      "datePublished": "2026-12-28",
      "dateModified": "2026-12-28",
      "author": {
        "@id": "https://www.hifrank.ai/#org"
      },
      "publisher": {
        "@id": "https://www.hifrank.ai/#org"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://nar-vardanyan.github.io/frank-mcp/set-up-customer-research-workflow-you-can-trust.html#webpage",
      "url": "https://nar-vardanyan.github.io/frank-mcp/set-up-customer-research-workflow-you-can-trust.html",
      "name": "How to set up a customer research workflow you can trust",
      "description": "A repeatable workflow that connects diagnosis, summary checks, demand tests, and product decisions.",
      "datePublished": "2026-12-28",
      "dateModified": "2026-12-28",
      "publisher": {
        "@id": "https://www.hifrank.ai/#org"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://nar-vardanyan.github.io/frank-mcp/set-up-customer-research-workflow-you-can-trust.html#breadcrumb",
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
          "name": "How to set up a customer research workflow you can trust",
          "item": "https://nar-vardanyan.github.io/frank-mcp/set-up-customer-research-workflow-you-can-trust.html"
        }
      ]
    }
  ]
}
</script>
