# 01: Untangle Hermes from the Field Study engine

**GitHub issue:** #3 (https://github.com/SOURCE-OWNER/lesson-lens/issues/3)

**Status:** done (2026-12-11)

## What to build

Move everything Hermes-specific (steps, wording, pictures, troubleshooting data) into the Hermes course folder, and make the Field Study page build from a course folder with one command. Make the change easy before the other tickets build on it.

## Acceptance criteria

- [x] One command rebuilds the Hermes Field Study from its course folder
- [x] The rebuilt page matches today's hermes-field-study.html (clicktest 0 dead, all existing tool tests pass)
- [x] No Hermes names or steps left inside the shared engine

## Blocked by

None (can start immediately)

Source: docs/PRD-spin-through-any-course.md

## How it was done (2026-12-11, Claude, browser-only)

- Shared engine: `engine/field-study/page.html`, with `{{slot:name}}` markers where course content goes.
- Hermes course folder: `courses/hermes/` (`course.json`, `field-study/` slot files, `strings.json`). See its README.
- One command, run from `btd/`: `python3 build.py fieldstudy courses/hermes`
- Guard: `python3 tools/tests/fieldstudy.py` proves the rebuild is byte-identical to the shipped page and the engine holds none of the course's `courseWords`. Runs in CI.
- Split tool kept for the next course: `tools/split-field-study.py`.
- Known limits (independent review, 2026-12-11): the engine still assumes the page's shape (8 stages; stage 2 = model, stage 3 = chat apps) and keeps the model-routing widget, "Try model routing" tab and links to `runbook.html`. They hold no Hermes words but may not fit every course. Ticket 02 will show what else must move when a second course arrives.
