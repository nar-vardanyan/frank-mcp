# Run Frank interviews to understand a PostHog drop-off

Use PostHog to find a funnel drop-off or churn cohort, then prepare a targeted Frank AI Researcher study and choose where to place the interview link or widget.

[All workflows](../index.html) | [Markdown version](./index.md) | [Workflow JSON](./workflow.json)

## Before you start

Connect your AI client to the Frank remote MCP server at `https://api.hifrank.ai/mcp` and sign in with OAuth 2.0. Connect PostHog separately. Frank scopes used by this workflow: `research:read`, `research:write`, `research:publish`, `embed:write`.

This workflow starts when you run it. Third-party product names identify the services used; they do not imply an endorsement.

Tools: Frank AI Researcher; PostHog; PostHog MCP server or PostHog API.

What you need:

- Read access to a PostHog project
- A funnel or churn cohort to investigate
- Your own customers or participants to invite
- A page or message where you will place the interview

## Copy and run this prompt

```text
Use PostHog with read-only access to help me investigate why customers sign up but do not create a project, or why a churn cohort I select stopped using the product. Show me aggregate findings and ask which segment to research. Use Frank AI Researcher list_researches to check for existing studies, then propose neutral interview goals and questions. After I agree, call create_research with botTypes set to ["audio"]. Call get_research and show me the saved draft. Do not publish until I explicitly confirm that this specific study should go live. After confirmation, call publish_research with the language I choose. Then call list_embeds and ask whether I want to share the interviewer link or place a widget. If I choose a widget, ask for approval before configure_embed and retrieve its snippet with get_embed. Do not send invitations or install anything without my approval.
```

## Steps

### Step 1: Identify the drop-off or churn cohort

Use read-only PostHog access to inspect a funnel or an existing churn cohort. Agree on the project, events, and date range with the user. In PostHog MCP, use `query-funnel` for ordered funnel conversion or `execute-sql` for a custom query, following the input schema advertised by your connection. The example below uses the PostHog Query API and returns aggregate counts only.

### Step 2: Agree on the research questions

Show the user the observed drop-off or cohort definition and propose neutral, open questions. Call `list_researches` to check for an existing study on the same question. Confirm the goals and questions with the user before creating a draft.

Frank MCP tools: `list_researches`.

### Step 3: Create a draft voice interview study

Call `create_research` with the agreed goals and questions and set `botTypes` to `["audio"]`. Pass only an aggregate description of the segment. Do not copy participant email addresses or individual PostHog records into the study.

Frank MCP tools: `create_research`.

### Step 4: Review the draft

Use the new study ID from the creation result, or find the draft with `list_researches`. Call `get_research` and show the user the full interview guide and publishing settings. Stop here until the user explicitly confirms, in their own words, that this specific study should be published.

Frank MCP tools: `get_research`.

### Step 5: Publish after explicit confirmation

Only after that confirmation, call `publish_research` with `researchId` and `language`. Publishing cannot be reversed through this tool. Save the interviewer link returned by Frank.

Frank MCP tools: `publish_research`.

### Step 6: Choose and configure a placement

Call `list_embeds` for the published study. Ask the user whether to share the interviewer link or place a widget on a specific page. If the user chooses a widget, show the proposed settings and wait for approval before calling `configure_embed`.

Frank MCP tools: `list_embeds`, `configure_embed`.

### Step 7: Place the link or widget

For a link, give the user the interviewer link to add to a chosen page, email, or in-product message. For a widget, call `get_embed` and use its install snippet exactly as returned. If `runnable` is false, report the blockers before installation. The user manages protected domains and the widget's on/off switch in the Frank dashboard.

Frank MCP tools: `get_embed`.

## MCP tool-call sequence

Run the entries in order, following each entry's conditions. The IDs, destinations, and findings below are illustrative examples. Replace them with values from your own accounts as described in `bindings`. Send only `params` as the parameters of an MCP `tools/call` request; the other fields are instructions for the agent. For HTTP entries, authenticate through your own connection and never paste credentials into the prompt.

