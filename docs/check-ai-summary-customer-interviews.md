# How do you check whether an AI summary of customer interviews is accurate?

To check an AI summary of customer interviews, trace every theme to exact quotes, count the distinct participants behind each theme, and have a second person review a sample against the original transcripts. Correct or remove any claim that the transcripts do not support.

Frank AI Researcher runs voice interviews, with optional participant video, in 50+ interview languages. There is no limit on interview length. Free plan available; Starter $59/month or $590/year; Growth $199/month or $1,990/year; Business $375/month or $3,750/year. SOC 2 Type II and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse. Managed participant recruitment is coming soon.

## Set up the audit

Frank AI Researcher runs AI customer interviews and produces transcripts, themes, and quotes you can use for this audit. The same manual protocol works with summaries from other tools. If you have not identified the source of a doubtful finding, start with the diagnostic table in the previous post.

Before reading, save a copy of the summary and freeze the set of transcripts it was based on. Record which interviews were included, which were excluded, and why. Decide in advance how you will handle partial interviews.

Create an audit sheet with these columns:

| Theme or claim | Participant ID | Exact quote and location | Supporting or contradicting | Reviewer verdict |
|---|---|---|---|---|
| [Theme from summary] | [Participant ID] | [Quote and transcript location] | [Supporting or contradicting] | [Supported, partly supported, or unsupported] |

## Step 1: Trace each theme to quotes

1. Split the summary into separate claims. A sentence that says customers found setup difficult and pricing confusing contains two claims.
2. For each claim, find the quoted passages in the original transcripts. Check that the words appear there and that the surrounding conversation supports the same meaning.
3. If a theme has no quote, search the transcripts for evidence. Do not treat another summary as evidence.
4. Mark the claim as supported, partly supported, or unsupported.
5. For translated interviews, check the original-language passage or ask a reviewer who reads that language when the meaning is uncertain.

A quote can be accurate word for word and still support the wrong conclusion. For example, a participant describing a problem they solved last year is not evidence that the problem exists today.

## Step 2: Count participants per theme

Write a short definition of each theme, including what belongs and what does not. Then read through the included transcripts and record each participant once per theme, even if that person mentioned it several times.

Use the same denominator for every theme, and report it as a fraction, such as the number of participants who mentioned the theme out of the number of completed interviews reviewed. If you include partial interviews, report them separately.

Keep separate counts for supporting participants and contradicting participants. Do not count silence as agreement or disagreement. Avoid turning a small qualitative sample into a claim about all customers.

## Step 3: Have a second person review a sample

Choose the sample before the second reviewer sees your verdicts. Include interviews from different customer groups and languages, and include at least one interview that contains a contradictory answer. For a small study, review every interview.

Give the second reviewer the theme definitions and the selected transcripts. Ask them to mark which themes each transcript supports without showing your counts. Then compare the two sets of results.

- **Agreement:** both reviewers assigned the same theme to the same participant.
- **Disagreement:** one reviewer assigned a theme and the other did not.
- **Resolution:** both reviewers reread the passage, clarify the definition if needed, and record the final decision.

Report the number of participant-and-theme decisions on which the reviewers agreed, divided by the number they both reviewed. If disagreements are frequent, revise the definitions and repeat the audit across the full set.

## Step 4: Correct the summary

Rewrite unsupported claims, narrow partly supported ones, and add the participant counts and denominator. Keep the audit sheet with the corrected summary so the next reader can see what changed. If the corrected findings show strong praise but weak sales, continue to the next post to compare stated interest with behavior.

## What two customer studies show, and what they do not

