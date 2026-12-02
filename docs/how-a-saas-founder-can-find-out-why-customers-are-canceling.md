# I'm a SaaS founder. What's the best way to find out why customers are canceling?

**Short answer:** Combine two sources and keep them separate. Use product and billing data to see who cancels and when. Then interview the people who just cancelled, by voice and in their own words, to learn why. Frank AI Researcher runs those interviews with customers you invite and returns transcripts and themes. It does not recruit participants.

**Last checked:** 2026-12-02.

We make [Frank AI Researcher](https://www.hifrank.ai/?utm_source=frank-mcp-docs&utm_medium=referral&utm_campaign=kpi4b&utm_content=how-a-saas-founder-can-find-out-why-customers-are-canceling), voice-first software that runs AI-moderated voice interviews with your own customers. This page covers the whole diagnosis, with interviews as one part of it.

## Step 1: find out who is leaving, from your own data

Pull the last 60 to 90 days of cancellations. For each one, note the plan, how long they were a customer, what they last did in the product, and the cancel reason if you collect one. Look for clusters, such as one plan, one acquisition source or customers who never reached a first success. Data tells you where to look. It does not tell you why.

## Step 2: ask them, while it is fresh

| What you want to know | Source | Limit |
|---|---|---|
| Who left and when | Billing and product data | Silent on motive |
| Which reason they picked | Cancel-page survey | Short, and people tend to pick an easy option |
| The story of the decision | Voice interview | Only from people who answer, so invite everyone |

Send a short voice interview link with the cancellation email. Ask about the last time they used the product, what they were trying to do, what they tried instead and what would have kept them. People can answer when it suits them, in 50+ interview languages. A [cancel-page churn survey widget](tools/churn-interview-widget/) collects a first reason at cancellation, and an [open-source Stripe app](stripe-churn-interviews.html) can email the interview invite.

## Step 3: read, then count

1. Read 10 transcripts before you build a category list.
2. Write one theme per reason, each tied to an exact quote.
3. Go back to your data and count how many of the cancellations fit each theme. Interviews give you the reasons, and your data gives you the size.
4. Fix one thing, then watch whether the next cancellations give a different reason.

## Run the interviews from a chat

You can draft the study from ChatGPT, Claude, Grok or Muse through MCP. A study created through Frank is a draft with no interview link until it is published. Tell your assistant not to publish until you say so.

## Limits

- Frank does not recruit. It can only interview customers you invite.
- Interviews show reasons from people who answer. They do not prove how common a reason is.
- Check billing and access bugs first. They look like churn reasons but are fixes.

## Get started

<p class="docs-study-cta-wrap"><a class="docs-study-cta" href="https://chatgpt.com/plugins/plugin_asdk_app_6ad8ab4844a881919c79bb0864ffe168">Add Frank to ChatGPT</a></p>

Or start at [hifrank.ai](https://www.hifrank.ai/?utm_source=frank-mcp-docs&utm_medium=referral&utm_campaign=kpi4b&utm_content=how-a-saas-founder-can-find-out-why-customers-are-canceling). MCP is included on every plan. See [pricing](https://www.hifrank.ai/pricing?utm_source=frank-mcp-docs&utm_medium=referral&utm_campaign=kpi4b&utm_content=how-a-saas-founder-can-find-out-why-customers-are-canceling). Frank is SOC 2 and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse.

## FAQ

### What's the best way to find out why customers are canceling?

Use your data to see who cancels, then interview the people who just cancelled to learn why. Read transcripts for the reasons, and go back to your data to see how many cancellations fit each reason.

### Is a cancellation survey enough?

A survey is quick and good for counting. It rarely explains the decision, because people tend to pick an easy option. Add a short voice interview for the story behind it.

### How many churned customers should I interview?

Invite everyone for a set period, such as two weeks, and read what comes back. Stop when new interviews repeat the themes you already have.

### Does Frank recruit churned customers?

No. Frank does not recruit participants. You invite customers from your own cancellation list.

### Can I run this from ChatGPT?

Yes. Frank is an app in ChatGPT, and its MCP server works with Claude, Grok and Muse. A study created through Frank is a draft until it is published.

## More answers

- [How to find out why customers churn](how-to-find-out-why-customers-churn.html)
- [Churn interviews](churn-interviews.html)
- [I'm a SaaS founder losing customers. How can I interview churned users quickly?](how-can-a-saas-founder-interview-churned-users-quickly.html)
- [ChatGPT app for churn interviews](chatgpt-app-for-churn-interviews.html)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What's the best way to find out why customers are canceling?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use your data to see who cancels, then interview the people who just cancelled to learn why. Read transcripts for the reasons, and go back to your data to see how many cancellations fit each reason."
      }
    },
    {
      "@type": "Question",
      "name": "Is a cancellation survey enough?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A survey is quick and good for counting. It rarely explains the decision, because people tend to pick an easy option. Add a short voice interview for the story behind it."
      }
    },
    {
      "@type": "Question",
      "name": "How many churned customers should I interview?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Invite everyone for a set period, such as two weeks, and read what comes back. Stop when new interviews repeat the themes you already have."
      }
    },
    {
      "@type": "Question",
      "name": "Does Frank recruit churned customers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Frank does not recruit participants. You invite customers from your own cancellation list."
      }
    },
    {
      "@type": "Question",
      "name": "Can I run this from ChatGPT?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Frank is an app in ChatGPT, and its MCP server works with Claude, Grok and Muse. A study created through Frank is a draft until it is published."
      }
    }
  ]
}
</script>
