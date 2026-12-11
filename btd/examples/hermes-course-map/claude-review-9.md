# Claude review 9 (capped gate, item 8 clickable terms): hermes-field-study-item8.html, 2026-12-10

**TL;DR:** The 22 cards themselves are good: accurate, plain, under 33 words, and they fit at 390 and 1400. Escape and Close both work, and the Glossary has all 22. But the wrapping code damages the page in three ways:
- it deletes the character before each linked word, which breaks paths like ~/.hermes/SOUL.md;
- it blanks words in diagram labels;
- it splits commands in the fix text so they no longer paste as one line.

The copy boxes themselves are untouched. FAIL.

**Scope:** item 8 only. That covers:
- the term cards;
- what wrapping does to copy boxes, commands and attributes;
- the review-8 minors;
- regressions.

**Viewports:** 1400x900 and 390x844.

**Evidence:** `/private/tmp/claude-501/s/SESSION/scratchpad/review/r9/`.
- Scripts: probe.js, probe2.js, probe3.js, eat.js, copy3.js and minors.js.
- Outputs: the matching .txt files.
- Screenshots: memory1-fact-*.png, svg-model-item8.png vs svg-model-ship.png, glossary-*.png, card-*.png and cmd-split.png.

**Baseline:** the shipped hermes-field-study.html (= item 7 try 3).

**Cross-model:** not run. The Codex call was denied by the classifier in round 6. Single model only.

## Blocker
None.

## Major

1. **Every term link deletes the character just before it.**
   - **Cause:** in `linkTree`, the pattern `(^|[^\w])(term)` puts the space, slash or bracket into the match. The code keeps `chunk.slice(last, m.index)`, so it drops that character, and the button only holds `m[2]`.
   - **How many:** 217 of the 299 links on load sit directly against the previous word (eat.txt).
   - **Examples, at 1400 and 390:**
     - **Memory › Draft the SOUL.md file.** The action reads "Open ~/.hermes📜SOUL.md" (screenshot memory1-fact-390.png). The textContent is `~/.hermes📜SOUL.md`; the shipped page has `~/.hermes/SOUL.md`. The slash is gone, so a learner typing the path from the text gets it wrong.
     - **The same Memory 1 fix panel:** "Open ~/.hermes 📜 SOUL.md…" four times.
     - **Headings:** h2 "Draft the📜SOUL.md file", "Store the bot🔑token" and "Keep🔑token private". "Back to this step: Draft the📜SOUL.md file" copies the same text.
     - **Model diagram:** "(Nous Portal)" loses its "(" (see Major 2).
   - **Repro:** Memory › Open this step on the first card. Read the action line.

2. **Diagram labels lose words.** The spec exempts SVG, but `linkTree(document.body)` and the MutationObserver walk into SVG `<text>` and `<tspan>`. An HTML `<button>` inside SVG text never renders.
   - 71 SVG text elements now hold a term link.
   - **Model › diagram, at 1400 and 390.** Shipped page: "Backup provider: Nous Portal" and "Fallback: GLM 5.2 (Nous Portal)". Item 8: "Backup provider:" (blank) and "Fallback: GLM 5.2 )". The text box width drops from 211 to 123 px.
   - Screenshots: svg-model-item8.png vs svg-model-ship.png.
   - The same happens to gateway, VPS, Honcho, topics, profile, SOUL.md, Composio, MCP and fallback labels in other stage diagrams (probe-1400.txt, "in svg").
   - terms.js doesn't check SVG, so it can't see this.

3. **Commands in plain fix text no longer copy as one command.** The spec says wrapping must never break a command.
   - Commands written in the fix text (not in copy boxes) get a link button in the middle. Selecting the line and copying gives:
     - Chat apps 6: `Run hermes\n🚪\ngateway setup.…paste the\n🤖👑\nBotFather\n🔑\ntoken…`
     - Chat apps 7: `…with hermes\n🚪\ngateway restart.`
     - Chat apps 8: `No reply at all: run hermes\n🚪\ngateway status.`
     - Chat apps 9: `…run hermes\n🚪\ngateway status…`
     - (probe3 output, cmd-split.png)
   - Paste test in zsh, with throwaway HOME: `hermes` / `🚪` / `gateway status` runs as three commands. The output is "command not found: hermes", "command not found: 🚪" and "command not found: gateway".
   - With Hermes installed, the first line would start bare `hermes` on its own (⚠️ unverified what that opens).
   - The same split shows inside backticks: "Run \`hermes 🚪 gateway restart\`" (Guardrails 2) and "\`hermes 🪪 profile list\`" (Squads 2).
   - Repro: Chat apps › Test one private message › Something went wrong? › first symptom. Triple-click the fix line, copy and paste.

## Minor
4. **Form controls and badges get wrapped.**
   - The `<select>` options now read "🌐Nous Portal" and "🏢Hostinger🖥️VPS". The no-value `hostPick` option's value changes to that text too, but the script uses selectedIndex, so nothing breaks.
   - Where-badges read "☁️☁️ Orgo box⌨️ terminal" (memory1-fact-390.png).
   - Links also land inside `<label>` (234) and `<summary>`, so tapping the word no longer toggles the control or section.
