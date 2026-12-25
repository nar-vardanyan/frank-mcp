# Roast and run interviews: skill pack

A portable skill that teaches an AI agent to roast draft customer interview questions with a 6-rule rubric, rewrite weak ones as open questions about recent past behavior, and set up a draft voice interview study with Frank, the AI researcher by Prelaunch.

| File | What it is |
| --- | --- |
| `SKILL.md` | Agent skill for Claude Code, Claude, and other agents that read `SKILL.md` folders. |
| `cursor-rule-frank-interviews.mdc` | Drop-in Cursor rule. |
| `README.md` | This file. |

## Install in 30 seconds

### Claude Code

Copy the skill folder into your project or your user skills folder:

```bash
mkdir -p .claude/skills/roast-and-run-interviews
cp SKILL.md .claude/skills/roast-and-run-interviews/SKILL.md
```

Then ask Claude Code: "Roast these interview questions: ..."

### Claude (desktop or web)

1. Zip the folder so the zip contains `roast-and-run-interviews/SKILL.md`.
2. In Claude, open Settings, then Capabilities (Skills), and upload the zip.
3. Turn the skill on, then paste your interview questions.

### Cursor

Copy the rule into your project:

```bash
mkdir -p .cursor/rules
cp cursor-rule-frank-interviews.mdc .cursor/rules/frank-interviews.mdc
```

In Cursor chat, mention the rule or ask it to roast your interview questions.

## Connect Frank (optional, for creating the study)

The roast and rewrite steps work without any connection. To create the study, add the Frank remote MCP server:

```json
{
  "mcpServers": {
    "frank": {
      "url": "https://api.hifrank.ai/mcp"
    }
  }
}
```

Sign in with OAuth when your client asks. The skill creates studies as drafts and publishes only after you explicitly say yes.

## About Frank

Frank, the AI researcher by Prelaunch (https://hifrank.ai) runs voice interviews, with optional participant video, in 50+ languages. Free plan available. Works with ChatGPT, Claude, Grok and Muse. Participant recruitment is coming soon (today you bring your own customers or participants).
