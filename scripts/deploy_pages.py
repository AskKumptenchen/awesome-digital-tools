#!/usr/bin/env python3
"""Publish the Next.js static export to the `gh-pages` branch (the source GitHub Pages serves).

Builds `web/` with `NEXT_PUBLIC_BASE_PATH=/awesome-digital-tools` (the site is served from
https://zer-0ne.github.io/awesome-digital-tools/), then force-updates `gh-pages` with the contents
of `web/out/` at its root.

    python3 scripts/deploy_pages.py            # build + publish
    python3 scripts/deploy_pages.py --dry-run  # build, show what would be pushed

Requires git push access to origin and `npm` on PATH (the caller's own credentials; no token is
read or printed). The legacy Python-built `website/` directory is kept in the repository for
reference, but no longer what gets published.
"""
from __future__ import annotations

import argparse
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WEB = ROOT / "web"
OUT = WEB / "out"
NEXT_BASE = "/awesome-digital-tools"


def run(
    cmd: list[str], cwd: Path = ROOT, check: bool = True, env: dict[str, str] | None = None
) -> subprocess.CompletedProcess:
    return subprocess.run(cmd, cwd=str(cwd), check=check, capture_output=True, text=True, env=env)


def build() -> int:
    if not (WEB / "node_modules").exists():
        print("installing web dependencies…")
        run(["npm", "ci", "--no-audit", "--no-fund"], cwd=WEB)
    env = {**os.environ, "NEXT_PUBLIC_BASE_PATH": NEXT_BASE}
    r = run(["npm", "run", "build"], cwd=WEB, env=env)
    lines = (r.stdout or "").strip().splitlines()
    print(lines[-1] if lines else "next build")
    if not (OUT / "index.html").exists():
        print("build produced no web/out/index.html")
        return 2
    (OUT / ".nojekyll").write_text("", encoding="utf-8")
    if run(["git", "status", "--porcelain"]).stdout.strip():
        print("refusing to deploy: the build changed tracked files; commit them first")
        return 2
    return 0


def publish(dry_run: bool) -> int:
    tmp = Path(tempfile.mkdtemp(prefix="adt-gh-pages-"))
    try:
        shutil.copytree(OUT, tmp, dirs_exist_ok=True)
        (tmp / ".nojekyll").write_text("", encoding="utf-8")
        run(["git", "init", "-q"], cwd=tmp)
        run(["git", "checkout", "-q", "-b", "gh-pages"], cwd=tmp)
        ident = run(["git", "config", "user.name"]).stdout.strip()
        email = run(["git", "config", "user.email"]).stdout.strip()
        if not ident or not email:
            print("git user.name / user.email not configured")
            return 2
        run(["git", "config", "user.name", ident], cwd=tmp)
        run(["git", "config", "user.email", email], cwd=tmp)
        run(["git", "add", "-A"], cwd=tmp)
        run(["git", "commit", "-q", "-m", "deploy: Next.js site"], cwd=tmp)
        sha = run(["git", "rev-parse", "--short", "HEAD"], cwd=tmp).stdout.strip()
        head = run(["git", "rev-parse", "--short", "HEAD"]).stdout.strip()
        if dry_run:
            print(f"dry run: web/out at {head} would be force-pushed as {sha} -> gh-pages")
            return 0
        remote = run(["git", "remote", "get-url", "origin"]).stdout.strip()
        push = run(["git", "push", "--force", remote, "gh-pages"], cwd=tmp)
        print(f"published {sha} (from main {head}) to gh-pages")
        note = (push.stderr or "").strip().splitlines()
        if note:
            print(note[-1])
        return 0
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--dry-run", action="store_true", help="build only, do not push")
    ap.add_argument("--skip-build", action="store_true", help="publish web/out as it is")
    args = ap.parse_args(argv)

    if run(["git", "status", "--porcelain"]).stdout.strip():
        print("refusing to deploy: working tree is not clean:\n" + run(["git", "status", "--porcelain"]).stdout.strip()[:500])
        return 2
    if not args.skip_build:
        code = build()
        if code:
            return code
    if not (OUT / "index.html").exists():
        print("web/out is missing; run the build first")
        return 2
    return publish(args.dry_run)


if __name__ == "__main__":
    raise SystemExit(main())
