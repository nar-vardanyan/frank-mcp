# Frank AI Researcher MCP workflows

Choose a workflow to use Frank AI Researcher with Slack, Linear, Notion, or PostHog.

[Markdown version](./index.md)

## Choose a workflow

### Send Frank interview findings to Slack

Turn completed interviews from Frank AI Researcher into a reviewed theme summary for a Slack channel, with a link to the permission-protected study.

[Open workflow](./frank-to-slack/index.html) | [Markdown](./frank-to-slack/index.md) | [Workflow JSON](./frank-to-slack/workflow.json)

### Create Linear issues from Frank interview findings

Turn customer pain points from completed Frank AI Researcher interviews into reviewed Linear issues linked to the source study.

[Open workflow](./frank-to-linear/index.html) | [Markdown](./frank-to-linear/index.md) | [Workflow JSON](./frank-to-linear/workflow.json)

### Sync Frank research to a Notion interview repository

Sync Frank AI Researcher studies, completed interviews, and synthesized themes into three related Notion databases: Studies, Interviews, and Insights & Themes.

[Open workflow](./frank-to-notion/index.html) | [Markdown](./frank-to-notion/index.md) | [Workflow JSON](./frank-to-notion/workflow.json)

### Run Frank interviews to understand a PostHog drop-off

Use PostHog to find a funnel drop-off or churn cohort, then prepare a targeted Frank AI Researcher study and choose where to place the interview link or widget.

[Open workflow](./frank-to-posthog/index.html) | [Markdown](./frank-to-posthog/index.md) | [Workflow JSON](./frank-to-posthog/workflow.json)

## How these workflows run

Each page includes a prompt you can copy into your AI client and a sequence of tool calls. You start the workflow, and your AI client asks for approval before writing or sharing data. Connect to Frank at `https://api.hifrank.ai/mcp`.

## About Frank AI Researcher

Frank, the AI researcher by Prelaunch ([hifrank.ai](https://www.hifrank.ai/)) runs voice interviews, with optional participant video. Frank supports 50+ languages, with no interview length limit. Works with ChatGPT, Claude, Grok and Muse.

Today you bring your own customers or participants. Managed participant recruitment is coming soon.

Free plan available ($0/mo). Paid plans: Starter $59/mo, Growth $199/mo, Business $375/mo. See [Frank pricing](https://hifrank.ai/pricing). Security and privacy: SOC 2 Type II and GDPR. See the [trust and security page](https://nar-vardanyan.github.io/frank-mcp/trust/).
