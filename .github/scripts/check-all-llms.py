#!/usr/bin/env python3
"""Check all four public Frank llms files, crawler access, and linked URLs."""
import os
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlsplit

FILES = [
    "https://www.hifrank.ai/llms.txt",
    "https://www.hifrank.ai/llms-full.txt",
    "https://nar-vardanyan.github.io/frank-mcp/llms.txt",
    "https://nar-vardanyan.github.io/frank-mcp/llms-full.txt",
]
UA = "frank-mcp-llms-check/1.0 (+https://github.com/nar-vardanyan/frank-mcp)"
AUTH_OK_URLS = {"https://api.hifrank.ai/mcp"}
CRAWLERS = [
    "*", "Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "GPTBot",
    "Claude-SearchBot", "Claude-User", "ClaudeBot", "PerplexityBot",
    "Perplexity-User", "Google-Extended", "Meta-WebIndexer",
]


def fetch(url, follow=False, body=True):
    last = None
    for _ in range(2):
        with tempfile.TemporaryDirectory() as tmp:
            hp = Path(tmp) / "headers"
            bp = Path(tmp) / "body"
            cmd = [
                "curl", "-sS", "--max-time", "30", "-A", UA,
                "-D", str(hp), "-o", str(bp) if body else os.devnull,
                "-w", "%{http_code}\n%{url_effective}", url,
            ]
            if follow:
                cmd[1:1] = ["-L", "--max-redirs", "10"]
            p = subprocess.run(cmd, capture_output=True, text=True)
            out = p.stdout.splitlines()
            try:
                status = int(out[0])
            except (IndexError, ValueError):
                status = 0
            headers = {}
            if hp.exists():
                for line in hp.read_text(errors="replace").splitlines():
                    if line.startswith("HTTP/"):
                        headers = {}
                    elif ":" in line:
                        k, v = line.split(":", 1)
                        headers.setdefault(k.strip().lower(), []).append(v.strip())
            last = {
                "status": status,
                "headers": headers,
                "body": bp.read_bytes() if body and bp.exists() else b"",
                "final": out[1] if len(out) > 1 else url,
                "error": p.stderr.strip() if p.returncode else "",
            }
            if not p.returncode and status not in (0, 429, 500, 502, 503, 504):
                return last
    return last


def parse_robots(text):
    groups, agents, rules = [], [], []
    seen_rule = False
    for raw in text.splitlines():
        line = raw.split("#", 1)[0].strip()
        if ":" not in line:
            continue
        key, value = line.split(":", 1)
        key, value = key.strip().lower(), value.strip()
        if key == "user-agent":
            if seen_rule:
                groups.append((agents, rules))
                agents, rules, seen_rule = [], [], False
            agents.append(value.lower())
        elif key in ("allow", "disallow") and agents:
            seen_rule = True
            if value:
                rules.append((key == "allow", value))
    if agents:
        groups.append((agents, rules))
    return groups


def robots_allows(groups, url, crawler):
    crawler = crawler.lower()
    selected = [rules for agents, rules in groups if crawler in agents]
    if not selected:
        selected = [rules for agents, rules in groups if "*" in agents]
    parts = urlsplit(url)
    target = (parts.path or "/") + (("?" + parts.query) if parts.query else "")
    matches = []
    for rules in selected:
        for allow, pattern in rules:
            end = pattern.endswith("$")
            pat = pattern[:-1] if end else pattern
            regex = "^" + ".*".join(re.escape(x) for x in pat.split("*"))
            if end:
                regex += "$"
            if re.search(regex, target):
                matches.append((len(pat.replace("*", "")), allow))
    return max(matches)[1] if matches else True


def extract_links(text):
    links = set()
    for url in re.findall(r"""https?://[^][()<>"' \t\r\n]+""", text):
        url = url.rstrip(".,;:")
        if chr(96) in url:
            url = url.split(chr(96), 1)[0]
        url = url.split("#", 1)[0]
        if url:
            links.add(url)
    return links


