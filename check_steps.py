"""Guard for Lesson Lens setup sections.
Fails if any '### Step N.' block is missing a required field, or if the
file contains anything that looks like a real Telegram bot token.
Usage: python3 check_steps.py lesson-lens.md
"""
import re, sys

REQUIRED = ["**App:**", "**Click path", "**What you should see:**",
            "**Watch out:**", "**If you don't see this:**", "send us a screenshot",
            "_Last verified:"]
TOKEN = re.compile(r"\b\d{6,12}:[A-Za-z0-9_-]{30,}\b")

text = open(sys.argv[1], encoding="utf-8").read()
fails = []
if "90-day re-check" not in text:
    fails.append("missing 90-day re-check note")
if TOKEN.search(text):
    fails.append("file contains something shaped like a real bot token")
steps = re.split(r"(?m)^### (?=Step \d+\.)", text)[1:]
if not steps:
    fails.append("no '### Step N.' headings found")
for i, block in enumerate(steps, 1):
    title = block.splitlines()[0]
    if not title.startswith(f"Step {i}."):
        fails.append(f"step numbering broken at '{title}'")
    for field in REQUIRED:
        if field not in block:
            fails.append(f"{title}: missing {field}")
verify = re.findall(r"\[VERIFY:[^\]]+\]", text)
print(f"steps={len(steps)} verify_items={len(verify)}")
if fails:
    print("FAIL"); [print(" -", f) for f in fails]; sys.exit(1)
print("PASS")
