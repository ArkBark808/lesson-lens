"""Guard for ticket 01: the Field Study engine stays course-free and rebuilds are lossless.

Run from btd/: python3 tools/tests/fieldstudy.py
1. Each course in courses/ rebuilds into exactly the page it ships (byte for byte).
2. The shared engine contains none of any course's courseWords.
"""
import json, re, sys
from pathlib import Path
here = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(here))
import build  # noqa: E402

fails = []
engine = (here / "engine/field-study/page.html").read_text()
courses = sorted(p.parent for p in (here / "courses").glob("*/course.json"))
if not courses:
    fails.append("no courses found")
for course in courses:
    cfg, html = build.render_fieldstudy(course)
    shipped = (course / cfg["fieldStudy"]["output"]).resolve()
    if html != shipped.read_text():
        fails.append(f"{course.name}: rebuild differs from {shipped.name}; run python3 build.py fieldstudy courses/{course.name}")
    else:
        print(f"PASS {course.name}: rebuild matches {shipped.name}")
    for word in cfg.get("courseWords", []):
        for m in re.finditer("(?i)" + word, engine):
            fails.append(f"engine mentions {course.name} word {word!r}: ...{engine[max(0, m.start()-50):m.end()+30]}...")
if fails:
    print("FAIL\n" + "\n".join(fails[:40]))
    sys.exit(1)
print("PASS engine has no course words")
