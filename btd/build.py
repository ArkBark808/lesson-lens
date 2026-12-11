"""Build Lesson Lens pages from the files in src/."""
from pathlib import Path
import json
import re
import sys

here = Path(__file__).parent

def build_index():
    page = (here / "src/template.html").read_text()
    parts = {
        "{{ENGINE}}": (here / "src/engine.js").read_text(),
        "{{QUICK}}": (here / "src/quick.js").read_text(),
        "{{CLAUDE}}": (here / "src/claude.js").read_text(),
        "{{SAMPLE}}": (here / "samples/claude-club-2026-09-21.txt").read_text(),
    }
    for k, v in parts.items():
        assert "</script" not in v.lower(), k
        page = page.replace(k, v)
    (here / "index.html").write_text(page)
    print("wrote index.html", len(page), "bytes")

def captions_from_transcript(path):
    text = path.read_text(errors="replace")
    chunks = []
    matches = list(re.finditer(r"\[(\d{1,2}:\d{2}:\d{2})\]", text))
    for i, match in enumerate(matches):
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        caption = re.sub(r"\s+", " ", text[match.end():end]).strip()
        if caption:
            chunks.append([match.group(1), caption])
    return chunks

def embedded_transcripts(path):
    """Read the transcript payload from a previous self-contained map page."""
    text = path.read_text(errors="replace")
    marker = "const TRANSCRIPTS="
    if marker not in text:
        return {}
    start = text.index(marker) + len(marker)
    value, _ = json.JSONDecoder().raw_decode(text[start:].lstrip())
    return value

def starter_map(course):
    transcript_dir = course / "Transcripts"
    sessions = []
    transcripts = {}
    for i, path in enumerate(sorted(transcript_dir.glob("*.md")), 1):
        sid = f"s{i:02d}"
        captions = captions_from_transcript(path)
        transcripts[sid] = captions
        title = re.sub(r"^\d+\s*[-_. ]*", "", path.stem).replace("_", " ")
        sessions.append({"id": sid, "number": i, "title": title or path.stem,
                         "source": path.name,
                         "summary": "Transcript imported; review and add skills, steps, and course defaults.",
                         "timestamp": captions[0][0] if captions else "00:00:00",
                         "connectedTo": []})
    if not sessions:
        raise SystemExit(f"No Transcripts/*.md files found in {course}")
    cues = []
    cue_re = re.compile(r"\b(?:you can see|as you can see|notice how|here we have|this is what)\b", re.I)
    for session in sessions:
        for timestamp, caption in transcripts[session["id"]]:
            if cue_re.search(caption):
                cues.append({"id": f"diagram-{session['id']}-{len(cues)+1}",
                             "title": "Possible teaching diagram",
                             "description": caption[:260], "session": session["id"],
                             "timestamp": timestamp, "source": session["source"],
                             "confidence": "low", "diagram": {"nodes": [
                                 {"id": "cue", "label": "Possible on-screen visual · verify against video"}], "edges": []}})
    return {"data": {"title": f"{course.name} Course Map", "sessions": sessions,
                      "skills": [], "steps": [], "defaults": [], "diagrams": cues,
                      "gaps": [], "sources": {"transcripts": "Transcripts/*.md",
                      "visual_guides": "data/*.json (optional)"}}, "transcripts": transcripts}

def build_coursemap(course_arg, output=None):
    course = Path(course_arg).expanduser().resolve()
    if not course.is_dir():
        raise SystemExit(f"Course folder not found: {course}")
    map_path = course / "course-map.json"
    if map_path.exists():
        loaded = json.loads(map_path.read_text())
        data = loaded.get("data", loaded)
        transcripts = loaded.get("transcripts", {})
    else:
        generated = starter_map(course)
        data, transcripts = generated["data"], generated["transcripts"]
    merge_visual_data(course, data)
    trouble_path = next((p for p in (course / "troubleshooting.json", course / "Course Map" / "troubleshooting.json") if p.exists()), None)
    if trouble_path:
        data["troubleshooting"] = json.loads(trouble_path.read_text())
    # Fill missing embedded captions from Transcripts/*.md. Explicit embedded proof wins.
    session_ids = {s["id"]: s for s in data.get("sessions", [])}
    for i, path in enumerate(sorted((course / "Transcripts").glob("*.md")) if (course / "Transcripts").exists() else [], 1):
        sid = f"s{i:02d}"
        if sid in session_ids and sid not in transcripts:
            transcripts[sid] = captions_from_transcript(path)
    if not transcripts:
        # Supports a map-only course folder that already contains a self-contained
        # page with caption proof, as the checked-in Hermes example does.
        existing = course / "hermes-course-map.html"
        if existing.exists():
            transcripts = embedded_transcripts(existing)
    html = render_coursemap(data, transcripts)
    out = Path(output).expanduser().resolve() if output else course / "Course Map" / "course-map.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html)
    print(f"wrote {out} ({len(html)} bytes)")

