# PRD: Build and Upgrade Loop (Codex builds, Claude raises the bar)

Written Dec 10, 2026. Part of Lesson Lens. Applies to every output of the [Spin Through Any Course](PRD-spin-through-any-course.md) workflow: course maps, gap lists, runbooks, quizzes, client kits.

**TL;DR:** Codex does the heavy build on its own credits. Claude never rebuilds. Claude checks the result against the best example the owner has approved (now the Hermes course map, `examples/hermes-course-map/`), writes a short numbered fix list, and Codex applies it. Repeat until it passes, then open it in the owner's Chrome.

## Why
On Dec 10 Codex built the Hermes course map in one pass: correct and complete (24 sessions, 281 steps, 42 diagram moments), but it read like a catalog of cards, 30,000 pixels tall. It did not yet teach like the approved v2 lesson (the session 11 example, since retired in favour of the course map). A cheap Claude review closes that gap without spending Claude credits on building.

## The loop
1. **Brief (Claude).** One clear brief for Codex: inputs, output paths, rules, and the bar to beat.
2. **Build (Codex).** Runs in the Mac Terminal (`codex exec`), terminal only. Saves to the vault first, then pushes to the tool's repo.
3. **Check (Claude).** Opens the output headless, takes screenshots, counts visible words, clicks every stage, reads the data. Scores it against the bar (below). Writes a fix list: at most 10 items, numbered, each one concrete ("draw the 42 diagrams inline as pictures", not "make it better").
4. **Fix (Codex).** Applies the fix list. Saves and pushes again.
5. **Re-check (Claude).** Passes or sends a second, shorter list. Stop after 3 rounds and tell the owner what's still missing.
6. **Show (Claude).** Opens the final page in the owner's Chrome. Tells him in a tldr: what he has, what changed in the upgrade pass, anything that failed.

## The bar (pass/fail, updated Dec 10 from the owner's Field Study review)
Every page is a **Field Study** (named "<Course> Field Study") and must pass all of these before the owner sees it:
1. **Visuals first.** Every stage and step leads with a picture; text is short labels under it.
2. **Under 100 words visible on open**, under 60 per stage view. Labels 6 words or fewer. No paragraphs on the main path.
3. **Every click goes deeper, never to a text wall.** Picture → click a part → smaller picture or card → the action.
4. **One menu: the journey.** The few stages the learner understands are the backbone; extras sit in a smaller "Go further" row. Lists (skills, steps, defaults, gaps, sessions) live in a closed Library.
5. **Lines and breadcrumbs.** Drawn lines connect stage → step → fix → back to step; a clickable breadcrumb trail shows where you are.
6. **Troubleshooting map.** Every step has "Something went wrong?" → symptom → fix → back to step; one map view of all of them, fed by the field-notes log.
7. **No transcript, no timestamps on the main path.** Only 1 to 3 best quotes per stage; timestamps and transcript links sit in a small Sources spot next to the Glossary.
8. **Keep what works:** pictures from the course, copy-ready prompts, a hands-on tool (e.g. model routing), quiz, glossary.
9. **Nothing that does nothing.** Every clickable thing opens something; dead tabs are removed or folded in.
10. **No slop.** Ruben Hassid's no-slop and humanizer pass on every sentence; Claude-style colours; works at desktop and phone width; no script errors.

## Release gate (added Dec 10, the owner: "test everything")
Nothing reaches the owner's Chrome until all three pass:
1. **Click test:** `node tools/clicktest.js <page>` clicks every clickable 3 levels deep. Must report dead: 0, sameResult: [] (no two buttons showing the same thing), scriptErrors: [].
2. **Independent review (Gemini):** Gemini CLI on the Mac gets the page, the bar above and the click-test output, not Claude's or Codex's verdicts. It lists failures; any real one goes back to Codex. If Gemini isn't available, a separate Claude reviewer agent does it, and we say so.
3. **Claude check** against the bar, with screenshots.
Codex grading its own work does not count.

**After every Codex try (not just at the end), the tester runs, in order:** a JavaScript syntax check of every inline script (Codex's most common miss: an apostrophe like "You'll" inside a single-quoted string), the click test, a whole-page "every step" walk (copy works, each "Something went wrong?" has its own symptoms), and checks that earlier passed items still pass (Codex often swaps clickable diagrams for static text). Failures go back to Codex word for word. After 5 failed tries on one item, the tester makes the small fix itself.

## Who does what
| Step | Who | Credits |
|---|---|---|
| Brief, check, fix list, show | Claude | Small |
| Build, fix | Codex | Large (ChatGPT plan) |
| Approve once (gap list), hands-on run | the owner | His time only |

## Where things go
- Vault first (`~/Evolving-Brain/...` next to the course), then the tool's own private repo (for Lesson Lens: `SOURCE-OWNER/lesson-lens`). Pushes are pre-approved for Lesson Lens (the owner, Dec 10).
- Each fix list is saved beside the output as `fix-list-round-N.md`, so the pattern of misses can improve future briefs.

## Success
- Every output passes the bar in 3 rounds or fewer.
- the owner never sees a first draft; he sees the upgraded version.
- Claude spends far less than Codex on every job.
