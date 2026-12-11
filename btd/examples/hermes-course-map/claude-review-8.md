# Claude review 8 (capped gate, Codex try 3): hermes-field-study-item7.html, 2026-12-10

**TL;DR:** All three review-7 Majors are fixed. All 6 terminal copy boxes paste cleanly in zsh and bash: no syntax or glob errors, and the only failure is "command not found: hermes" where Hermes isn't installed. No in-scope badge or fix names an unbacked Hermes screen. Nine Minors remain, and none blocks. PASS.

**Scope:** Memory, Tools, Squads, Guardrails and Sell it (25 steps), plus Chat apps 8 and 10.
- **How I checked:** at 1400x900 and 390x844, I opened each step, clicked Copy (full clipboard text captured), opened Something went wrong?, clicked the first symptom, then Still broken, then Back to this step. Content was identical at both sizes, with 0 overflow and 0 script errors.
- **Evidence:** `/private/tmp/claude-501/s/SESSION/scratchpad/review/r8/`. Dumps are in dump-1400.txt and dump-390.txt. Screenshots are st-*.png and tr-*.png. The copy boxes tested are in boxes.txt. The docs pages are in review/r6/doc-*.txt.
- **Cross-model:** not run. The Codex call was denied by the auto-mode classifier in round 6. Single model only.
- **Out of scope, as noted by the coordinator:** "secrets helper" still appears in the Discord, Slack and Orgo sections.

## Paste test (throwaway HOME, no Hermes, `nano` stubbed so no editor opens)
- Setup: `env -i HOME=review/r8/home PATH=stub:/usr/bin:/bin`, then `zsh -f -c` and `bash --norc --noprofile -c`. Each line was also checked with `zsh -n` and `bash -n`.

| Step | Copy box | zsh | bash |
|---|---|---|---|
| Memory 1 Draft the SOUL.md file | `nano ~/.hermes/SOUL.md` | syntax ok; nano gets $HOME/.hermes/SOUL.md, rc 0 | same |
| Squads 1 Give each agent a role | `hermes profile create researcher` | syntax ok; "command not found: hermes", rc 127 | syntax ok; "hermes: command not found", rc 127 |
| Squads 4 Keep agent context distinct | `hermes profile create analyst` | same, rc 127 | same, rc 127 |
| Guardrails 1 Allowlist chat users | `nano ~/.hermes/.env` | syntax ok, rc 0 | same |
| Guardrails 2 Keep tokens private | `nano ~/.hermes/.env` | syntax ok, rc 0 | same |
| Guardrails 4 Choose a command approval mode | `nano ~/.hermes/config.yaml` | syntax ok, rc 0 | same |

- `/usr/bin/nano` exists on this Mac (a link to pico).
- No shell syntax errors and no glob errors.

## Blocker
None.

## Major
None.

## Minor
1. **Guardrails › Review changes before applying:**
   - The action now says "review ~/.hermes/config.yaml… propose a documented approvals.mode value".
   - But the only thing to send is still the "Discord / Telegram no allowlist" card (miro-security-04), which reviews chat access, not approvals.mode.
2. **Squads › Choose a model per profile › Something went wrong?** says "The profiles docs do not document a per-profile model setting… leave the model unchanged".
   - The profiles docs say a new agent copies the current model, then "run mybot setup afterwards" to change keys, logins or model.
   - The fix also says "Choose the model intended for the profile role", which contradicts itself.
3. **Tools › Connect apps with Composio › Still broken** says "Open the documented MCP setup page and check its Composio connection command". That page (user-guide/features/mcp) has 0 mentions of Composio (curl).
4. **Some fix lines stay vague, though they name no screen:**
   - Squads 4: "Open each profile and separate its role instructions"
   - Squads 3: "Assign the task to the matching specialist profile"
   - Sell it 4: "Add a human approval step to the service profile"
