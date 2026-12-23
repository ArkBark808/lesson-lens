"""Guard for NotebookLM lesson sources (Gate 0 Smoke).

Usage: python3 check_sources.py <claude-club-lessons folder>

Checks:
  1. Every source file is listed in SOURCES.md, and every listed file exists.
  2. Every source has a header with title, series, type, source and built.
  3. Every source is under NotebookLM's 500,000-word limit.
  4. No notebook in SOURCES.md has more than 50 sources (free-plan limit).
  5. Nothing shaped like a token, key, email address or phone number.
Exit code 1 on any failure.
"""
import re, sys, pathlib
from collections import Counter

root = pathlib.Path(sys.argv[1])
# Reserved example domains (RFC 2606) are placeholders, not personal data.
EXAMPLE = re.compile(r"@(?:[\w-]+\.)*example\.(?:com|org|net)\b|@[\w.-]+\.(?:example|test|invalid)\b")
SKIP = {"SOURCES.md", "PRD-notebooklm-lessons.md", "README.md", "MASTER-LIST.md"}  # indexes and plans, not lessons
FIELDS = ["title:", "series:", "type:", "source:", "built:"]
SECRETS = {
    "telegram bot token": re.compile(r"\b\d{6,12}:[A-Za-z0-9_-]{30,}\b"),
    "api key": re.compile(r"\b(sk-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{20,}|xox[bap]-[A-Za-z0-9-]{10,}|AIza[0-9A-Za-z_-]{30,})"),
    "email address": re.compile(r"\b[\w.+-]+@[\w-]+\.[\w.]+\b"),
    "phone number": re.compile(r"(?<![\w/.:-])\+?\d{1,2}[ -]?\(?\d{3}\)?[ -]\d{3}[ -]\d{4}\b"),
}
fails = []
files = {str(p.relative_to(root)) for p in root.rglob("*.md") if p.name not in SKIP and not p.name.startswith("course-coverage-")}
index = (root / "SOURCES.md").read_text(encoding="utf-8") if (root / "SOURCES.md").exists() else ""
if not index:
    fails.append("SOURCES.md is missing")
rows = re.findall(r"^\|\s*`([^`]+)`\s*\|\s*([^|]+?)\s*\|", index, re.M)
listed = {f for f, _ in rows}
for f in sorted(files - listed): fails.append(f"{f}: not listed in SOURCES.md")
for f in sorted(listed - files): fails.append(f"{f}: listed in SOURCES.md but missing")
for nb, n in Counter(nb for _, nb in rows).items():
    if n > 50: fails.append(f"notebook '{nb}' has {n} sources (limit 50): split it")
for f in sorted(files):
    text = (root / f).read_text(encoding="utf-8")
    head = text.split("---", 2)[1] if text.startswith("---") else ""
    for k in FIELDS:
        if k not in head: fails.append(f"{f}: header missing {k}")
    words = len(text.split())
    if words >= 500_000: fails.append(f"{f}: {words} words (limit 500,000)")
    for name, rx in SECRETS.items():
        m = next((x for x in rx.finditer(text) if not (name == "email address" and EXAMPLE.search(x.group(0)))), None)
        if m: fails.append(f"{f}: looks like a {name}: {m.group(0)[:12]}...")
print(f"sources={len(files)} notebooks={len(set(nb for _, nb in rows))}")
if fails:
    print("FAIL"); [print(" -", x) for x in fails]; sys.exit(1)
print("PASS")
