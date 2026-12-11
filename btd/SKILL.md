---
name: lesson-lens
description: Turn a Loom summary, meeting transcript or video captions into a clickable visual lesson (diagrams, step flows, do and avoid lists, a map of connecting ideas, Loom timestamp links). Use when someone pastes a transcript and wants it taught visually, not as a timeline.
---

# Lesson Lens

Turns any transcript into one self-contained HTML lesson page that teaches the content.

## When to use

- Someone pastes a Loom summary, meeting transcript, course captions or video notes.
- They want to understand or teach it: processes, how ideas connect, what to do next.
- Not for: a who-spoke-when timeline (rejected format).

## How to run it

1. Open `index.html` in a browser (Chrome). No install.
2. Paste the transcript, press **Make my lesson**.
   - Quick mode: instant, in the browser, best with Loom summaries.
   - Claude mode: richer lesson from raw transcripts, needs a Claude API key.
3. Press **Download lesson** to save a single HTML file.

## As an agent (no browser)

1. Write a lesson plan JSON in the shape documented in `src/claude.js` (SYSTEM prompt): title, summary, thread, 3 to 6 chapters (parts) that build on each other, each with topics of `steps`, `number`, `do`, `avoid`, `fact` items, plus `todo`, `actions`, `next`.
2. Make the page: copy the CSS from `src/template.html` (`#lesson-css`) and `src/engine.js` into one HTML file and call `LessonEngine.render(plan, document.getElementById('out'))`, the same way the Download button does.
3. Open the result in the person's Chrome browser, never inside the Claude app.

## Lesson rules

- Teach, don't log: schematics, step flows, connections, takeaways.
- Every element is clickable: explanation drawer, Loom timestamp, "connected to" jumps.
- Use every fact from the transcript; never invent facts.
- Plain words, no jargon.

## Files

- `index.html`: the app (built by `python3 build.py` from `src/`)
- `src/engine.js`: draws a lesson from a plan
- `src/quick.js`: in-browser parser (Quick mode)
- `src/claude.js`: Claude mode and the lesson plan format
- `samples/`: example transcripts
