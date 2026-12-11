# Claude review 6 (capped gate): hermes-field-study-item7.html, 2026-12-10

**TL;DR:** Every one of the 45 steps now has a where-badge and a worked line, and the regression tests are green. But about half of the 25 rebuilt steps can't actually be done from the page, several badges point to Hermes screens the sources don't back, and 3 "Something went wrong?" panels still don't fit their step. FAIL.

**Scope:** the 25 steps in Memory, Tools, Squads, Guardrails and Sell it, plus Chat apps 8 and 10. On each step I opened Something went wrong?, clicked the first symptom, then Still broken, then Back to this step. I also clicked Copy.
- **Viewports:** 1400x900 and 390x844. Content was identical at both. No sideways overflow, no copy box wider than the screen, and 0 script errors.
- **Evidence:** `/private/tmp/claude-501/s/SESSION/scratchpad/review/r6/`. Step dumps are in dump-1400.txt and dump-390.txt. Step screenshots are st-<Stage>-<n>-<vw>.png, troubleshooting screenshots are tr-<Stage>-<n>-<vw>.png, and docs pages are in doc-*.txt (fetched with curl).
- **Cross-model (Codex, read-only):** not done. The auto-mode classifier denied the call ("Unsanctioned Communication"). The prompt is ready at review/r6/codex-prompt.md. These findings come from one model only.

## Blocker
None.

## Major

1. **Seven steps give no doable action, or ask the learner to type something with no copy box** (hard rules 3 and 4). Repro: open the stage, then Open this step on the card. Same result at 1400 and 390.
   - **Memory › Draft the SOUL.md file** (st-Memory-1-1400.png)
     - The badge is the host terminal, and the text says "Create SOUL.md with the course rules…", but there's no command, no path and no copy box.
     - The Hermes docs give the file as ~/.hermes/SOUL.md and say Hermes seeds a default one.
     - Regression: the shipped page showed the "SOUL.md example" prompt card on this step. The new `if(i>=3){…return}` branch skips the old promptId code, so that card is gone. The same skip drops the "20 cron job ideas" card that the shipped page showed on Tools 2.
   - **Guardrails › Use a non-admin runtime:** terminal badge, "Run Hermes as a dedicated non-admin user", with no command. The learner can't check the worked line ("The runtime account is a standard user").
   - **Memory › Keep identity files separate** and **Squads › Keep agent context distinct:** still rules, not actions. Item 7 named Squads 4 specifically.
   - **Tools › Draft a morning briefing** and **Squads › Route work by specialty:** the learner sends a request to Hermes but gets no copy box and no wording.
   - **Tools › Run long builds with /goal:** "using the course prompt", but no prompt appears on the step, in its panel, or in course-map.json's s14 data. The panel says "Start the build with the course /goal prompt and its 20-turn budget". **Dead Ends** (Medium).
   - **Sell it › Pick a customer outcome** and **Sell it › Start with one workflow:** these are planning decisions shown under a "📱 Phone · Telegram app → your bot chat" badge. There's nothing to send.

2. **Where-badges name Hermes screens the sources don't back, and "Settings →" is back.**
   - **Memory › Connect Honcho with OAuth › Something went wrong? › Honcho OAuth is disconnected** says "Open Settings → Memory and Context". The spec forbids exactly that (tr-Memory-3-1400.png).
   - These badges name no site and give no way to open one:
     - "🧭 Browser · Hermes settings" (Memory 3)
     - "Hermes agent profiles" (Squads 1, 2, 4)
     - "Hermes messaging settings" (Guardrails 1)
     - "Hermes secrets helper" (Guardrails 2)
     - "Hermes command policy settings" (Guardrails 4)
     - "model provider and hosting accounts" (Sell it 3)
   - What the docs say (doc-*.txt):
     - The browser dashboard (`hermes dashboard`) is deprecated. Its replacements are `hermes webapp` or Hermes Desktop.
     - Profiles are made with `hermes profile create`.
     - The Telegram allowlist is TELEGRAM_ALLOWED_USERS in ~/.hermes/.env.
     - Command approval is approvals.mode (smart | manual | off) in ~/.hermes/config.yaml.
   - ⚠️ unverified:
     - A browser "secrets helper". field-notes.md only says "re-run the secrets helper", which looks like a terminal tool.
     - A "deny by default" toggle. It's in the course prompt, not in the docs.
     - "Connect via OAuth" for Honcho. There are 0 OAuth hits on the Hermes Honcho and memory-providers pages.

