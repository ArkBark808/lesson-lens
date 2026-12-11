# Lesson Lens (dry run)

## Course map

Run `python3 build.py coursemap /path/to/course-folder`. Put timestamped caption files in `Transcripts/*.md`, optional Visual Guides JSON in `data/*.json`, and an optional `course-map.json` at the course root. The command writes a self-contained `Course Map/course-map.html`; without a course map, it creates a starter map from the transcripts and marks “you can see” style diagram cues as low confidence.

Paste any Loom summary, meeting transcript or video captions into one page and get a clickable visual lesson in the style of the approved Claude Club lesson (`workshops/claude-club/2026-09-21/lesson.html`).

**Open [`index.html`](index.html) in Chrome.** No install, no build step to use it.

## Example: Hermes course map

[`examples/hermes-course-map/`](examples/hermes-course-map/) is the current best Lesson Lens output: the whole 24-session Hermes course as one clickable map, plus a gap list, a personal Hermes runbook, a quiz, and fix lists from each review round. Build a map for any course with `python3 build.py coursemap <course folder>`. The Hermes Field Study itself is built from its course folder with `python3 build.py fieldstudy courses/hermes` (shared engine in `engine/field-study/`, guard `python3 tools/tests/fieldstudy.py`).

## How to use it

1. Paste the transcript or Loom summary into the box.
2. Press **Make my lesson** (or **Try it with the Claude Club sample**).
3. Click around, then press **Download lesson** to keep a single self-contained HTML file.

Tip: open `index.html#sample` to jump straight to the sample lesson.

## What you get

- **The big picture:** the parts stacked like floors, a bar chart of the ideas that tie the most topics together, a map of how the parts connect, and a donut of where the time went.
- **One section per part:** step-by-step flows for any process, big-number tiles for prices and percentages, green "Do this" and red "Watch out" lists, key points, who committed to what, and a "What to do" box.
- **Your next steps:** the learning path and who is doing what.
- **Everything is clickable:** boxes open an explanation with a Loom link at the right moment and "connected to" jumps; highlighted ideas light up every place they appear.

## Two ways to make it

| Mode | How | Good for |
|---|---|---|
| Quick (default) | Runs in the browser, rule-based, nothing leaves the computer | Loom summaries (headings with timestamps, bullets, action items) |
| Claude | Sends the transcript to Claude (`claude-opus-5-5`) with your API key, which is stored only in that browser | Raw transcripts, and richer teaching (better part names, explanations) |

## Files

- `index.html`: the page (generated, do not edit by hand)
- `src/engine.js`: draws the lesson from a lesson plan (also copied into every download)
- `src/quick.js`: Quick mode parser
- `src/claude.js`: Claude mode
- `src/template.html`: page layout and styles
- `samples/claude-club-2026-09-21.txt`: the Claude Club Loom summary used for the sample
- `SKILL.md`: the Claude skill
- `build.py`: run `python3 build.py` after editing anything in `src/` to rebuild `index.html`

## Known limits of the dry run

- Quick mode names each part after its biggest topic; Claude mode writes real lesson titles (like "Fast eyes, slow brain").
- Quick mode sorts sentences by key words, so a few land in the wrong list (for example "avoid manual repetition" shows as a warning).
- Claude mode has not been run end to end yet (no API key was available while building it).
