/*
 * roast-engine.js
 * Deterministic, rule-based "roast" for customer interview questions.
 * Works in the browser (window.RoastEngine) and in Node (require / import via createRequire).
 * No network, no model calls, no dependencies. Same input always gives the same output.
 *
 * Rubric (6 anti-patterns):
 *   1. leading        Leading or confirmation-bias phrasing
 *   2. hypothetical   Future hypotheticals (Mom Test violations)
 *   3. closed         Closed yes/no questions
 *   4. double         Double-barreled questions
 *   5. jargon         Jargon, internal feature names, pitch in disguise
 *   6. vague          Vague or abstract prompts without a past-behavior anchor
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.RoastEngine = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var MAX_QUESTIONS = 10;

  var RULES = {
    leading: {
      id: "leading",
      label: "Leading or confirmation bias",
      severity: "high",
      penalty: 35,
      roast: "This question tells the person which answer you hope to hear, so most people will politely agree. Agreement is not evidence."
    },
    hypothetical: {
      id: "hypothetical",
      label: "Future hypothetical (Mom Test)",
      severity: "high",
      penalty: 35,
      roast: "People are bad at predicting their own future behavior, and saying yes to a hypothetical costs them nothing. Ask what they actually did instead."
    },
    closed: {
      id: "closed",
      label: "Closed yes/no question",
      severity: "medium",
      penalty: 20,
      roast: "A yes/no question ends the story before it starts. You get one word where you needed the sequence of events."
    },
    double: {
      id: "double",
      label: "Double-barreled question",
      severity: "medium",
      penalty: 20,
      roast: "This asks more than one thing at once, so you cannot tell which part the answer refers to, and the person will usually pick the easy part."
    },
    jargon: {
      id: "jargon",
      label: "Jargon or pitch in disguise",
      severity: "medium",
      penalty: 20,
      roast: "This uses your internal language or sells the product inside the question. Participants answer the pitch, not their own experience."
    },
    vague: {
      id: "vague",
      label: "Vague, no past-behavior anchor",
      severity: "medium",
      penalty: 15,
      roast: "This invites a general opinion. General opinions drift toward what sounds reasonable, while a specific recent episode gives you facts."
    }
  };

  var RULE_ORDER = ["leading", "hypothetical", "closed", "double", "jargon", "vague"];

  // Each pattern: [regex, short description of the match shown in the UI]
  var PATTERNS = {
    leading: [
      [/\bdon'?t you (think|agree|feel)\b/i, "don't you think"],
      [/\bwouldn'?t (it be|you agree|you say|you like)\b/i, "wouldn't it be"],
      [/\bhow much do you (love|like|enjoy|value)\b/i, "how much do you love"],
      [/\b(isn'?t|aren'?t|wasn'?t|weren'?t) (it|this|that|they|our|the)\b/i, "isn't it"],
      [/\bdo you agree\b/i, "do you agree"],
      [/\b(surely|obviously|clearly)\b/i, "surely / obviously"],
      [/\b(easier|better|faster|simpler|smoother)\b/i, "easier / better / faster"],
      [/\bwould you say (it|this|that|our)\b/i, "would you say"],
      [/\bright\?\s*$/i, "..., right?"]
    ],
    hypothetical: [
      [/\bwould you (buy|pay|use|try|switch|recommend|subscribe|upgrade|sign up|consider|be willing|be interested|come back|return|choose|want)\b/i, "would you buy / pay / use"],
      [/\bif we (built|build|added|add|made|make|offered|offer|launched|launch|created|create|had|gave|give)\b/i, "if we built"],
      [/\bwill you (buy|pay|use|try|switch|recommend)\b/i, "will you"],
      [/\bwould (it|this|that) (be|help|make)\b/i, "would this be"],
      [/\bhow much would you (pay|spend)\b/i, "how much would you pay"],
      [/\bin the future\b/i, "in the future"],
      [/\bdo you think you (would|will|might)\b/i, "do you think you would"],
      [/\bwould you\b/i, "would you"],
      [/\bimagine (if|that|you)\b/i, "imagine if"]
    ],
    closed: [
      [/^(do|does|did|are|is|was|were|have|has|had|can|could|will|would|should)\s+(you|it|this|that|they|there|your|the|our|we|he|she)\b/i, "starts with do / are / did / is / have you"],
      [/^(do|does|did|are|is|was|were|have|has|can|could)\b/i, "starts with an auxiliary verb"]
    ],
    jargon: [
      [/\bour (ai[- ]powered|new|latest|smart|innovative)\b/i, "our AI-powered / our new"],
      [/\bai[- ]powered\b/i, "AI-powered"],
      [/\bworkflows?\b/i, "workflow"],
      [/\bsynerg(y|ies)\b/i, "synergy"],
      [/\bsolutions?\b/i, "solution"],
      [/\b(leverage|seamless(ly)?|cutting[- ]edge|best[- ]in[- ]class|robust|scalab(le|ility)|ecosystem|paradigm|value proposition|omnichannel|frictionless)\b/i, "business jargon"],
      [/\b(platform|dashboard|integration|feature|tool|product|app) (help|helps|improve|improves|make|makes|save|saves)\b/i, "product pitch"],
      [/\b(onboard(ing)? flow|ux|ui)\b/i, "internal product term"]
    ],
    vague: [
      [/\bwhat do you think (about|of)\b/i, "what do you think about"],
      [/\bin general\b/i, "in general"],
      [/\busually\b/i, "usually"],
      [/\bgenerally\b/i, "generally"],
      [/\bhow do you feel about\b/i, "how do you feel about"],
      [/\bwhat('?s| is) your opinion\b/i, "your opinion"],
      [/\bthoughts on\b/i, "thoughts on"],
      [/\bhow (important|satisfied|happy|likely)\b/i, "how important / satisfied"],
      [/\boverall\b/i, "overall"],
      [/\btypically\b/i, "typically"]
    ]
  };

  var PAST_ANCHOR = /\b(last time|most recent|recently|the last|walk me through|tell me about|describe|show me|when you (last|first)|yesterday|last (week|month|year)|before you|the day you|the moment)\b/i;

  var INTERROGATIVE = "(?:do|does|did|are|is|was|were|have|has|had|can|could|will|would|should|what|why|how|when|where|who|which|whether)";

  function normalize(q) {
    return String(q == null ? "" : q)
      .replace(/^\s*(?:\d{1,2}[\).:-]|[-*\u2022])\s*/, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function splitQuestions(text) {
    var raw = String(text == null ? "" : text).replace(/\r/g, "");
    var lines = raw.split("\n").map(normalize).filter(Boolean);
    // A single line holding several questions separated by "?" is split too.
    var out = [];
    lines.forEach(function (line) {
      var parts = line.match(/[^?]+\?/g);
      if (parts && parts.length > 1 && line.split("?").length - 1 === parts.length) {
        parts.forEach(function (p) { out.push(normalize(p)); });
      } else {
        out.push(line);
      }
    });
    return out;
  }

  function detectDouble(q) {
    var marks = (q.match(/\?/g) || []).length;
    if (marks > 1) return "more than one question mark";
    var re = new RegExp("\\b(and|or)\\b(?:\\s+(?:also|then))?\\s+" + INTERROGATIVE + "\\b", "i");
    var m = q.match(re);
    if (m) {
      // "and what" inside a single past-behavior prompt is still two asks.
      return '"' + m[0].trim() + '" joins two questions';
    }
    var re2 = /\b(and|or)\s+(why|how|what)\b/i;
    m = q.match(re2);
    if (m) return '"' + m[0].trim() + '" joins two questions';
    // Two distinct asks separated by a comma: "Was onboarding easy, was support helpful?"
    var re3 = new RegExp(",\\s*" + INTERROGATIVE + "\\b", "i");
    m = q.match(re3);
    if (m && /^(do|does|did|are|is|was|were|have|has|can|could|will|would)\b/i.test(q)) {
      return "two questions separated by a comma";
    }
    return null;
  }

  function detect(q) {
    var flags = [];
    RULE_ORDER.forEach(function (ruleId) {
      var hits = [];
      if (ruleId === "double") {
        var d = detectDouble(q);
        if (d) hits.push(d);
      } else {
        PATTERNS[ruleId].forEach(function (p) {
          var m = q.match(p[0]);
          if (m && hits.indexOf(p[1]) === -1) hits.push(p[1]);
        });
      }
      if (ruleId === "closed" && hits.length) {
        // Only closed when it is a yes/no form. "Did you..." is closed; keep it.
        hits = hits.slice(0, 1);
      }
      if (ruleId === "vague" && hits.length && PAST_ANCHOR.test(q)) {
        // A vague word inside a question that is anchored in a specific past episode is tolerated
        // only for "usually"/"typically"; opinion openers still count.
        hits = hits.filter(function (h) { return h !== "usually" && h !== "typically"; });
      }
      if (hits.length) {
        var r = RULES[ruleId];
        flags.push({ rule: r.id, label: r.label, severity: r.severity, penalty: r.penalty, matches: hits, roast: r.roast });
      }
    });
    return flags;
  }

  // Topic-aware rewrites anchored in recent past behavior.
  var TOPICS = [
    { id: "cancel", re: /\b(cancel+(ed|ing|ation)?|churn(ed)?|leav(e|ing)|left|quit|unsubscrib\w*|downgrad\w*|stop(ped)? using|switch(ed|ing)?)\b/i,
      rewrite: "Walk me through the day you decided to cancel. What happened in the days before that?" },
    { id: "comeback", re: /\b(come back|return|win (you )?back)\b/i,
      rewrite: "Tell me about what you started using instead after you left. How did you choose it?" },
    { id: "price", re: /\b(pric(e|es|ing)|pay|paid|cost|costs|expensive|cheap|plans?|packages?|packaging|tier|subscription fee|budget|annual|monthly)\b/i,
      rewrite: "Tell me about the last time you paid for a tool like this. How did you decide it was worth the cost?" },
    { id: "onboarding", re: /\b(onboard\w*|sign[- ]?up|signed up|setup|set up|getting started|first (day|week))\b/i,
      rewrite: "Walk me through the first time you set it up. Where did you get stuck, if anywhere?" },
    { id: "support", re: /\b(support|help desk|customer service|ticket)\b/i,
      rewrite: "Tell me about the last time you needed help with it. What did you do?" },
    { id: "feature", re: /\b(feature|dashboard|report|reports|alert|alerts|integration|integrations|notification|notifications|export|new)\b/i,
      rewrite: "Tell me about the last time you tried to get this job done. What did you use for it?" },
    { id: "recommend", re: /\b(recommend\w*|refer\w*|tell (your )?friends)\b/i,
      rewrite: "Tell me about the last time you recommended a tool to someone. What made you bring it up?" },
    { id: "buy", re: /\b(buy|bought|purchase\w*|choose|chose|decision)\b/i,
      rewrite: "Walk me through the last time you chose a product like this. What happened before you decided?" },
    { id: "use", re: /\b(use|using|used|usage)\b/i,
      rewrite: "Tell me about the last time you used it. What were you trying to get done?" }
  ];

  var GENERIC_REWRITE = "Tell me about the last time you dealt with this. What happened next?";

  function topicOf(q) {
    for (var i = 0; i < TOPICS.length; i++) {
      if (TOPICS[i].re.test(q)) return TOPICS[i];
    }
    return null;
  }

  function rewriteFor(q, flags) {
    if (!flags.length) return q;
    var t = topicOf(q);
    var rw = t ? t.rewrite : GENERIC_REWRITE;
    // The "feature" rewrite contains "and", which is fine in a statement of one episode,
    // but keep rewrites free of double-barreled joins to be safe.
    return rw;
  }

  function scoreQuestion(flags) {
    var s = 100;
    flags.forEach(function (f) { s -= f.penalty; });
    return Math.max(0, s);
  }

  function severityOf(flags, score) {
    if (!flags.length) return "Good";
    var high = flags.some(function (f) { return f.severity === "high"; });
    if (high || flags.length >= 2 || score < 60) return "High";
    return "Medium";
  }

  function roastOne(question, index) {
    var q = normalize(question);
    var flags = detect(q);
    var score = scoreQuestion(flags);
    var severity = severityOf(flags, score);
    var roast;
    if (!flags.length) {
      roast = PAST_ANCHOR.test(q)
        ? "Good. It asks about a real, specific past episode and leaves the answer open."
        : "No anti-pattern found. If you can, anchor it in a specific recent episode (\"the last time...\") to get concrete facts.";
    } else {
      roast = flags.map(function (f) { return f.roast; }).join(" ");
    }
    return {
      index: index,
      question: q,
      score: score,
      severity: severity,
      flags: flags,
      critical: flags.some(function (f) { return f.severity === "high"; }),
      roast: roast,
      rewrite: rewriteFor(q, flags)
    };
  }

  function gradeLabel(score) {
    if (score >= 90) return "Ready to run";
    if (score >= 75) return "Mostly good, small fixes";
    if (score >= 50) return "Needs work";
    return "Rewrite before you run it";
  }

  function roastGuide(input) {
    var list = Array.isArray(input) ? input.map(normalize).filter(Boolean) : splitQuestions(input);
    var truncated = list.length > MAX_QUESTIONS;
    list = list.slice(0, MAX_QUESTIONS);
    var results = list.map(roastOne);
    var overall = results.length
      ? Math.round(results.reduce(function (a, r) { return a + r.score; }, 0) / results.length)
      : 0;
    var counts = { High: 0, Medium: 0, Good: 0 };
    results.forEach(function (r) { counts[r.severity]++; });
    return {
      count: results.length,
      truncated: truncated,
      overallScore: overall,
      grade: gradeLabel(overall),
      counts: counts,
      criticalFlags: results.reduce(function (a, r) { return a + (r.critical ? 1 : 0); }, 0),
      questions: results
    };
  }

  function improvedGuideText(report) {
    var lines = ["Improved interview guide", ""];
    report.questions.forEach(function (r, i) {
      lines.push((i + 1) + ". " + r.rewrite);
    });
    lines.push("");
    lines.push("Follow-ups for thin answers: \"What happened next?\" \"What did you try?\" \"Who else was involved?\"");
    return lines.join("\n");
  }

  function frankPromptText(report, opts) {
    opts = opts || {};
    var topic = opts.topic || "customer interviews";
    var lines = [
      "Using the Frank MCP server (Frank, the AI researcher by Prelaunch) at https://api.hifrank.ai/mcp, turn this improved interview guide into a draft Frank voice interview study about " + topic + ".",
      "",
      "Improved interview guide:",
    ];
    report.questions.forEach(function (r, i) {
      lines.push((i + 1) + ". " + r.rewrite);
    });
    lines.push("");
    lines.push("Please:");
    lines.push("- Create the study as a draft only, with these questions in this order.");
    lines.push("- Keep every question open and anchored in recent past behavior. Do not add leading or hypothetical questions.");
    lines.push("- Show me the draft study and wait for my approval. Do not publish it until I say yes.");
    lines.push("- After it is published, give me the interviewer link so I can share it with customers I can already reach.");
    lines.push("");
    lines.push("If Frank is not connected yet, tell me how to add the remote MCP server https://api.hifrank.ai/mcp and sign in.");
    return lines.join("\n");
  }

  var PRESETS = {
    "saas-churn-exit": {
      label: "SaaS Churn Exit",
      questions: [
        "Don't you think our pricing was the main reason you left?",
        "Would you come back if we lowered the price?",
        "Did you cancel because of missing features?",
        "Was the onboarding easy and was support helpful?",
        "What do you think about our workflow in general?"
      ]
    },
    "new-feature-validation": {
      label: "New Feature Validation",
      questions: [
        "Would you use a dashboard that shows this?",
        "Wouldn't it be great if we built alerts for your team?",
        "Do you like our AI-powered solution?",
        "How much do you love the new feature?",
        "If we built this, would you pay for it?"
      ]
    },
    "pricing-packaging": {
      label: "Pricing & Packaging",
      questions: [
        "Would you pay $20 a month for this?",
        "Don't you think the pricing is fair?",
        "Is the annual plan better than the monthly plan?",
        "Would you buy the annual plan or the monthly plan?",
        "What do you think about our packaging usually?"
      ]
    }
  };

  return {
    VERSION: "1.0.0",
    MAX_QUESTIONS: MAX_QUESTIONS,
    RULES: RULES,
    RULE_ORDER: RULE_ORDER,
    PRESETS: PRESETS,
    normalize: normalize,
    splitQuestions: splitQuestions,
    roastQuestion: function (q) { return roastOne(q, 0); },
    roastGuide: roastGuide,
    improvedGuideText: improvedGuideText,
    frankPromptText: frankPromptText
  };
});
