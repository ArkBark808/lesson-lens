# Standard workflow

Full rules: [docs/PRD-build-and-upgrade-loop.md](../PRD-build-and-upgrade-loop.md). This is the short version.

## Who does what
> **Changed 2026-12-11 (owner's call):** this project is now browser-only. Claude builds and checks in the cloud, in this GitHub repo; no Codex, no Remote Control, no Mac or desktop-app access. The Codex lines below are history. Every build still goes through the quality gate, and the independent review is a separate Claude reviewer (say so).

- **Codex builds** on their ChatGPT plan: Mac Terminal, `codex exec`, driven by Claude through a Remote Control session in the `~/Evolving-Brain` folder.
- **Claude briefs and checks.** Claude never rebuilds. After 5 failed tries on one item, the tester may make the small fix itself.
- **the owner** approves the gap list once and does the hands-on run.

## The loop
1. Claude writes one brief (inputs, output paths, rules, the bar).
2. Codex builds. Saves to the vault first, then pushes to `SOURCE-OWNER/lesson-lens` (pushes to main pre-approved, Dec 10).
3. After every Codex try, Claude runs, in order: a syntax check of every inline script, `node tools/clicktest.js <page>`, `tools/tests/allsteps.js`, and the regression tests in `tools/tests/` (earlier passes must still pass).
4. Claude scores against the 10-point bar and writes `fix-list-round-N.md` (at most 10 concrete items) beside the output.
5. Codex fixes. **Maximum 3 rounds**, then tell the owner what is still missing.
6. Release gate: click test clean (dead 0, no repeats, no script errors) + an independent review (Gemini CLI on the Mac; it hit a 429 quota on Dec 10, so a separate Claude reviewer is the fallback, and say so) + the Claude check with screenshots.
7. Open the result in their Chrome and give them a tldr.

## Three-way loop for live setups
the owner talks in this project, their Hermes project runs the live setup, Codex builds. Shared log: `Course Map/field-notes.md` in the vault (master), mirrored into this repo. New entries feed the troubleshooting map.

## Matt Pocock loop for new features
Grill (`grill-with-docs`) → Spec (`to-spec`, as a GitHub issue) → Tickets (`to-tickets`, as issues + files in `tickets/`) → Build (`handoff` → `implement`, Codex) → Review (`code-review` + the 10-point bar) → Your look (the owner) → Retro (`retro`) → Done. the owner wants tickets committed to the repo, not only as issues.