5. **Card meanings:**
   - Nous Portal "gives Hermes access to Nous models". On this page it also routes GLM 5.2, so "models through Nous" is closer.
   - Cron "A setting that runs a task…". It's a scheduler, not a setting.
   - Every other card matches the page, course-map.json and the docs:
     - gateway passes messages between the chat app and Hermes;
     - a pairing code approves a chat;
     - /sethome sets the home chat;
     - a profile is a separate named Hermes setup;
     - Honcho is a memory provider;
     - MCP connects outside tools;
     - Composio connects apps.
   - The BotFather icon is the emoji 🤖👑, not Telegram's art.
   - Words per card: 22–33, under the ~30 target except gateway (33) and token (32).
6. **The review-8 minors are mostly not fixed** (table below).

## Cards: fit and behaviour (all 22, both sizes)
- I placed each card at the worst spot (bottom-right) and checked it at both sizes:
  - At 1400 it sits at 1048–1388 × 552–862. At 390 it sits at 38–378 × 496–806.
  - It never leaves the screen and never needs inner scrolling.
  - Focus moves to Close.
  - Escape closes it, and the Close button closes it too.
- The Glossary has 22 cards (glossary-390.png, glossary-1400.png).

## Paste test, terminal copy boxes (zsh -f, throwaway HOME, nano stubbed)

| Copy box (clipboard text) | Links in box | zsh -n | Run |
|---|---|---|---|
| Chat apps › Store the bot token: `hermes gateway setup` | 0 | ok | command not found: hermes |
| Chat apps › Restart the gateway: `hermes gateway restart` | 0 | ok | command not found: hermes |
| Squads › Give each agent a role: `hermes profile create researcher` | 0 | ok | command not found: hermes |
| Guardrails › Allowlist chat users: `nano ~/.hermes/.env` | 0 | ok | nano gets $HOME/.hermes/.env |

Copy boxes are intact. Only the plain-text commands break (Major 3).

## Review-8 minors

| # | Item | Status | Evidence (minors.txt) |
|---|---|---|---|
| 1 | Guardrails 5 action vs card | **Not fixed** | Action is about config.yaml approvals.mode, but the card is still "Discord / Telegram no allowlist" |
| 2 | Squads 2 per-profile model | **Fixed** | "Run the documented setup command (for example, researcher setup)" matches the docs (`mybot setup`). The `<profile>` placeholder is eaten as an HTML tag, but the sentence still reads |
| 3 | Tools 1 Composio check | **Not fixed** | Still broken still sends people to the MCP page, which has 0 Composio mentions |
| 4 | Vague fix lines | not re-checked (not in the round-9 list) | |
| 5 | Backticks in commands | **Not fixed** | 9 in-scope steps still show literal backticks |
| 6 | <your-id> | **Fixed** | Now "your number from @userinfobot"; 0 hits in the page |
| 7 | Duplicate SOUL card | **Not fixed** | Memory 1 shows "SOUL.md example" twice |
| 8 | Squads routing | not in the round-9 list | |
| 9 | Guardrails 2 worked line | **Not fixed** | Still "opens without displaying its contents in chat" |
| — | Guardrails 3 two actions | **Not fixed** | Unchanged |

## Regression tests (item 8)

| Test | Result | Expected |
|---|---|---|
| terms.js | 18/22 clicked (never linked in steps: topics, vps, mcp, squad), 0 unlinked, 0 bad cards, glossary 0 missing | ✓ (blind to SVG and to the eaten character) |
| rules.js | 45 steps, 0 missing badge/worked, 0 bare terminal, 0 errors | ✓ |
| allsteps.js | 45 steps, 0 empty, 0 copy broken, 0 errors | ✓ |
| generic.js | 0 / 0 / 0 | ✓ |
| stagebox.js (from review/r2) | 3/3 distinct in the 5 changed stages, 0 dead; Install, Model and Chat apps 0 nodes (same as baseline) | ✓ |
| clicktest.js | 186 tested, 4 dead (the known Library tabs), 0 script errors | ✓ |
| jscheck.py | ALL SCRIPTS OK | ✓ |

**Missing guards:** terms.js should also assert that:
- (a) no `.term-link` sits inside `svg`, `option` or `.where-badge`;
- (b) the page's text with links removed matches the shipped text, so no characters are lost;
- (c) the visible commands in fix text stay whole.

## Anti-patterns (57 list)
- **Broken Error Recovery (High):** fix commands that no longer copy cleanly (Major 3).
- **Missing Feedback (High):** diagram labels with words missing (Major 2).
- **Inconsistent Patterns (Medium):** emoji in form options and doubled badge icons.
- No deceptive, urgency or consent patterns.
- UX score: not applicable, since this is not a the business client site.

FAIL
