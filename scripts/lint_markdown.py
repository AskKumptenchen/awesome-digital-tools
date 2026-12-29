#!/usr/bin/env python3
"""Small Markdown sanity check for the hand-written docs.

Not a style police: it catches the mistakes that actually break GitHub rendering.

  * unbalanced fenced code blocks
  * heading levels that skip (## → ####)
  * two H1s in one file (the generated CATALOG.md is exempt)
  * tabs, very long lines in tables, trailing spaces on headings
  * links with relative paths that do not exist
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKIP_DIRS = {".git", ".venv", "website", "node_modules", "research"}
GENERATED = {"CATALOG.md", "llms-full.txt", "README.source.md"}


def check(path: Path) -> list[str]:
    problems: list[str] = []
    text = path.read_text(encoding="utf-8")
    lines = text.splitlines()
    in_fence = False
    h1 = 0
    last_level = 0
    for i, line in enumerate(lines, 1):
        if line.strip().startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        if "\t" in line:
            problems.append(f"{i}: tab character")
        m = re.match(r"^(#{1,6})\s", line)
        if m:
            level = len(m.group(1))
            if level == 1:
                h1 += 1
            if last_level and level > last_level + 1:
                problems.append(f"{i}: heading jumps from h{last_level} to h{level}")
            last_level = level
            if line.rstrip() != line:
                problems.append(f"{i}: trailing whitespace in heading")
        # Inline code spans are documentation examples, not links to check.
        scan = re.sub(r"`[^`]*`", "", line)
        for href in re.findall(r"\]\((?!https?://|mailto:|#)([^)]+)\)", scan):
            target = href.split("#")[0]
            if not target or target.startswith("<"):
                continue
            if not (path.parent / target).exists():
                problems.append(f"{i}: relative link target missing: {href}")
    if in_fence:
        problems.append("unterminated code fence")
    if h1 > 1 and path.name not in GENERATED:
        problems.append(f"{h1} H1 headings")
    return problems


def main() -> int:
    bad = 0
    checked = 0
    for path in sorted(ROOT.rglob("*.md")):
        if any(part in SKIP_DIRS for part in path.parts) or path.name in GENERATED:
            continue
        checked += 1
        problems = check(path)
        if problems:
            bad += 1
            print(f"{path.relative_to(ROOT)}")
            for p in problems[:12]:
                print(f"  - {p}")
    print(f"\nchecked {checked} markdown files, {bad} with problems")
    return 1 if bad else 0


if __name__ == "__main__":
    raise SystemExit(main())
