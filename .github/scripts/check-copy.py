#!/usr/bin/env python3
"""Check core discovery documentation for withdrawn product claims."""
from pathlib import Path
import re
import sys

root = Path(__file__).resolve().parents[2]
core = [
    "README.md", "server.json", "llms-install.md", "docs/llms.txt",
    "docs/llms-full.txt", "docs/facts.json", "docs/pricing.json",
    "docs/ai-instructions.md", "docs/trust.json", "docs/faq.md",
    "docs/faq.html", "docs/guides/buyer-questions.md",
]
files = [root / p for p in core]
files += [p for folder in ("plugins", "docs/help") for p in (root / folder).rglob("*")
          if p.is_file() and p.suffix in (".md", ".mdc", ".json", ".txt", ".html")]
patterns = [
    re.compile(r"\bno\s+" + "credit" + r"\s+card", re.I),
    re.compile(r"\b" + "60" + r"[\s-]*(?:minutes?|mins?)\b", re.I),
]
failed = False
for p in files:
    if not p.exists():
        continue
    for n, line in enumerate(p.read_text().splitlines(), 1):
        if any(pattern.search(line) for pattern in patterns):
            print(f"{p.relative_to(root)}:{n}: withdrawn product claim")
            failed = True
if failed:
    sys.exit(1)
print("Copy check passed.")
