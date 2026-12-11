# Claude review 7 (capped gate, Codex try 2): hermes-field-study-item7.html, 2026-12-10

**TL;DR:** Most of review 6 is fixed: the steps are doable, the worked lines are real, the panels fit, both example cards are back, and no badge names an unbacked screen. Two Majors remain. Five terminal copy boxes break when pasted, and several "Something went wrong?" fixes still send people to Hermes screens the docs don't back. FAIL.

**Scope:** Memory, Tools, Squads, Guardrails and Sell it (25 steps), plus Chat apps 8 and 10.
- **How I checked:** at 1400x900 and 390x844, I opened each step, clicked Copy, opened Something went wrong?, clicked the first symptom, then Still broken, then Back to this step. Content was identical at both sizes, with no overflow and 0 script errors.
- **Evidence:** `/private/tmp/claude-501/s/SESSION/scratchpad/review/r7/`. Dumps are in dump-1400.txt and dump-390.txt, and screenshots are st-* and tr-* .png. The sh/ folder holds the shell checks. The docs pages are review/r6/doc-*.txt.
- **Cross-model:** not run this round. The round-6 Codex call was denied by the auto-mode classifier. Single model only.

## Blocker
None.

## Major

1. **Five terminal copy boxes fail when a learner pastes them.**
   - **Memory › Draft the SOUL.md file** (st-Memory-1-390.png, st-Memory-1-1400.png)
     - The step says "Open ~/.hermes/SOUL.md", but its terminal copy box holds the SOUL.md *example prose*, under a "Copy prompt" button. Clipboard check: it copies "Who You Are…".
     - Cause: the data has both `copy:'$EDITOR ~/.hermes/SOUL.md'` and `prompt:'miro-prompt-soul'`. The renderer's `typed=x.prompt?promptData.text:x.copy` drops the command.
     - Pasted into the Orgo, Hostinger or Mac terminal, the prose runs as shell lines and fails ("Who: command not found" and the like). The same text then appears again in the example card below.
   - **Guardrails › Allowlist chat users, Keep tokens private** and **Deny shell commands by default:** the copy box is `$EDITOR ~/.hermes/.env` or `$EDITOR ~/.hermes/config.yaml`.
     - EDITOR isn't set by default on macOS zsh. ⚠️ unverified on Orgo and Hostinger.
     - With it unset, the line runs the file itself. Tested with EDITOR unset:
       - bash: `./.env: Permission denied`, rc 126
       - zsh: `permission denied: ./.env`, rc 126
     - Nothing says how to save or quit the editor once one does open.
   - **Squads › Give each agent a role** and **Keep agent context distinct:** the copy box is `hermes profile create [profile-name]`. On the Mac Terminal tab, zsh fails with `no matches found: [profile-name]` (tested). Nothing tells the learner to replace the bracket placeholder first.
   - Repro: open the step, click Copy, paste into the named terminal. Same at both sizes.

2. **Several fixes still send people to Hermes screens the docs don't back** (Broken Error Recovery, High). Badges are clean now, and "Settings →" appears 0 times. Repro: step › Something went wrong? › first symptom.
   - **Tools › Connect apps with Composio:** "absent from Hermes settings… Refresh Hermes integration settings".
   - **Squads › Give each agent a role:** "Open the agent profile and set its role and intended tools". The docs make profiles with `hermes profile create` and set no role there.
   - **Squads › Choose a model per profile:** "Open that agent profile model setting".
   - **Guardrails › Keep tokens private:** "Use the secrets helper". The step itself now uses ~/.hermes/.env.
   - **Guardrails › Deny shell commands by default:**
     - The title and the symptom say "does not deny commands by default", and the fix says "Set the read-only command allowlist in the proposed policy".
     - The docs only give approvals.mode smart | manual | off, and the step's own worked line says the same. ⚠️ unverified: a deny-by-default setting.
   - **Tools › Draft a morning briefing:** "Check that the briefing schedule is enabled". The step makes no schedule.
   - **Memory › Connect Honcho with OAuth:** the heading still says OAuth. The step's own copy box says "do not claim OAuth support unless the docs say so". The docs give `hermes memory setup`, then pick honcho.

3. **Guardrails › Allowlist chat users: the worked line doesn't prove the action** (Missing Feedback, High).
   - The action is "Set TELEGRAM_ALLOWED_USERS… to only the intended user ID". The worked line is "The file opens and shows the TELEGRAM_ALLOWED_USERS setting", which is true before any edit.
   - Nothing says what to type: the line format, or the ID from @userinfobot in Chat apps.

