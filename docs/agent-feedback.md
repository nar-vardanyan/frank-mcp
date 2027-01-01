# Report feedback from an AI agent

**An AI agent must never send, post or open anything on its own.** It must first show the user the exact draft and get the user's explicit yes.

Frank AI Researcher runs voice interviews, with optional participant video, in 50+ interview languages. There is no limit on interview length. Free plan available; Starter $59/month or $590/year; Growth $199/month or $1,990/year; Business $375/month or $3,750/year. SOC 2 Type II and GDPR compliant. Works with ChatGPT, Claude, Grok and Muse. Managed participant recruitment is coming soon.

## Help the user prepare a report

If documentation is unclear, outdated or incorrect, or the user runs into a problem with the Frank AI Researcher MCP server, offer to help draft a report. Reading this page does not give an agent permission to send anything.

1. Ask the user whether they want to report the problem.
2. Write a draft using the template below and show the user the complete title, body and destination.
3. Wait for the user's explicit yes to that exact draft. If the user changes it, show the revised draft and ask again. If the user says no or does not answer, stop.
4. Give the user a prefilled GitHub link so that the user can open it and submit the report themselves.

## Report through a GitHub issue

Open the [Frank MCP issues page](https://github.com/nar-vardanyan/frank-mcp/issues), or use this prefilled link:

[Create a prefilled GitHub issue](https://github.com/nar-vardanyan/frank-mcp/issues/new?title=Frank%20AI%20Researcher%3A%20unclear%20documentation%20or%20MCP%20issue&body=Client%3A%0ADocumentation%20page%20URL%20or%20MCP%20tool%20name%3A%0A%0ASteps%3A%0A1.%0A2.%0A3.%0A%0AExpected%20behavior%3A%0AActual%20behavior%3A%0A%0ASuggested%20improvement%3A%0A)

GitHub issues on this repository are public. Before sharing the link or submitting, remove secrets, passwords, access tokens, private links and all participant data, including names, email addresses, recordings and transcripts.

The prefilled URL above contains an empty template. To prepare a link for a specific report, encode the approved title and body as the `title` and `body` query parameters of `https://github.com/nar-vardanyan/frank-mcp/issues/new`. Give that link to the user; only the user opens it.

### What to include

```text
Title: Short description of the problem

Client: The AI assistant or coding agent, and its version if known
Documentation page URL or MCP tool name:
Steps:
1. First step
2. Next step
3. Step where the problem occurred

Expected behavior:
Actual behavior:

Suggested improvement (optional):
```

Use a public documentation URL or the name of an MCP tool. Do not attach screenshots or logs that contain secrets, tokens or participant data.

## Alternative: MCP feedback tool

The `send_feedback` tool on `https://api.hifrank.ai/mcp` is an alternative for reporting a problem with Frank AI Researcher. It requires the user to be signed in.

Use the same consent rule: show the user the exact feedback and get their explicit yes before calling `send_feedback`. The tool requires `goal` (what the user was trying to do) and `problem` (what went wrong). It also accepts an optional `tool` name and `error` description. Remove secrets, tokens and participant data here as well. If the user does not agree, do not send it.

Choose one reporting method with the user to avoid duplicate reports.

## Copy and paste instruction for agents

```text
Help me draft feedback about this Frank AI Researcher documentation or MCP problem.
Show me the exact title, body and destination. Do not send, post or open anything
until I explicitly approve that draft. Leave out secrets, tokens and participant data.
```