3. **Three "Something went wrong?" panels don't fit their step** (Broken Error Recovery, High). Repro: step › Something went wrong? › first symptom › Still broken, at 1400 and 390.
   - **Memory 1 (Draft SOUL.md):** the only symptom is "Saved memory disappears". Still broken then shows the heading "USER.md is not updated after interview" over the body "The saved skill is absent from the skills list…" (tr-Memory-1-1400.png). Round-5's cross-wire is fixed on Memory 2 only.
   - **Guardrails 1 (Allowlist chat users):** the only symptom is "Guard blocks model sign-in". That's about a model login, not the allowlist.
   - **Tools 3 (Save the priorities prompt):** the symptom is "not available in the prompt card" and the fix is "Open the course priorities prompt card", but the step is a send in Telegram and no card is shown.

4. **These worked lines wouldn't tell the learner it worked** (Missing Feedback, High).
   - **Tools 3:** the copied prompt tells Hermes to *ask you* at sign-off and record a draft. The worked line says "Hermes returns ranked current priorities". The card's own "what you'll see" is "A saved draft of three priorities for review".
   - **Memory 4:** the canary prompt asks Hermes to begin the next reply with your name. The worked line says "recalls the canary fact", and that fact is never set.
   - **These are true without any action, or unobservable:**
     - Tools 5: "A person has reviewed the draft before its schedule"
     - Sell it 1: "The offer describes one repeatable customer outcome"
     - Sell it 3: "You have the model and hosting costs"
     - Sell it 5: "The initial workflow completes before scope expands"

## Minor
5. **Chat apps › Start your bot chat › Something went wrong? › Bot sends a pairing code, or nothing.** The step text is fixed. But the panel still says "Your /start gets a code" (the step sends "Hi Hermes") and "in the terminal you picked", without "above (Orgo / Hostinger / Mac)". Item 7 point 2 is only half done.
6. **Chat apps › Test one private message:** the line reads "Something went wrong? If there is no reply, select Something went wrong? below." It works, but the wording loops back on itself.
7. **Squads 1 already sets "role, model, memory, skills, and tools", so Squads 2 "Choose a model" repeats it.**
8. **Sell it Still broken says "Run hermes doctor…"** for business-planning symptoms such as "Customer outcome is vague".
9. **Guardrails 5's action is a generic "report risks before applying a security change"**, but its copy box is the Telegram/Discord allowlist review prompt (miro-security-04, marked "OCR, check wording").
10. **Memory 2's copy box sends Hermes a list of questions phrased as if Hermes were asking.** Hermes may answer them itself rather than interview the learner. ⚠️ unverified.

## Checks that passed (in scope)
- All 27 steps:
  - have a visible where-badge and a worked line;
  - have one symptom chip;
  - Back to this step returns to the same heading.
- Every one of the 6 copy boxes copies its text exactly: Hi Hermes ×2, plus the interview, canary, priorities and security-04 prompts.
- Terminal steps get the Orgo, Hostinger and Mac tabs.
- 0 "gateway logs" lines, 0 personal or business names, and jscheck.py prints "ALL SCRIPTS OK".

## Regression tests

| Test | Result | Baseline |
|---|---|---|
| rules.js | 45 steps, 0 missing badge/worked, 0 gateway logs, 0 errors; bare terminal 1 (Install, out of scope) | ✓ |
| allsteps.js | 45 steps, 0 empty, 0 copy broken, 0 errors | ✓ |
| generic.js | 0 generic, 0 bad advice, 0 Install/Model missing, 0 errors | ✓ |
| stagebox.js (run from review/r2) | Memory, Tools, Squads, Guardrails, Sell it: 3/3 distinct each, 0 dead. Install, Model, Chat apps: 0 nodes, same as shipped hermes-field-study.html | ✓ |
| clicktest.js | 176 tested, 4 dead (the known Library Telegram/Build draft tabs), 0 script errors | ✓ |

Logs: review/r6/{rules,allsteps,generic,stagebox,clicktest}.txt

## Out of scope, noted
- rules.js flags a bare "terminal" on Install › Use a non-admin account. Install is unchanged in this diff.
- stagebox.js finds 0 picture nodes on Install, Model and Chat apps on both pages. Its selector doesn't match those boxes, so it's a test gap, not a page change.

## Anti-patterns (57 list)
- **Broken Error Recovery (High):** Major 3.
- **Missing Feedback (High):** Major 4.
- **Dead Ends (Medium):** Tools 4.
- **Assumption of Context (Medium):** the "Hermes settings" and "agent profiles" places are never introduced.
- **Jargon Overload (Medium):** "coordinator", "specialist", "runtime".
- No deceptive, urgency or consent patterns.
- UX score: not applicable, since this is not a the business client site.

FAIL