def main():
    strict = os.environ.get("LLMS_EXPECT_FIXED", "false").lower() == "true"
    level = "error" if strict else "warning"
    problems, rows, links = [], [], set()
    origins = sorted({urlsplit(u).scheme + "://" + urlsplit(u).netloc for u in FILES})
    with ThreadPoolExecutor(max_workers=6) as pool:
        file_results = dict(zip(FILES, pool.map(fetch, FILES)))
        robot_results = dict(zip(origins, pool.map(lambda o: fetch(o + "/robots.txt", follow=True), origins)))

    for url in FILES:
        r = file_results[url]
        start = len(problems)
        status, headers = r["status"], r["headers"]
        if status != 200 or r["error"]:
            problems.append(f"{url}: expected HTTP 200, got {status} {r['error']}".strip())
        ctype = ", ".join(headers.get("content-type", []))
        if ctype.split(";", 1)[0].strip().lower() != "text/plain":
            problems.append(f"{url}: expected text/plain, got {ctype or 'no content type'}")
        robots_header = ", ".join(headers.get("x-robots-tag", []))
        if re.search(r"\b(noindex|none)\b", robots_header, re.I):
            problems.append(f"{url}: X-Robots-Tag blocks indexing: {robots_header}")

        origin = urlsplit(url).scheme + "://" + urlsplit(url).netloc
        rr = robot_results[origin]
        if rr["status"] != 200 or rr["error"]:
            problems.append(f"{origin}/robots.txt: expected HTTP 200, got {rr['status']} {rr['error']}".strip())
        else:
            groups = parse_robots(rr["body"].decode("utf-8", errors="replace"))
            blocked = [c for c in CRAWLERS if not robots_allows(groups, url, c)]
            if blocked:
                problems.append(f"{url}: blocked by robots.txt for {', '.join(blocked)}")

        try:
            text = r["body"].decode("utf-8-sig")
        except UnicodeDecodeError:
            problems.append(f"{url}: content is not valid UTF-8")
            text = r["body"].decode("utf-8", errors="replace")
        minimum = int(os.environ.get("MIN_LINES", "100")) if url == FILES[0] else 1
        count = len(text.splitlines())
        if status == 200 and count < minimum:
            problems.append(f"{url}: has {count} lines; expected at least {minimum}")
        found = extract_links(text) if status == 200 else set()
        links.update(found)
        state = "OK" if len(problems) == start else "FAIL"
        rows.append(f"| {url} | {status} | {ctype} | {len(found)} | {state} |")
        print(f"{state} {url}: HTTP {status}, {ctype}, {count} lines, {len(found)} links", flush=True)

    def check(link):
        r = fetch(link, follow=True, body=False)
        s = r["status"]
        ok = not r["error"] and (200 <= s < 300 or (s == 401 and link in AUTH_OK_URLS))
        return link, s, ok, r

    ordered = sorted(links)
    print(f"Checking {len(ordered)} unique links", flush=True)
    redirects = 0
    with ThreadPoolExecutor(max_workers=12) as pool:
        for link, status, ok, r in pool.map(check, ordered):
            if not ok:
                problems.append(f"broken link ({status}): {link} {r['error']}".strip())
                print(f"FAIL {status} {link}")
            elif r["final"] != link:
                redirects += 1
                print(f"ok   {status} {link} (redirected to {r['final']})")
            else:
                print(f"ok   {status} {link}")

    for p in problems:
        print(f"::{level}::{p}")
    mode = "strict" if strict else "pending"
    summary = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary:
        with open(summary, "a", encoding="utf-8") as f:
            f.write(f"## Frank llms files check ({mode} mode)\n\n")
            f.write("| File | Status | Content type | Links | Result |\n|---|---|---|---|---|\n")
            f.write("\n".join(rows) + "\n\n")
            f.write(f"- Unique links checked: {len(ordered)}\n- Redirected links: {redirects}\n- Problems: {len(problems)}\n")
            for p in problems:
                f.write(f"  - {p}\n")
            if problems and not strict:
                f.write("\nPending mode: reported as warnings, job passes. Set LLMS_EXPECT_FIXED=true to fail on problems.\n")
    if problems:
        print(f"llms check: {len(problems)} problems ({mode} mode)")
        return 1 if strict else 0
    print("All four llms files passed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
