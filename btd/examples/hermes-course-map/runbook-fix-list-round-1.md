# Fix list, round 1: personal Hermes runbook (Claude check, Dec 10, 2026)

Checked against docs/PRD-build-and-upgrade-loop.md and Part 1 of docs/PRD-spin-through-any-course.md. Good: 21 steps, copy buttons, checkboxes, Learn/Skip tags, sources. Main problem: it rebuilds the course's Mac desktop setup, not what actually worked for Hermes.

1. **Wrong machine.** Hermes never runs on the Mac mini (hard rule from the Hermes project). Default host = a fresh Orgo cloud box, non-admin user, same pattern as the the business Hermes. Rewrite steps 3 to 5 around that; root work goes through Orgo's Chat panel, the Orgo web terminal (in Chrome) has no sudo.
2. **Use the client kit as the base.** Find the Hermes project's client kit (hermes-install.sh, client-checklist.md, operator-runbook.md, hermes-handoff.md) anywhere under ~/ (search, including ~/Projects, ~/Documents, ~/Evolving-Brain). Build the runbook from it. If not found, say so at the top of the runbook.
3. **Every step names the app, the place, and a direct link** (Discord developer portal URL, ChatGPT settings Security URL, Orgo dashboard URL). Step 1 and 5 have no link.
4. **Add the missing lessons-learned steps:** turn on ChatGPT "Enable device code authorization for Codex" before sign-in; the personal agent gets its own Discord bot and own Composio login (never the business's account); secrets go in via one helper command each (visible paste, cleared screen, validation check), saved to the git-ignored vault folder plus Mac Passwords.
5. **Hard-lock guardrail step.** Install the tool filter that blocks send/delete/write and blocks Hermes editing its own config, then a step to test it (ask Hermes to send an email; it must refuse). Include the gotcha: the guard once locked Hermes out of its own model login.
6. **Model:** ChatGPT login, light model (Luna) on low reasoning. Never Claude or an Anthropic key. Remove the Kanban steps (11 to 13) unless the client kit uses them; they're not in the real build.
7. **Remove "Approvals Queue" (step 2).** the owner isn't using one; replace with a one-line "Before you start" box: what you need open (Chrome on Orgo, Discord, ChatGPT, Mac Passwords) and about how long it takes.
8. **Fix step 4.** It mixes "Mac Terminal app" with an Orgo browser tab. Each step uses exactly one place.
9. **Real-use check last.** Final steps: send a real message in #hermes (not #hermes-logs) and get an answer; mute #hermes-logs restart pings during setup.
10. **Finish with the "can I do it alone" check:** link to quiz.html and name the one step to re-run cold (the secrets helper + Discord allowlist).

Keep: the layout, copy buttons, checkboxes, progress bar, Learn/Skip tags, diagrams beside steps.