5. **Several "Still broken" lines put commands in literal backticks**, for example "Run \`hermes doctor\`" and "Run \`hermes profile list\`". These sit outside copy boxes. If a learner types the backticks, both shells treat them as command substitution. The Squads "hermes profile list" line also doesn't name a terminal.
6. **Guardrails › Allowlist chat users uses `<your-id>` as the example ID.** It's labelled "replace the example with your ID", but round 5 had removed that number.
7. **Memory › Draft the SOUL.md file shows the "SOUL.md example (adapt before use)" card twice.** The `prompt` field and `exampleCard` both render it.
8. **Squads › Route work by specialty and Review the team output** still assume the Telegram bot routes work to profiles. The docs tie routing to the kanban orchestrator and `--description`. ⚠️ unverified.
9. **Guardrails › Keep tokens private:** the worked line "The environment file opens without displaying its contents in chat" is true without any check.

## Review-7 items

| # | Review-7 item | Status | Evidence |
|---|---|---|---|
| M1 | Memory 1 copy box held SOUL prose | **Fixed** | Box is `nano ~/.hermes/SOUL.md`; the action gives Control+O, Enter, Control+X; the example sits in a separate card |
| M1 | `$EDITOR` boxes on Guardrails 1, 2 and 4 | **Fixed** | All are `nano …`; paste test passes |
| M1 | `[profile-name]` glob on Squads 1 and 4 | **Fixed** | `hermes profile create researcher` and `… analyst`; zsh gives command not found only |
| M2 | Tools 1 "Hermes settings / integration settings" | **Fixed** | Fix now cites Composio MCP setup (see Minor 3) |
| M2 | Squads 1 "Open the agent profile and set its role" | **Fixed** | "the docs do not describe a role or tools editor. Ask Hermes in Telegram…" |
| M2 | Squads 2 "profile model setting" | **Fixed, new inaccuracy** | Screen gone; Minor 2 |
| M2 | Guardrails 2 "secrets helper" | **Fixed** | Fix uses `nano ~/.hermes/.env` and `hermes gateway restart` |
| M2 | Guardrails 4 deny-by-default / "proposed policy" | **Fixed** | Retitled "Choose a command approval mode"; fix sets approvals.mode manual or smart, matching the docs |
| M2 | Tools 2 "briefing schedule" | **Fixed** | `hermes cron list` (on the docs cron page, 20 hits) |
| M2 | Memory 3 OAuth heading | **Fixed** | "Connect Honcho memory"; Still broken gives `hermes memory setup` (docs) |
| M3 | Guardrails 1 worked line only proved the file opened | **Fixed** | The worked line checks the saved value and a second account gets no reply (example ID: Minor 6) |
| P | Chat apps 8 panel host names | **Fixed** | "in the terminal you picked above (Orgo / Hostinger / Mac)" |
| N | Guardrails 5 prompt vs action | **Not fixed** | Minor 1; the mismatch has moved, not closed |
| m4 | "Repeat the action shown above" Still broken | **Fixed** | Every in-scope step now has its own next check (e.g. `hermes profile list`, `whoami`, `grep -n approvals.mode …`) |
| m6 | Tools 1 404 source link | **Fixed** | user-guide/features/mcp returns 200 |
| m7 | Squads routing assumption | **Not fixed** | Minor 8, ⚠️ unverified |
| m8 | Guardrails 3 two actions | **Partly** | Still broken now says "Run `whoami` in the Hermes runtime terminal"; the step itself still asks for a command then expects its output |

## Regression tests

| Test | Result | Expected |
|---|---|---|
| rules.js | 45 steps, 0 missing badge/worked, 0 bare terminal, 0 gateway logs, 0 errors | ✓ |
| allsteps.js | 45 steps, 0 empty, 0 copy broken, 0 errors | ✓ |
| generic.js | 0 / 0 / 0, 0 errors | ✓ |
| stagebox.js (from review/r2) | 3/3 distinct in each of the 5 changed stages, 0 dead. Install, Model and Chat apps show 0 nodes, same as the shipped page | ✓ |
| clicktest.js | 176 tested, 4 dead (the known Library tabs), 0 script errors | ✓ |
| jscheck.py | ALL SCRIPTS OK | ✓ |

Logs: review/r8/{rules,allsteps,generic,stagebox,clicktest,jscheck}.txt

## Anti-patterns (57 list)
- No Critical or High found in scope.
- **Assumption of Context (Medium):** Minors 5 and 8.
- **Inconsistent Patterns (Medium):** Minor 7, the duplicate card.
- No deceptive, urgency or consent patterns.
- UX score: not applicable, since this is not a the business client site.

PASS