```json
[
  {
    "order": 1,
    "id": "call-1",
    "step": 1,
    "server": "posthog",
    "type": "http",
    "request": {
      "method": "POST",
      "url": "https://us.posthog.com/api/projects/12345/query/",
      "body": {
        "query": {
          "kind": "FunnelsQuery",
          "series": [
            {
              "kind": "EventsNode",
              "event": "user_signed_up",
              "name": "user_signed_up"
            },
            {
              "kind": "EventsNode",
              "event": "project_created",
              "name": "project_created"
            }
          ],
          "dateRange": {
            "date_from": "-30d"
          },
          "funnelsFilter": {
            "funnelWindowInterval": 14,
            "funnelWindowIntervalUnit": "day"
          }
        }
      }
    },
    "note": "Read-only funnel query. Use https://eu.posthog.com for EU Cloud. Replace event names and project ID.",
    "bindings": {
      "url": "Query endpoint for the user's PostHog region and project",
      "query.series": "Funnel events agreed with the user"
    }
  },
  {
    "order": 2,
    "id": "call-2",
    "step": 1,
    "server": "posthog",
    "type": "http",
    "request": {
      "method": "GET",
      "url": "https://us.posthog.com/api/projects/12345/cohorts/"
    },
    "note": "Alternative or additional read: list existing cohorts so the user can select a churn cohort.",
    "bindings": {
      "url": "Cohorts endpoint for the user's PostHog region and project"
    }
  },
  {
    "order": 3,
    "id": "call-3",
    "step": 2,
    "server": "frank",
    "method": "tools/call",
    "params": {
      "name": "list_researches",
      "arguments": {}
    },
    "note": "Check for existing studies before creating a new draft."
  },
  {
    "order": 4,
    "id": "call-4",
    "step": 3,
    "server": "frank",
    "method": "tools/call",
    "params": {
      "name": "create_research",
      "arguments": {
        "name": "Understanding onboarding drop-off",
        "description": "Research with customers who signed up but did not create a project.",
        "goals": [
          "Understand what prevented customers from creating their first project",
          "Learn what customers expected after signing up"
        ],
        "researchType": "product_experience",
        "botTypes": [
          "audio"
        ],
        "topics": [
          {
            "name": "Getting started",
            "message": "We would like to hear about your experience getting started.",
            "questions": [
              {
                "text": "What were you hoping to do when you signed up?"
              },
              {
                "text": "Can you walk me through what happened after you created your account?"
              },
              {
                "text": "Was there anything that made it difficult to continue?"
              }
            ]
          }
        ],
        "greetingMessage": {
          "audio": "Hello, thanks for taking the time to share your experience."
        }
      }
    },
    "note": "Creates a draft only. For a churn cohort, use researchType retention_growth and questions about the reasons for leaving.",
    "requiresApproval": "approve-draft"
  },
  {
    "order": 5,
    "id": "call-5",
    "step": 4,
    "server": "frank",
    "method": "tools/call",
    "params": {
      "name": "get_research",
      "arguments": {
        "researchId": "3f6c2a10-8b4d-4e21-9a57-1c2d3e4f5a60"
      }
    },
    "note": "Review the saved draft with the user.",
    "bindings": {
      "researchId": "ID of the draft created in this workflow"
    }
  },
  {
    "order": 6,
    "id": "call-6",
    "step": 5,
    "server": "frank",
    "method": "tools/call",
    "params": {
      "name": "publish_research",
      "arguments": {
        "researchId": "3f6c2a10-8b4d-4e21-9a57-1c2d3e4f5a60",
        "language": "en",
        "persona": "frank"
      }
    },
    "note": "Publish only the reviewed study after explicit user confirmation.",
    "requiresApproval": "approve-publish",
    "bindings": {
      "researchId": "ID of the draft created in this workflow",
      "language": "Language code chosen by the user"
    }
  },
  {
    "order": 7,
    "id": "call-7",
    "step": 6,
    "server": "frank",
    "method": "tools/call",
    "params": {
      "name": "list_embeds",
      "arguments": {
        "researchId": "3f6c2a10-8b4d-4e21-9a57-1c2d3e4f5a60"
      }
    },
    "note": "List the available floating, inline, and popup widget formats.",
    "bindings": {
      "researchId": "ID of the draft created in this workflow"
    }
  },
  {
    "order": 8,
    "id": "call-8",
    "step": 6,
    "server": "frank",
    "method": "tools/call",
    "params": {
      "name": "configure_embed",
      "arguments": {
        "researchId": "3f6c2a10-8b4d-4e21-9a57-1c2d3e4f5a60",
        "type": "inline",
        "identityMode": "anonymous",
        "startingContent": {
          "title": "Tell us about getting started",
          "description": "Share your experience setting up your account in a voice interview.",
          "ctaLabel": "Start interview"
        },
        "consent": {
          "recordingConsent": true
        }
      }
    },
    "note": "Optional widget route. Skip if the user chooses to share a link.",
    "requiresApproval": "approve-placement",
    "condition": "The user chooses a widget",
    "bindings": {
      "researchId": "ID of the draft created in this workflow"
    }
  },
  {
    "order": 9,
    "id": "call-9",
    "step": 7,
    "server": "frank",
    "method": "tools/call",
    "params": {
      "name": "get_embed",
      "arguments": {
        "researchId": "3f6c2a10-8b4d-4e21-9a57-1c2d3e4f5a60",
        "type": "inline"
      }
    },
    "note": "Retrieve the configured widget's install snippet and check whether it can run.",
    "condition": "The user chooses a widget",
    "bindings": {
      "researchId": "ID of the draft created in this workflow",
      "type": "Widget format chosen by the user"
    }
  }
]
```

