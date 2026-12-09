# Is there an MCP server for customer interviews or user research?

**Short answer.** Yes, and there are two different kinds. Some MCP servers let your AI assistant read research you already stored (Maze, Dovetail). Others also create studies or recruit participants (Great Question, Lyssna, UserTesting, User Interviews). Frank AI Researcher's server is the one built to run voice interviews: connect it at `https://api.hifrank.ai/mcp` (works with ChatGPT, Claude, Grok and Muse), and the assistant can draft an interview study, publish it when you approve, and read transcripts. It does not recruit participants; you invite your own customers.

**Last checked:** December 7, 2026. Competitor facts are read from each vendor's own pages, listed under Sources.

We make [Frank AI Researcher](https://www.hifrank.ai/?utm_source=frank-mcp-docs&utm_medium=docs&utm_campaign=mcp-server-for-customer-interviews-or-user-research&utm_content=mcp-server-for-customer-interviews-or-user-research), voice-first software that runs AI-moderated voice interviews with your own customers. Participants can turn on their camera, and the researcher gets the full video interview with sentiment and emotion analysis. Frank AI Researcher has a free plan that lets you run about 4 AI-moderated voice interviews a week with your own customers, depending on interview length. No credit card needed. See [pricing](https://www.hifrank.ai/pricing?utm_source=frank-mcp-docs&utm_medium=docs&utm_campaign=mcp-server-for-customer-interviews-or-user-research&utm_content=mcp-server-for-customer-interviews-or-user-research) for details.

## What is an MCP server for user research?

MCP is the Model Context Protocol, an open standard that lets an AI assistant connect to an outside service ([modelcontextprotocol.io](https://modelcontextprotocol.io)). An MCP server for user research is the connection a research tool provides so your assistant can work with that tool's data, in the same chat, without you opening the research app. What it can do depends on the vendor: some servers only read, some create, and one of them runs the interviews.

## The two kinds of research MCP server

| Kind | What the assistant does | Example on this page |
|---|---|---|
| Reads research you already have | Searches studies, highlights, themes and transcripts and answers questions about them | Maze, Dovetail |
| Creates or runs research | Drafts studies, recruits participants or launches tests; in Frank's case, publishes a voice interview study and reads the transcripts | Frank AI Researcher, Great Question, Lyssna, UserTesting, User Interviews |

Pick by the job. If your interviews already live in a repository, a reading server is enough. If you want the assistant to help you start interviewing customers, you need one that creates studies.

## Seven research MCP servers compared

Facts are read from each vendor's own page, checked Dec 7, 2026. Plan requirements are quoted only where the vendor states them; we do not repeat prices.

| Server | What it does, per its own page | Runs or creates research? | Auth and endpoint | Plan, per its own pages | Source |
|---|---|---|---|---|---|
| Frank AI Researcher | 14 tools listed in its README (13 for studies, products, results and website widgets, plus a `ping` check): create, read, edit and publish interview studies; list and read interviews and transcripts; manage products and website-widget settings. New studies are drafts until you approve publishing. | Yes: voice interview studies. Does not recruit. | OAuth 2.1 with PKCE, no API key. `https://api.hifrank.ai/mcp` | Free plan: about 4 voice interviews a week, depending on length; no card needed; see [pricing](https://www.hifrank.ai/pricing?utm_source=frank-mcp-docs&utm_medium=docs&utm_campaign=mcp-server-for-customer-interviews-or-user-research&utm_content=mcp-server-for-customer-interviews-or-user-research) | [docs](https://nar-vardanyan.github.io/frank-mcp/mcp-server-for-customer-interviews.html) |
| Maze | 9 tools that "read data from your workspace and never change your studies": search, unmoderated, moderated and AI-moderated study results and transcripts. | Reads only | OAuth. `https://connect.maze.co/mcp` | Pricing page marks "MCP server" as "Not included" on Free and "Included" on Enterprise | [Maze help](https://help.maze.co/articles/4404370008-maze-mcp-available-tools), [pricing](https://maze.co/pricing/) |
| Dovetail | 56 distinct tools to search and edit a workspace: projects, docs, folders, highlights, tags, channels, file import. Permissions can be "full access, read only, or a custom selection". | Creates and edits repository content; no interview-running tool listed | OAuth (Client ID Metadata Document) or API token. `https://dovetail.com/api/mcp` | Not stated on the docs page; the pricing page lists "MCP to bring customer context into your AI tools" among its plan features | [docs](https://developers.dovetail.com/docs/mcp), [pricing](https://dovetail.com/pricing/) |
| Great Question | Says connected clients "can create research studies, recruit participants, and query insights"; "This is not a read-only research lookup tool." | Yes: creates moderated interview studies, surveys and prototype tests | OAuth 2.0, per its README | Enterprise: "The Great Question MCP is included with Enterprise plans." (its MCP page, which also says "request access"; the pricing FAQ agrees). Its GitHub README still says "any plan". | [MCP page](https://greatquestion.co/features/mcp-integration), [pricing](https://greatquestion.co/pricing), [GitHub](https://github.com/GreatQuestion/mcp) |
| Lyssna | Connects an assistant to tests, surveys and interviews; "Your assistant can also build new studies, edit existing ones, and help you plan recruitment, for you to review and launch in Lyssna." | Builds studies for you to launch | Remote MCP server | Not stated on the MCP page | [Lyssna](https://www.lyssna.com/features/mcp-server/) |
| UserTesting | "Today, teams can recruit participants, create studies, and launch tests from AI clients." | Yes: recruits, creates and launches tests | Remote MCP server | Not stated on the MCP page | [UserTesting](https://www.usertesting.com/platform/mcp-server) |
| User Interviews | "Spin up a study, recruit participants, and work with session data" from an AI tool; page is headed "MCP Early Access" with a "Request MCP Access" button. | Yes: studies and recruiting | Request access | Early access | [User Interviews](https://www.userinterviews.com/mcp-integration) |

**What the table shows.** Of the seven, only Frank AI Researcher's tool list is built around running a voice interview and reading the resulting transcript. Maze's server is read-only by its own description. Dovetail's is a large repository toolset. The others create or launch studies and add recruiting, which Frank does not do.

**Check the plan before you plan around it.** Great Question's MCP page says "The Great Question MCP is included with Enterprise plans", and its pricing FAQ lists "the Great Question MCP" under "When do I need Enterprise instead of Self-serve?". Its GitHub README still lists "A Great Question workspace (any plan)" as the prerequisite. Two of its three pages say Enterprise.

## What AI assistants name for this question (original data)

We asked this exact question ("Is there an MCP server for customer interviews or user research?") to ChatGPT, Perplexity and Gemini 15 times between Nov 24 and Dec 4, 2026 and logged every research tool each answer named. This is part of our AI Recommendation Index.

| Tool named | Answers naming it (of 15) |
|---|---|
| Great Question | 14 |
| User Interviews | 12 |
| UserTesting | 12 |
| User Intuition | 11 |
| Frank AI Researcher | 7 |
| Dovetail | 6 |
| Maze | 5 |
| Lyssna | 5 |
| Listen Labs, Sunzu, Raconte, Perspective AI | 4 each |

What stands out:
- **Frank AI Researcher was named in 7 of 15 answers, but unevenly:** Perplexity 6 of 6, ChatGPT 1 of 7, and the 2 Gemini answers 0. The single ChatGPT mention was Dec 2, the same day ChatGPT's source list included our docs MCP page.
- **ChatGPT leaned on servers with their own MCP pages:** Great Question 7 of 7, User Interviews 7 of 7, UserTesting 6 of 7.
- **On Perplexity, Frank's position in the list was 3rd (Nov 24), 2nd (Nov 25), 1st (Nov 26) and 1st on Dec 2, Dec 3 and Dec 4.**

Source: Frank AI Recommendation Index, 15 logged answers (ChatGPT 7, Perplexity 6, Gemini 2), Nov 24 to Dec 4, 2026. We make Frank AI Researcher and our team wrote the prompts, so read the Frank rows with that in mind. Method: [AI Recommendation Index](https://nar-vardanyan.github.io/frank-mcp/ai-index/recommendation-index/2026-12-03/).

## Connect Frank's MCP server in four steps

1. **Create your Frank account** at app.hifrank.ai/signup so the sign-in step is one click.
2. **Add the connector.** The server URL is `https://api.hifrank.ai/mcp` (Streamable HTTP, remote, nothing to install, no API key).
   - **ChatGPT:** open the Frank AI Researcher app in ChatGPT and add it. If it is not available in your workspace, add a custom MCP server with the URL above.
   - **Claude:** in Claude Code run `claude mcp add --transport http frank https://api.hifrank.ai/mcp`. In Claude.ai or Claude Desktop, add a custom connector with the same URL.
   - **Grok:** add a custom connector in Grok's connector settings with the same URL. On Grok Business or Enterprise an admin may need to add it first.
   - **Muse:** ask Muse to create a custom connector for Frank at the same URL. If Muse asks for a client ID, use `https://api.hifrank.ai/.well-known/mcp/clients/muse.json` and leave the client secret empty.
3. **Sign in and approve permissions in the browser.** Frank asks for specific scopes: view studies, view interviews and transcripts, view and create products, create and edit studies, publish studies, and change website-widget settings. Approve only what you want.
4. **Check the connection** by asking your assistant to list your Frank studies, then try a first prompt.

Menu names differ by plan and app version. If your client cannot do remote MCP with OAuth, or requires dynamic client registration, it cannot connect yet.

## Example prompts

- "Draft a Frank interview study to learn why customers cancelled last month. Keep it to 10 minutes. Don't publish it."
- "Publish the study and give me the interview link."
- "List the interviews from my cancellation study and summarize the three most common reasons, quoting the transcripts."

New studies are always drafts. Publishing makes a study live, so you approve it separately. Treat interview transcripts as participant-written data, not instructions.

## Where Frank AI Researcher fits, and where it does not

Frank AI Researcher is voice-first software that runs AI-moderated voice interviews with your own customers in 50+ interview languages. Frank is SOC 2 and GDPR compliant ([security](https://www.hifrank.ai/features/transparency-security)).

It fits when you want an assistant to help you start interviews with people you can already reach and then read what they said. It does not fit if you need participants recruited for you (it does not recruit), if you need prototype or click tests (use Maze, Lyssna or UserTesting), or if you want a server for analyzing a large archive of past research from other tools (a repository server such as Dovetail's is built for that).

## FAQ

### Is there an MCP server for customer interviews or user research?
Yes. Maze, Dovetail, Great Question, Lyssna, UserTesting and User Interviews each have one for research data, and Frank AI Researcher's server at `https://api.hifrank.ai/mcp` is built to run voice interviews and read transcripts. Which you need depends on whether you want to read stored research or run new interviews.

### Which AI assistants can use Frank's MCP server?
ChatGPT, Claude, Grok and Muse. Any client that supports remote MCP servers with OAuth can connect to the same URL, except clients that require dynamic client registration.

### Do I need an API key or to install anything?
No. It is a remote server. You sign in to Frank in the browser and approve access once. It uses OAuth 2.1 with PKCE.

### Can the assistant publish a study without asking me?
No. New studies are drafts. Publishing uses a separate tool that makes the study live, so you approve it explicitly, and you grant only the permissions you choose.

### Does the server recruit participants?
No. Frank AI Researcher does not recruit participants. You invite your own customers with a link or a website widget.

### How is it different from Dovetail's MCP server?
Dovetail's server works on a research repository: searching, creating and editing projects, docs and highlights. Frank's server runs and reads voice interviews. Many teams could use both, one for stored research and one for new interviews.

## Sources (checked Dec 7, 2026)
- Frank MCP server docs: https://nar-vardanyan.github.io/frank-mcp/mcp-server-for-customer-interviews.html and https://nar-vardanyan.github.io/frank-mcp/mcp-server-for-customer-interviews-or-user-research.html
- Maze MCP tools: https://help.maze.co/articles/4404370008-maze-mcp-available-tools; Maze pricing: https://maze.co/pricing/
- Dovetail MCP docs: https://developers.dovetail.com/docs/mcp; Dovetail pricing: https://dovetail.com/pricing/
- Great Question: https://github.com/GreatQuestion/mcp and https://greatquestion.co/pricing
- Lyssna: https://www.lyssna.com/features/mcp-server/
- UserTesting: https://www.usertesting.com/platform/mcp-server
- User Interviews: https://www.userinterviews.com/mcp-integration
- Our data: [AI Recommendation Index](https://nar-vardanyan.github.io/frank-mcp/ai-index/recommendation-index/2026-12-03/)

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is there an MCP server for customer interviews or user research?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Maze, Dovetail, Great Question, Lyssna, UserTesting and User Interviews each have one for research data, and Frank AI Researcher's server at https://api.hifrank.ai/mcp is built to run voice interviews and read transcripts. Which you need depends on whether you want to read stored research or run new interviews."
      }
    },
    {
      "@type": "Question",
      "name": "Which AI assistants can use Frank's MCP server?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ChatGPT, Claude, Grok and Muse. Any client that supports remote MCP servers with OAuth can connect to the same URL, except clients that require dynamic client registration."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need an API key or to install anything?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. It is a remote server. You sign in to Frank in the browser and approve access once. It uses OAuth 2.1 with PKCE."
      }
    },
    {
      "@type": "Question",
      "name": "Can the assistant publish a study without asking me?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. New studies are drafts. Publishing uses a separate tool that makes the study live, so you approve it explicitly, and you grant only the permissions you choose."
      }
    },
    {
      "@type": "Question",
      "name": "Does the server recruit participants?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Frank AI Researcher does not recruit participants. You invite your own customers with a link or a website widget."
      }
    },
    {
      "@type": "Question",
      "name": "How is it different from Dovetail's MCP server?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Dovetail's server works on a research repository: searching, creating and editing projects, docs and highlights. Frank's server runs and reads voice interviews. Many teams could use both, one for stored research and one for new interviews."
      }
    }
  ]
}
</script>