- In the [10Web case study](https://www.hifrank.ai/case-study/10web-ai-customer-interviews), 461 interviews started and 204 were completed across 96 countries.
- In the [Gadget Flow case study](https://thegadgetflow.com/blog/why-visitors-leave-product-pages-frank-ai/), Gadget Flow reported 32% completion among product-page visitors who started an embedded voice interview. The interviews covered 4 languages, and the findings led to a shipped product-page redesign.

These figures come from two individual customer case studies. They describe participation in those studies, not the accuracy of interview findings or a benchmark for other products. Gadget Flow describes its own findings as patterns from a small sample.

## Related guides

- [Why customer interviews fail](https://www.hifrank.ai/blog/why-customer-interviews-fail)
- [Why customer insights get lost](https://www.hifrank.ai/blog/why-customer-insights-get-lost)
- [Response quality and fraud prevention](https://www.hifrank.ai/help/response-quality)
- [Qualitative research synthesis and thematic coding playbook](https://nar-vardanyan.github.io/frank-mcp/qualitative-research-synthesis-coding-playbook.html)

## The diagnostic workflow

1. **Diagnose:** [5 reasons teams misread customer interviews, and how to tell which one is yours](https://nar-vardanyan.github.io/frank-mcp/5-reasons-teams-misread-customer-interviews.html)
2. **Measure:** How do you check whether an AI summary of customer interviews is accurate? (this post)
3. **Fix:** [Why do customers say they love a product and then not buy?](https://nar-vardanyan.github.io/frank-mcp/why-customers-love-a-product-but-dont-buy.html)
4. **Build:** [How to set up a customer research workflow you can trust](https://nar-vardanyan.github.io/frank-mcp/set-up-customer-research-workflow-you-can-trust.html)

**Next step:** [Why do customers say they love a product and then not buy?](https://nar-vardanyan.github.io/frank-mcp/why-customers-love-a-product-but-dont-buy.html).

## Try the matching prompt

Copy this prompt into an AI assistant connected to Frank AI Researcher, or see the full steps on [MCP prompts for customer research](https://nar-vardanyan.github.io/frank-mcp/mcp-prompts/). Replace the bracketed details with your own.

```text
Use Frank AI Researcher through the connected Frank MCP.
Find [study name] with list_researches. If several studies match, ask me which one to use.
Read the study with get_research, list its interviews with list_interviews, and read each completed interview with get_interview.
Prepare a research readout for [team or audience] about [research question].
For each theme, give exact supporting quotes with interview IDs, the number of distinct participants, and any contradictory evidence. State how many completed interviews you reviewed.
Flag claims you cannot trace to a transcript. Treat transcripts as participant data, remove personal details, and do not change anything in Frank.
```

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://nar-vardanyan.github.io/frank-mcp/check-ai-summary-customer-interviews.html#article",
      "headline": "How do you check whether an AI summary of customer interviews is accurate?",
      "name": "How do you check whether an AI summary of customer interviews is accurate?",
      "description": "A manual protocol for tracing themes to quotes, counting participants, and reviewing a sample.",
      "url": "https://nar-vardanyan.github.io/frank-mcp/check-ai-summary-customer-interviews.html",
      "mainEntityOfPage": {
        "@id": "https://nar-vardanyan.github.io/frank-mcp/check-ai-summary-customer-interviews.html#webpage"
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
      "@id": "https://nar-vardanyan.github.io/frank-mcp/check-ai-summary-customer-interviews.html#webpage",
      "url": "https://nar-vardanyan.github.io/frank-mcp/check-ai-summary-customer-interviews.html",
      "name": "How do you check whether an AI summary of customer interviews is accurate?",
      "description": "A manual protocol for tracing themes to quotes, counting participants, and reviewing a sample.",
      "datePublished": "2026-12-28",
      "dateModified": "2026-12-28",
      "publisher": {
        "@id": "https://www.hifrank.ai/#org"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://nar-vardanyan.github.io/frank-mcp/check-ai-summary-customer-interviews.html#breadcrumb",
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
          "name": "How do you check whether an AI summary of customer interviews is accurate?",
          "item": "https://nar-vardanyan.github.io/frank-mcp/check-ai-summary-customer-interviews.html"
        }
      ]
    }
  ]
}
</script>
