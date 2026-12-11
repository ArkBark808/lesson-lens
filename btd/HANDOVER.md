# Lesson Lens handover

Written 2026-12-11. This `btd/` folder is a full copy of the Lesson Lens work: the tool, PRDs, tickets, guides, scripts, tests, the Hermes Field Study and its images, and the earlier lesson pages.

**Privacy pass done:** names of people and businesses, emails, account handles, Loom share IDs, local paths and example chat IDs were replaced with placeholders ("the owner", "the business", "Member B", `SOURCE-OWNER`, `<your-id>`, `REDACTED`). No real tokens or phone numbers were in the files. Run `tools/anonymity-scan.sh btd` before every push.

Start with `docs/handoff/HANDOFF.md` for the full map. This file adds decisions, next steps and the Hermes knowledge that was never written down.

## What's in here
| Folder | What |
|---|---|
| `docs/` | PRDs: `PRD-spin-through-any-course.md` (main plan), `PRD-build-and-upgrade-loop.md` (the loop + 10-point bar), `PRD-field-study.md` + `field-study-prd.html` (format spec) |
| `docs/handoff/` | Handoff kit: HANDOFF, rules, workflow, open items, sources, starter prompt |
| `tickets/any-course/` | The 9 build tickets (01 to 09) with blockers |
| `examples/hermes-course-map/` | Hermes Field Study, gaps, runbook, quiz, troubleshooting map, every review and fix list, Miro images |
| `modules/` | 5 reusable gap-fix modules (Orgo host, Discord bot, guardrails, model and spend, secrets) |
| `src/`, `build.py`, `index.html`, `SKILL.md` | The tool. `python3 build.py coursemap <course folder>` builds a course map |
| `tools/` | `clicktest.js` (click every element), `tests/` (regression tests), `anonymity-scan.sh` (privacy guard) |
| `board/` | PRD Board (Kanban of every PRD, 8 Matt Pocock stations) |
| `project-files/` | Earlier lesson pages (Claude Club workshop lesson, timeline, Lesson maker, PRD board copy) |
| `samples/` | Sample Loom summary (names replaced) |

## Decisions made
1. Name: **Lesson Lens**; each course output is "<Course> **Field Study**".
2. Format: visual lessons that teach (processes, diagrams, how ideas connect, what to do next). Timelines of who-spoke-when were rejected.
3. Every element clickable; visuals first; under 100 words on open; troubleshooting map on every step; no transcript or timestamps on the main path.
4. Six-stage pipeline (ingest, gap check, agent reference build, quality gate, learner runbook, hands-on rebuild + quiz, then client kit).
5. **Codex builds, Claude checks.** Claude never rebuilds; max 3 fix rounds; release gate = click test + independent review (Gemini, Claude fallback) + Claude check.
6. Every build is its own private repo, filed in the vault, scrubbed before any push.
7. Stage 6 defaults: fresh machine; quiz = 5 scenario questions + one break-and-fix; gap fixes become reusable `modules/`.
8. Hermes runs on an Orgo cloud box as a non-admin user, never on the owner's Mac mini; three install branches documented (Orgo, Hostinger, Mac mini).
9. Hermes never runs on Claude models or credits. Its brain is a ChatGPT Plus login.
10. Ticket files live in the repo, not only as GitHub issues.
11. The lesson-maker tool is parked until Codex finishes the 18 Hermes course sessions.

## Open items
See `docs/handoff/open-items.md`. Top five:
1. Ticket 01 (untangle Hermes from the engine) is ready; it unblocks 02 and 07.
2. Verify the term-linker fix (review 10 failed on a lost plural "s").
3. Nine minor fixes from `claude-review-8.md`.
4. Hermes client kit (install script, client checklist, operator runbook) was never found; ticket 09 builds an export.
5. Runbook steps not yet proven: ChatGPT device-code sign-in and the secrets helper.

## Next steps
1. Run `tools/anonymity-scan.sh btd` and `node tools/clicktest.js examples/hermes-course-map/hermes-field-study.html`.
2. Work ticket 01, then 02 (a second course end to end) and 07 (one-command quality check).
3. Close the review-8 minors in one Codex round.
4. Owner's hands-on Hermes rebuild with coaching (stage 6), then the quiz.
5. Client kit export (ticket 09).

## Hermes setup: things not written down elsewhere
- **ChatGPT device-code sign-in** fails until a toggle is on: ChatGPT settings, Security, "Enable device code authorization for Codex". One code is wasted if you start before turning it on.
- **Orgo web terminal has no sudo.** Root work goes through Orgo's Chat panel, which often shows "Stopped" mid-run; check the result, then re-run.
- **Orgo API keys:** only non-expiring keys can control a computer. The first key expired too soon.
- **The guard can lock Hermes out of its own login.** After tightening config permissions, Hermes looks online but doesn't answer. Check the model login first.
- **A SOUL.md rule is only a request.** The real guard is a filter in front of the tools that blocks send, delete and write actions, then gets red-teamed. The first red team found Hermes could edit its own config to skip the guard.
- **One command per secret** works best: visible paste, cleared screen, a validation check. The person only pastes.
- **Real-use check last.** Tests passed before a real chat message proved it worked.
- **Account mix-ups cost hours:** the browser was signed in to the wrong Discord account, the Discord developer portal only worked in Firefox, and there are several ChatGPT and Composio logins. Confirm the account before each sign-in.
- **Gemini CLI** (the independent reviewer) hit a 429 quota limit; fall back to a separate Claude reviewer and say so.
- **Claude in Chrome refuses `file://` pages**, so the owner opens local pages themselves (Chrome, Cmd+L, paste path, Return; Cmd+R after updates).
- **Telegram setup** for Hermes moved to a separate Hermes project; the Telegram route for the PRD Board is a separate job in progress.
- Chat-apps reference guide used for the Telegram/Discord/Slack section: https://snowy-charm-bhez.here.now/ (opens from a Mac browser; blocked from cloud sandboxes).
- Codex tends to: put apostrophes inside single-quoted JS strings, swap clickable diagrams for static text, and invent settings screens that Hermes doesn't have. Check for all three after every try.