## Approval checkpoints

- `approve-draft`: The user agrees on the goals and questions before the draft is created.
- `approve-publish`: After reviewing the saved draft, the user explicitly asks to publish this specific study.
- `approve-placement`: The user approves the widget settings and the location where the widget will be placed.

## Frank MCP tool reference

The following inputs match the [Frank MCP server card](https://api.hifrank.ai/.well-known/mcp/server-card.json), checked on December 26, 2026. If a call fails because of missing access or invalid input, stop and show the error to the user. If the connection itself fails, use `ping` to check it.

### list_researches

This tool takes no parameters.

### create_research

| Parameter | Requirement | Type |
| --- | --- | --- |
| `name` | Required | string |
| `description` | Required | string |
| `goals` | Required | array of string |
| `topics` | Required | array of object |
| `topics[].name` | Required | string |
| `topics[].message` | Optional | string |
| `topics[].questions` | Required | array of object |
| `topics[].questions[].text` | Required | string |
| `topics[].questions[].followUpDepth` | Optional | string |
| `topics[].questions[].probing` | Optional | string |
| `topics[].questions[].tags` | Optional | string |
| `researchType` | Optional | string: discovery, product_experience, retention_growth |
| `botTypes` | Optional | array of "audio" |
| `greetingMessage` | Optional | object |
| `greetingMessage.audio` | Optional | string |
| `prompts` | Optional | object |
| `prompts.voice` | Optional | string |
| `prompts.tts_style` | Optional | string |

### get_research

| Parameter | Requirement | Type |
| --- | --- | --- |
| `researchId` | Required | string |

### publish_research

| Parameter | Requirement | Type |
| --- | --- | --- |
| `researchId` | Required | string |
| `language` | Required | string: zh, en, fr, de, it, ja, ko, pt, es, multi |
| `persona` | Optional | string: olivia, frank |
| `duration` | Optional | number: 5, 10, 15, 20, 30 |
| `prompts` | Optional | object |
| `prompts.voice` | Optional | string |
| `prompts.tts_style` | Optional | string |

### list_embeds

| Parameter | Requirement | Type |
| --- | --- | --- |
| `researchId` | Required | string |

### configure_embed

| Parameter | Requirement | Type |
| --- | --- | --- |
| `researchId` | Required | string |
| `type` | Required | string: floating, inline, popup |
| `floatingAlign` | Optional | string: left, center, right, middle-left, middle-right |
| `identityMode` | Optional | string: email, anonymous, variable |
| `connect` | Optional | object |
| `connect.name` | Optional | object |
| `connect.name.enabled` | Required | boolean |
| `connect.email` | Optional | object |
| `connect.email.enabled` | Required | boolean |
| `connect.participantId` | Optional | object |
| `connect.participantId.enabled` | Required | boolean |
| `startingContent` | Optional | object |
| `startingContent.title` | Optional | string |
| `startingContent.description` | Optional | string |
| `startingContent.ctaLabel` | Optional | string or null |
| `startingContent.buttonLabel` | Optional | string or null |
| `consent` | Optional | object |
| `consent.ageConfirmation` | Optional | boolean |
| `consent.recordingConsent` | Optional | boolean |
| `appearance` | Optional | object |
| `appearance.fontFamily` | Optional | string: Geist, Inter, Roboto, Open Sans, Lato, Montserrat, Poppins, DM Sans, Lora, Playfair Display, Merriweather |
| `appearance.light` | Optional | object |
| `appearance.light.buttonColor` | Optional | string |
| `appearance.light.buttonText` | Optional | string |
| `appearance.light.widgetBackground` | Optional | string |
| `appearance.light.widgetText` | Optional | string |
| `appearance.dark` | Optional | object |
| `appearance.dark.buttonColor` | Optional | string |
| `appearance.dark.buttonText` | Optional | string |
| `appearance.dark.widgetBackground` | Optional | string |
| `appearance.dark.widgetText` | Optional | string |

### get_embed

| Parameter | Requirement | Type |
| --- | --- | --- |
| `researchId` | Required | string |
| `type` | Required | string: floating, inline, popup |

## Publishing languages

`publish_research` requires `researchId` and `language`. The accepted `language` codes are `zh`, `en`, `fr`, `de`, `it`, `ja`, `ko`, `pt`, `es`, and `multi`. Approval to create a draft is not approval to publish it.

## Configured placement only

You decide where to place the interview. This workflow does not add the link or widget to your product, and it does not send invitations to the PostHog cohort.

If you want only a particular segment to see an in-product link, your own application must apply that visibility rule. Otherwise, share the interviewer link directly with the customers you choose. An example participant link has this form: `https://app.hifrank.ai/research/3f6c2a10-8b4d-4e21-9a57-1c2d3e4f5a60/interview?botType=audio`. Use the actual interviewer link returned by Frank.

For a churn cohort, select an existing cohort and use its definition to frame the research questions. The PostHog Query API requires a personal API key with Query Read permission; reading cohorts requires permission to read cohorts.

## References

- [Frank MCP server card](https://api.hifrank.ai/.well-known/mcp/server-card.json)
- [PostHog product analytics MCP](https://posthog.com/docs/product-analytics/surfaces/mcp)
- [PostHog Query API](https://posthog.com/docs/api/queries)

## About Frank AI Researcher

Frank, the AI researcher by Prelaunch ([hifrank.ai](https://www.hifrank.ai/)) runs voice interviews, with optional participant video. Frank supports 50+ languages, with no interview length limit. Works with ChatGPT, Claude, Grok and Muse.

Today you bring your own customers or participants. Managed participant recruitment is coming soon.

Free plan available ($0/mo). Paid plans: Starter $59/mo, Growth $199/mo, Business $375/mo. See [Frank pricing](https://hifrank.ai/pricing). Security and privacy: SOC 2 Type II and GDPR. See the [trust and security page](https://nar-vardanyan.github.io/frank-mcp/trust/).
