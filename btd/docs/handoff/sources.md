# Where everything is

## On their Mac (folder `~/Evolving-Brain`)
| What | Path |
|---|---|
| Hermes course (source) | `10 - Learning/Claude Club/Courses/Hermes Agent/` (Course Breakdown.md, Transcripts/01-24, Visual Guides/data/01-24.json, Miro/) |
| Hermes Field Study + outputs | `10 - Learning/Claude Club/Courses/Hermes Agent/Course Map/` (hermes-field-study.html, gaps, runbook, quiz, modules, troubleshooting.json, field-notes.md) |
| Earlier Hermes handoff | `10 - Learning/Claude Club/Courses/Hermes Agent/Handoff - Hermes install prep.md` |
| Lesson Lens PRDs (vault copy) | `9 - Operations/Meetings/Lesson Lens/` |
| All PRDs + PRD Board | `7 - Resources/Framework/PRDs/` (PRDs.md, PRD Board.html) |
| PRD Workflow kit (gold standard) | `7 - Resources/Framework/00 ★ PRD Workflow/` |
| Matt Pocock skills | `7 - Resources/Skills and Prompts/Skills/mattpocock-skills/` |
| Ruben Hassid packs (house style) | `7 - Resources/Skills and Prompts/Ruben How to AI - Ready/` |
| UX anti-patterns (avoid Dead Ends, Jargon Overload) | `0 - ★★ Framework/Design With Intent/Anti-patterns/` |
| Hermes course mockups (Codex) | `7 - Resources/Design References/Website Concept Library/Designs - Hermes Agent Course/` |

## GitHub (private)
- `SOURCE-OWNER/lesson-lens`: the tool. `docs/` PRDs, `tickets/any-course/`, `examples/hermes-course-map/`, `tools/clicktest.js`, `tools/tests/`, `build.py`, `SKILL.md`, this `docs/handoff/` folder.
- `SOURCE-OWNER/evolving-brain-vault`: `tools/lesson-lens/` (PRD copy and this handoff kit).

## Commands
- Build a course map: `python3 build.py coursemap <course folder>`
- Rebuild the Quick tool page after editing `src/`: `python3 build.py`
- Click test: `node tools/clicktest.js <page>`
