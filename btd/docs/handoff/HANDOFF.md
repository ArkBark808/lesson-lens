# Lesson Lens handoff (start here)

Written 2026-12-11 so a fresh Claude session can take over Lesson Lens with no other context.
Format: Matt Pocock's `handoff` skill (vault `7 - Resources/Skills and Prompts/Skills/mattpocock-skills/productivity/handoff/SKILL.md`): short summary, reference other artifacts by path instead of copying them, suggested skills, nothing sensitive.

> **2026-12-11:** browser-only now: Claude builds and checks in the cloud (see workflow.md). Ticket 01 is done: the Field Study builds from `courses/hermes/` with `python3 build.py fieldstudy courses/hermes`.

## Read these, in this order
1. This file.
2. [rules-for-owner.md](rules-for-owner.md): how the owner wants replies, visuals and actions. Break these and they notice at once.
3. [workflow.md](workflow.md): who builds, who checks, the release gate.
4. [open-items.md](open-items.md): what is unfinished, ranked.
5. [sources.md](sources.md): every path on their Mac, in the vault and in this repo.
6. [STARTER-PROMPT.md](STARTER-PROMPT.md): the paste-in prompt that points a new Claude here.

## What Lesson Lens is
A tool (and a Claude skill) that turns a video course or Loom transcript into a **Field Study**: a visual, click-deeper page that teaches the course, plus a runbook the learner follows to rebuild the real thing with their own hands, a troubleshooting map, a quiz and, later, a client kit to sell.
- Repo: `SOURCE-OWNER/lesson-lens` (private). Vault filing: `SOURCE-OWNER/evolving-brain-vault` `tools/lesson-lens/` and Mac `~/Evolving-Brain/9 - Operations/Meetings/Lesson Lens/`.
- the owner approved the name "Lesson Lens" and calls each course output "<Course> Field Study".

## The direction: 6 stages (from the PRD)
Full text: [docs/PRD-spin-through-any-course.md](../PRD-spin-through-any-course.md).
1. **Ingest** the course (transcripts, visual guides, Miro boards, video frames).
2. **Gap check**: what the course leaves out, fixed as reusable `modules/`.
3. **Agent reference build**: an agent (Codex) builds the real setup first.
4. **Quality gate**: build, Codex red team, Gemini review, course diff.
5. **Learner runbook** in the `owner-step-instructions` style.
6. **Hands-on rebuild + quiz** by the owner (fresh machine; 5 scenario questions + one break-and-fix), then a **client kit**.

## The plan documents
| File | What it is |
|---|---|
| [docs/PRD-spin-through-any-course.md](../PRD-spin-through-any-course.md) | The main PRD: Hermes lessons learned + the 6-stage workflow |
| [docs/PRD-build-and-upgrade-loop.md](../PRD-build-and-upgrade-loop.md) | Codex builds, Claude checks; the 10-point bar; release gate |
| [docs/PRD-field-study.md](../PRD-field-study.md) + [field-study-prd.html](../field-study-prd.html) | Format spec for non-coders: where-you-are badge on every step, every prompt spelled out, uh-oh exits |
| GitHub issue #2 | The build spec (written with Matt Pocock's `to-spec`) |
| GitHub issues #3 to #11 = [tickets/any-course/](../../tickets/any-course/README.md) | 9 tickets (Matt Pocock's `to-tickets`), all labelled `ready-for-agent` |

**Ticket frontier:** 01 is done (2026-12-11). Ready now: 02 (second course, start to finish) and 07 (one-command quality check). Blockers are in the tickets README.

## Where Hermes stands (the first course through the pipeline)
- Course: the 24-session Hermes Agent course from Claude Club. Source on the Mac: `~/Evolving-Brain/10 - Learning/Claude Club/Courses/Hermes Agent/`.
- Output: **Hermes Field Study**, `examples/hermes-course-map/hermes-field-study.html` in this repo, mirrored to the vault Mac folder `.../Hermes Agent/Course Map/hermes-field-study.html`.
- All 8 stages passed review at commit `911b9ad` (review 8: PASS, 9 open Minors in [claude-review-8.md](../../examples/hermes-course-map/claude-review-8.md)).
- Then commit `01b90f9` added tap-to-explain cards for 22 terms. Review 10 failed one check (the term linker dropped a plural "s", e.g. "Squads" became "Squad"); the commit says a "linker guard" was added. **Verify** with `node tools/tests/textdiff.js` / `terms.js` before claiming it is fixed.
- Also done: gap list (12), runbook (Orgo box, 12 steps), quiz, 5 `modules/`, the course-map engine (`python3 build.py coursemap <course folder>`), the click tester (`tools/clicktest.js`) and regression tests (`tools/tests/`).

## The PRD Board
A Kanban page of every PRD (53 cards), built off their PRD Workflow wall sheet with Matt Pocock's 8 stations (Grill, Spec, Tickets, Build, Review, Your look, Retro, Done).
- Mac: `~/Evolving-Brain/7 - Resources/Framework/PRDs/PRD Board.html`.
- Repo: `board/prd-board.html` in **PR #1** (branch `claude/project-thread-hr6yfs`, still open, not merged).
- Data is a `CARDS` array in the page, placed by each PRD file's `status:` line. Refresh = re-read statuses, edit the array.
- In progress in another thread ("Get Kanban board running on Telegram"): a board smoke test in the test suite and the board working through their Hermes Telegram bot (likely the Hermes board on Orgo, see `7 - Resources/Framework/PRDs/PRD - the business Hermes Kanban on Orgo.md`).

## Current mode
**Focus mode (since 2026-12-11):** the owner wants silence until Codex has Hermes fully up and finished, then one confirmation post only. Don't send progress updates.

## Suggested skills (call with the Skill tool)
- `tldr` on every reply; `owners-standing-rules`; `owner-step-instructions` whenever they must do steps.
- `no-slop-artifacts` and `humanizer` for every page and sentence they will see.
- `repo-anonymity` before every push.
- `board-first` (Hermes board card + mini-PRD before a build, on the the business account).
- `verification-before-completion` before saying anything passes.
- Matt Pocock's loop (files on the Mac, not installed as commands): `grill-with-docs`, `to-spec`, `to-tickets`, `handoff`, `implement`, `code-review`, `retro`, at `7 - Resources/Skills and Prompts/Skills/mattpocock-skills/`.
- `masterclass-unstuck-mode` when guiding them through a hands-on course step.
