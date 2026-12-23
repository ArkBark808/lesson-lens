"""Guard for MASTER-LIST.md (Gate 0 Smoke).

Usage: python3 check_master_list.py <claude-club-lessons folder>

Checks:
  1. Calls are numbered 1..N, oldest first, with one row per date (undated rows last).
  2. Every file and heading the list points to exists.
  3. No transcript is pointed to twice.
  4. Every call transcript in the folder is on the list: every workshop file, every
     dated call in the classroom videos, every linked Loom call, every community video of 30 minutes or more
     and every community video titled as a call, workshop, session or recording.
Exit code 1 on any failure.
"""
import re, sys, pathlib

root = pathlib.Path(sys.argv[1])
text = (root / "MASTER-LIST.md").read_text(encoding="utf-8")
fails = []
calls = text.split("## Calls", 1)[1].split("\n## ", 1)[0]
rows = [[c.strip() for c in l.strip("|").split(" | ")] for l in calls.splitlines() if re.match(r"\| \d+ \|", l)]
if [int(r[0].strip("| ")) for r in rows] != list(range(1, len(rows) + 1)):
    fails.append("row numbers are not 1..N")
dates = [r[1] for r in rows]
dated = [d for d in dates if d != "undated"]
if dated != sorted(dated) or dates[: len(dated)] != dated:
    fails.append("rows are not oldest first with undated last")
for d in {d for d in dated if dated.count(d) > 1}:
    fails.append(f"{d}: more than one row")

norm = lambda s: re.sub(r"\s+", " ", s).strip()
pointers = []
for r in rows:
    for cell in r[4:6]:
        for part in cell.split("; "):
            m = re.match(r"`([^`]+)`(?: → (.+))?$", part.strip())
            if m: pointers.append((m.group(1), norm(m.group(2) or "")))
for p in {p for p in pointers if pointers.count(p) > 1}:
    fails.append(f"{p[0]} {p[1]}: listed twice")
heads = {}
for f in {f for f, _ in pointers}:
    if not (root / f).exists(): fails.append(f"{f}: missing"); continue
    heads[f] = {norm(h) for h in re.findall(r"^#{2,3} (.+)$", (root / f).read_text(encoding="utf-8"), re.M)}
for f, h in pointers:
    if h and f in heads and h not in heads[f]: fails.append(f"{f}: no heading '{h}'")

need = [(f"classroom/transcripts/{p.name}", "") for p in (root / "classroom/transcripts").glob("workshop-*.md")]
f = "classroom/transcripts/skool-lesson-videos.md"
need += [(f, norm(h)) for h in re.findall(r"^### (\w{3} \d+, 20\d\d .+)$", (root / f).read_text(encoding="utf-8"), re.M)]
for p in (root / "community").glob("community-videos-*.md"):
    for s in re.split(r"^## ", p.read_text(encoding="utf-8"), flags=re.M)[1:]:
        title = norm(s.split("\n", 1)[0])
        mins = max([int(x) for x in re.findall(r"^\*\*Video \d+\*\* \((\d+) min\)", s, re.M)] or [0])
        if mins >= 30 or re.search(r"\b(call|workshop|session|recording)\b", title, re.I):
            need.append((f"community/{p.name}", title))
p = root / "community/community-linked-videos.md"
if p.exists():
    loom = p.read_text(encoding="utf-8").split("## YouTube videos")[0]
    for h in re.findall(r"^### (.+)$", loom, re.M):
        if re.search(r"\b(call|workshop|session|recording)\b", h, re.I): need.append((f"community/{p.name}", norm(h)))
for n in need:
    if n not in pointers: fails.append(f"not on the list: {n[0]} {n[1]}")
print(f"rows={len(rows)} transcripts_listed={len(pointers)} call_transcripts_found={len(need)}")
if fails:
    print("FAIL"); [print(" -", x) for x in sorted(fails)]; sys.exit(1)
print("PASS")