def merge_visual_data(course, data):
    """Accept the usual Visual Guides catalog arrays from course/data/*.json."""
    catalog_keys = ("skills", "steps", "defaults", "diagrams", "gaps")
    for path in sorted((course / "data").glob("*.json")) if (course / "data").is_dir() else []:
        source = json.loads(path.read_text())
        if isinstance(source, list):
            source = {"diagrams": source}
        if not isinstance(source, dict):
            continue
        for key in catalog_keys:
            values = source.get(key, [])
            if isinstance(values, list):
                target = data.setdefault(key, [])
                present = {x.get("id") for x in target if isinstance(x, dict)}
                for item in values:
                    if isinstance(item, dict) and item.get("id") not in present:
                        target.append(item)
                        present.add(item.get("id"))

def render_coursemap(data, transcripts):
    example = (here / "examples/hermes-course-map/hermes-course-map.html").read_text()
    marker = "const DATA="
    start = example.index(marker)
    end = example.index("const all=", start)
    shell = example[:start]
    renderer = (here / "src/coursemap.js").read_text()
    safe = lambda obj: json.dumps(obj, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return shell + "const DATA=" + safe(data) + ";const TRANSCRIPTS=" + safe(transcripts) + ";\n" + renderer

SLOT = re.compile(r"\{\{slot:([\w.-]+)\}\}")

def fieldstudy_slots(course):
    """Read every slot of a course folder: strings.json plus one file per big slot."""
    cfg = json.loads((course / "course.json").read_text())
    folder = course / cfg["fieldStudy"]["slots"]
    slots = json.loads((folder / "strings.json").read_text())
    for path in sorted(folder.iterdir()):
        if path.name != "strings.json" and path.is_file() and path.suffix in (".js", ".html", ".txt"):
            if path.stem in slots:
                raise SystemExit(f"slot {path.stem} is defined twice")
            slots[path.stem] = path.read_text()
    return cfg, slots

def render_fieldstudy(course):
    course = Path(course).expanduser().resolve()
    cfg, slots = fieldstudy_slots(course)
    engine = (here / "engine/field-study/page.html").read_text()
    used = SLOT.findall(engine)
    missing = sorted(set(used) - set(slots))
    unused = sorted(set(slots) - set(used))
    if missing or unused:
        raise SystemExit(f"slot mismatch: missing {missing}, unused {unused}")
    return cfg, SLOT.sub(lambda m: slots[m.group(1)], engine)

def build_fieldstudy(course_arg, output=None):
    course = Path(course_arg).expanduser().resolve()
    cfg, html = render_fieldstudy(course)
    out = Path(output).expanduser().resolve() if output else (course / cfg["fieldStudy"]["output"]).resolve()
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html)
    print(f"wrote {out} ({len(html)} bytes)")

if __name__ == "__main__" and len(sys.argv) > 1 and sys.argv[1] == "fieldstudy":
    if len(sys.argv) not in (3, 5) or (len(sys.argv) == 5 and sys.argv[3] != "--output"):
        raise SystemExit("usage: python3 build.py fieldstudy <course-folder> [--output <html-path>]")
    build_fieldstudy(sys.argv[2], sys.argv[4] if len(sys.argv) == 5 else None)
elif __name__ == "__main__" and len(sys.argv) > 1 and sys.argv[1] == "coursemap":
    if len(sys.argv) not in (3, 5) or (len(sys.argv) == 5 and sys.argv[3] != "--output"):
        raise SystemExit("usage: python3 build.py coursemap <course-folder> [--output <html-path>]")
    build_coursemap(sys.argv[2], sys.argv[4] if len(sys.argv) == 5 else None)
elif __name__ == "__main__":
    build_index()