## Minor
4. **"Still broken · next check" on 22 in-scope steps** now reads "Repeat the action shown above, then compare the result with this step's worked line." That's a loop with no new check. Memory 1, Tools 3, Guardrails 1 and Sell it 1 have real next checks. Example: Squads 2 › Still broken.
5. **Chat apps › Start your bot chat:** the panel now says "Sending Hi Hermes…" (fixed), but it still says "in the terminal you picked", without "above (Orgo / Hostinger / Mac)".
6. **Tools 1's source link is a 404:** hermes-agent.nousresearch.com/docs/user-guide/integrations. The other 5 doc links return 200.
7. **Squads › Route work by specialty and Review the team output:** these assume the Telegram bot routes work to profiles. The profiles docs tie routing to the kanban orchestrator and `--description`. ⚠️ unverified.
8. **Guardrails › Use a non-admin runtime asks Hermes for a command**, but the worked line needs that command run somewhere. That's two actions, and the second place isn't named.
9. **Guardrails 5's action is a generic security change**, but its copy box is still the Telegram/Discord allowlist prompt (OCR wording).

## Review-6 items

| # | Review-6 item | Status | Evidence |
|---|---|---|---|
| M1 | 7 steps not doable or missing a copy box | **Partly** | Fixed: Memory 5, Tools 2 and 4, Squads 3 and 4, Guardrails 3, Sell it 1 and 5 now have doable sends or commands with copy boxes. Not fixed: Memory 1's box holds prose, not the open command (Major 1) |
| M1a | SOUL.md example card back on Memory 1 | **Fixed** | "SOUL.md example (adapt before use)" card shown at both sizes |
| M1b | Cron card back on Tools 2 | **Fixed** | "20 cron job ideas" card shown at both sizes |
| M2 | Unbacked where-badges and "Settings →" | **Partly** | All badges are now host tabs or "Phone · Telegram app", and "Settings →" appears 0 times. The fix text still names unbacked screens (Major 2) |
| M3 | Panels not step-fitting (Memory 1, Guardrails 1, Tools 3) | **Fixed** | "SOUL.md is missing the drafted rules", "Telegram allowlist is missing an intended user", "Hermes does not record the priorities answer" |
| M4 | Worked lines that prove nothing (Tools 3, Memory 4, Tools 5, Sell it 1/3/5) | **Fixed** | E.g. "Hermes begins its next reply with [your name]", "records your answer as a draft". A new one on Guardrails 1 is Major 3 |
| m5 | Chat apps 8 panel says /start, no host names | **Partly** | /start replaced; "above (Orgo / Hostinger / Mac)" still missing in the panel |
| m6 | Chat apps 10 line loops back on itself | **Fixed** | "No reply? Open Something went wrong? below for the private-message checks." |
| m7 | Squads 2 repeats Squads 1 | **Fixed** | Squads 1 creates a profile; Squads 2 checks its model |
| m8 | Sell it Still broken says hermes doctor | **Fixed** | Replaced, but see Minor 4 |
| m9 | Guardrails 5 prompt doesn't match the action | **Not fixed** | Minor 9 |
| m10 | Memory 2 interview prompt | **Fixed** | "Interview me one question at a time…"; worked line "asks one question and waits" |

## Regression tests (rebuilt page)

| Test | Result | Expected |
|---|---|---|
| rules.js | 45 steps, 0 missing badge/worked, 0 bare terminal, 0 gateway logs, 0 errors | ✓ |
| allsteps.js | 45 steps, 0 empty, 0 copy broken, 0 errors | ✓ |
| generic.js | 0 / 0 / 0, 0 errors | ✓ |
| stagebox.js (from review/r2) | 3/3 distinct in each of the 5 changed stages, 0 dead. Install, Model and Chat apps show 0 nodes, same as the shipped page | ✓ |
| clicktest.js | 176 tested, 4 dead (the known Library tabs), 0 script errors | ✓ |
| jscheck.py | ALL SCRIPTS OK | ✓ |

Logs: review/r7/{rules,allsteps,generic,stagebox,clicktest,jscheck}.txt

## Anti-patterns (57 list)
- **Broken Error Recovery (High):** Major 1 (pasted commands fail) and Major 2.
- **Missing Feedback (High):** Major 3.
- **Assumption of Context (Medium):** bracket placeholders and an editor with no how-to.
- No deceptive, urgency or consent patterns.
- UX score: not applicable, since this is not a the business client site.

FAIL
