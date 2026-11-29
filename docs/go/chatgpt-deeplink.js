/*
  "Run it in ChatGPT" button for the free Frank AI Researcher tools.
  At click time it reads the tool's generated output, adds one line asking ChatGPT to use the
  Frank app to run it as an AI-moderated voice interview, and points the link at the UTM-tagged
  redirect page go/chatgpt.html, which only ever redirects to https://chatgpt.com/?q=...

  Markup:
    <a data-chatgpt-run data-chatgpt-slug="tools-..." data-chatgpt-source="#guide"
       data-chatgpt-title="..." data-chatgpt-ask="..." data-chatgpt-exclude=".cta"
       href="/frank-mcp/go/chatgpt.html?...">Run it in ChatGPT</a>
  Without JavaScript the static href (title plus the Frank line) still works.
*/
(function () {
  "use strict";
  var MAX_ENCODED = 2400; // encoded prompt length, keeps the full URL under about 2,600 characters
  var ASK = "Please use the Frank app to run this as an AI-moderated voice interview with my own customers. Create the study as a draft so I can review it before publishing.";
  var EMPTY_ASK = "Please use the Frank app to help me write a short customer interview guide and run it as an AI-moderated voice interview with my own customers. Create the study as a draft so I can review it before publishing.";
  var NOTE = "(Guide shortened to fit the link.)";
  var script = document.currentScript;
  var GO = new URL("chatgpt.html", (script && script.src) || "https://nar-vardanyan.github.io/frank-mcp/go/chatgpt-deeplink.js").href;

  function enc(s) { return encodeURIComponent(s); }

  function cleanLines(text) {
    var out = [];
    String(text || "").replace(/\r/g, "").split("\n").forEach(function (line) {
      line = line.replace(/[ \t\u00a0]+/g, " ").replace(/\s+$/, "");
      line = line.replace(/^\s+/, "");
      if (line === "" && (out.length === 0 || out[out.length - 1] === "")) return;
      out.push(line);
    });
    while (out.length && out[out.length - 1] === "") out.pop();
    return out;
  }

  function buildPrompt(title, body, ask) {
    var head = title ? title + "\n\n" : "";
    var tail = "\n\n" + (ask || ASK);
    var lines = cleanLines(body);
    if (!lines.length) tail = "\n\n" + EMPTY_ASK;
    var full = head + lines.join("\n") + tail;
    if (!lines.length) full = head.replace(/\n+$/, "") + tail;
    if (enc(full).length <= MAX_ENCODED) return full;
    while (lines.length && enc(head + lines.join("\n") + "\n" + NOTE + tail).length > MAX_ENCODED) lines.pop();
    // do not end on an empty line or a dangling heading such as "Tips"
    while (lines.length && !/[.?!:)"\u201d]$/.test(lines[lines.length - 1])) lines.pop();
    if (lines.length) return head + lines.join("\n") + "\n" + NOTE + tail;
    var t = (title || "").slice(0, 200);
    return (t ? t + "\n\n" : "") + (ask || ASK);
  }

  function visibleText(el, exclude) {
    var clone = el.cloneNode(true);
    clone.removeAttribute("id");
    clone.removeAttribute("aria-live");
    var drop = "button, script, style, noscript, [hidden], [data-chatgpt-run]" + (exclude ? ", " + exclude : "");
    Array.prototype.forEach.call(clone.querySelectorAll(drop), function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
    Array.prototype.forEach.call(clone.querySelectorAll("[id]"), function (n) { n.removeAttribute("id"); });
    // keep list numbering and bullets, which innerText drops
    Array.prototype.forEach.call(clone.querySelectorAll("li"), function (li) {
      var list = li.parentNode, mark = "- ";
      if (list && list.nodeName === "OL") {
        var i = 0, n = list.firstElementChild;
        while (n) { if (n.nodeName === "LI") i++; if (n === li) break; n = n.nextElementSibling; }
        mark = ((parseInt(list.getAttribute("start"), 10) || 1) + i - 1) + ". ";
      }
      li.insertBefore(document.createTextNode(mark), li.firstChild);
    });
    var box = document.createElement("div");
    box.setAttribute("aria-hidden", "true");
    box.style.cssText = "position:absolute;left:-10000px;top:0;width:760px;";
    box.appendChild(clone);
    document.body.appendChild(box);
    var text = clone.innerText || clone.textContent || "";
    document.body.removeChild(box);
    return text;
  }

  function hrefFor(a) {
    var slug = a.getAttribute("data-chatgpt-slug") || "unknown";
    var sel = a.getAttribute("data-chatgpt-source");
    var el = sel ? document.querySelector(sel) : null;
    var body = el ? visibleText(el, a.getAttribute("data-chatgpt-exclude")) : "";
    var prompt = buildPrompt(a.getAttribute("data-chatgpt-title") || document.title, body, a.getAttribute("data-chatgpt-ask"));
    return GO + "?utm_source=github-pages&utm_medium=referral&utm_campaign=chatgpt-deeplink&utm_content=" + enc(slug) + "&q=" + enc(prompt);
  }

  function bind(a) {
    var update = function () { try { a.href = hrefFor(a); } catch (e) { /* keep the static href */ } };
    ["mousedown", "touchstart", "focus", "keydown", "click", "contextmenu"].forEach(function (ev) {
      a.addEventListener(ev, update, ev === "touchstart" ? { passive: true } : false);
    });
  }

  window.FrankChatGPT = { buildPrompt: buildPrompt, hrefFor: hrefFor, MAX_ENCODED: MAX_ENCODED };
  Array.prototype.forEach.call(document.querySelectorAll("a[data-chatgpt-run]"), bind);
})();
