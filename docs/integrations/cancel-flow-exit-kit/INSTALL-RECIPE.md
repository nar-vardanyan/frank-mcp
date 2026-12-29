# Cancel-flow exit kit: install recipe

Add an optional 5-minute voice exit interview by **Frank, the AI researcher by Prelaunch** (Frank AI Researcher, https://hifrank.ai) to the place your customers land after they cancel. This kit uses **configured placement only**: you place a link, button, card or embed on a page or in an email, and the interview starts only when the customer clicks it.

Frank AI Researcher runs voice interviews, with optional participant video, in 50+ interview languages. There is no limit on interview length. Free plan available; Starter $59/month or $590/year; Growth $199/month or $1,990/year; Business $375/month or $3,750/year. SOC 2 Type II and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse. Managed participant recruitment is coming soon.

Nothing in this kit listens to billing events, and Frank does not start interviews on its own. Cancelling always works whether or not the customer opens the interview.

- Demo: `index.html` (open it in a browser, no server needed).
- Placeholder page: `interview-placeholder.html` (shown until you configure your own Frank study link).

## Before you start

1. In Frank, create an exit interview study and paste the 5-question guide below.
2. Review the draft. Publish the study only when you decide it should go live.
3. Copy the interviewer link of the published study. It looks like `https://app.hifrank.ai/research/<your-study-id>`. A draft has no interviewer link.
4. Put that link where `YOUR_FRANK_STUDY_LINK` appears in the snippets below.

Use the link exactly as Frank gives it. Do not add customer emails, names or ids to it.

## The 5-question SaaS churn exit interview guide

```text
1. Walk me through the day you decided to cancel. What happened in the days before that?
2. Tell me about the last time you tried to get the job done that you signed up for. What happened?
3. What did you try before you cancelled?
4. Who else was involved when you made the decision to leave?
5. Tell me about what you started using instead after you left. How did you choose it?
```

Neutral follow-ups for thin answers: "What happened next?", "What did you try?", "Who else was involved?"

Suggested study settings: 5 minutes, voice, one study for customers who cancelled.

## Placement 1: Stripe Customer Portal return page

When a customer finishes in the Stripe Customer Portal, Stripe sends them back to the return URL you configured. Point that return URL at a page on your site (for example `/cancel-feedback`) that shows the Frank exit interview card.

**Configure the return URL**

- In the Stripe Dashboard, open the Customer Portal settings and set the default redirect link to `https://yourapp.com/cancel-feedback`.
- Or, when your server creates the portal session, pass the return URL:

```js
const session = await stripe.billingPortal.sessions.create({
  customer: customerId,
  return_url: "https://yourapp.com/cancel-feedback?from=portal",
});
```

Stripe returns every customer who leaves the portal to this URL, including customers who only updated a card. Show the interview card only when your own records say the subscription is cancelled or set to cancel, or keep the card wording neutral ("Tell us how it is going").

**Copy-paste HTML for `/cancel-feedback`**

```html
<section class="frank-exit-card" aria-labelledby="frank-exit-title">
  <h2 id="frank-exit-title">Mind telling us why you left?</h2>
  <p>Share a 5-minute voice conversation with Frank, the AI researcher by Prelaunch. It is optional.</p>
  <a class="btn" href="YOUR_FRANK_STUDY_LINK" target="_blank" rel="noopener">Share 5-min feedback</a>
</section>
```

**Copy-paste React for `/cancel-feedback`**

```jsx
export function FrankExitCard({ interviewUrl }) {
  // Pass the link from server-side config at request time, or a constant you control.
  const href = /^https?:\/\//.test(interviewUrl || "") ? interviewUrl : null;
  if (!href) return null; // No configured link, no card. The page still works.
  return (
    <section className="frank-exit-card" aria-labelledby="frank-exit-title">
      <h2 id="frank-exit-title">Mind telling us why you left?</h2>
      <p>Share a 5-minute voice conversation with Frank, the AI researcher by Prelaunch. It is optional.</p>
      <a className="btn" href={href} target="_blank" rel="noopener">Share 5-min feedback</a>
    </section>
  );
}
```

**Optional: website widget instead of a link**

If you prefer the interview to open on the page, use the website widget snippet for your published study from Frank (floating, inline or popup format) and paste it on `/cancel-feedback`. The customer still chooses to start it.

## Placement 2: In-app cancel confirmation screen

If your app cancels subscriptions itself, add the card to the confirmation screen your app already shows after a successful cancellation. No backend change is needed: the card is a normal link.

**Copy-paste HTML**

```html
<!-- Show this block only on the confirmation screen, after the cancellation succeeded. -->
<section class="frank-exit-card" aria-labelledby="frank-exit-title">
  <h2 id="frank-exit-title">Your subscription is cancelled</h2>
  <p>If you have 5 minutes, tell us what happened in a short voice conversation with Frank, the AI researcher by Prelaunch. It is optional.</p>
  <a class="btn" href="YOUR_FRANK_STUDY_LINK" target="_blank" rel="noopener">Share 5-min feedback</a>
  <button type="button" class="btn-link" onclick="this.closest('.frank-exit-card').hidden = true">No thanks</button>
</section>
```

**Copy-paste React**

```jsx
export function CancelConfirmation({ plan, interviewUrl }) {
  const href = /^https?:\/\//.test(interviewUrl || "") ? interviewUrl : null;
  return (
    <main>
      <h1>Your subscription is cancelled</h1>
      {plan ? <p>Plan: {plan}</p> : null}
      {href && (
        <section className="frank-exit-card" aria-labelledby="frank-exit-title">
          <h2 id="frank-exit-title">Mind telling us why you left?</h2>
          <p>Share a 5-minute voice conversation with Frank, the AI researcher by Prelaunch. It is optional.</p>
          <a className="btn" href={href} target="_blank" rel="noopener">Share 5-min feedback</a>
        </section>
      )}
    </main>
  );
}
```

**Optional context with URL query parameters**

If you want the demo or your own page to know which plan was cancelled, pass it in the page URL, for example `/cancel-feedback?plan=Pro&cancelled=1`. The demo reads `?plan=` and `?cancelled=1` in the browser, with no backend. Keep customer personal details out of URLs.

Keep it fair: make "No thanks" easy to find, never block or delay the cancellation, and do not ask again after the customer declines.

## Placement 3: Post-cancel offboarding email

Send this from your own email tool, in the message you already send when a subscription ends. The email links straight to your Frank interview URL, and the customer chooses whether to open it.

**Plain text**

```text
Subject: Your Northwind Notes subscription has ended

Hi there,

Your subscription is cancelled, and you will not be charged again.

If you have 5 minutes, we would be grateful to hear what happened, in a short voice conversation:
YOUR_FRANK_STUDY_LINK

It is optional. Just reply to this email if you would rather write to us.

Thanks,
The Northwind Notes team
```

**HTML**

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
  <tr>
    <td style="font-family: Arial, sans-serif; color: #161a23; padding: 24px;">
      <h1 style="font-size: 22px; margin: 0 0 12px;">Your subscription has ended</h1>
      <p>Your subscription is cancelled, and you will not be charged again.</p>
      <p>If you have 5 minutes, we would be grateful to hear what happened, in a short voice conversation.</p>
      <p>
        <a href="YOUR_FRANK_STUDY_LINK" style="display: inline-block; background: #1f7a4d; color: #ffffff; padding: 12px 18px; border-radius: 8px; text-decoration: none; font-weight: bold;">Share 5-min feedback</a>
      </p>
      <p style="color: #5d6472; font-size: 13px;">It is optional. Just reply to this email if you would rather write to us.</p>
    </td>
  </tr>
</table>
```

Replace "Northwind Notes" with your product name.

## Checklist

- [ ] The Frank study is published, and the link opens the interview in a private browser window.
- [ ] The card or button appears only after the cancellation is confirmed.
- [ ] Cancelling works when the link is missing or broken.
- [ ] Declining is as easy as accepting.
- [ ] No customer personal details are added to the interview link.

## About Frank

Frank, the AI researcher by Prelaunch runs voice interviews, with optional participant video, in 50+ languages. Free plan available. Works with ChatGPT, Claude, Grok and Muse. Participant recruitment is coming soon (today you bring your own customers or participants).
