# Claude review 3: hermes-field-study.html + runbook.html (independent, 2026-12-10)

**TL;DR:** The stage boxes, step scroll and runbook overflow are now fixed. All 10 Telegram Copy buttons are broken, and 25 of 48 "Something went wrong?" panels are empty. FAIL.

Method: I clicked through the pages in Playwright Chromium at 1400x900 and 390x844. Scripts, logs and screenshots are in `scratchpad/review/r3/` (boxes.js, tg.js, host.js, uhoh.js, copy2.js, copyall.js, misc.js, rb.js, rb2.js). A cross-model check ran with `codex exec --sandbox read-only` (codex-out.txt). Codex independently confirmed findings 1, 3, 4 and 5. Its claim that the step 8 badge stays on Orgo was wrong: the browser shows the badge follow the chosen host.

## Blocker

1. **Every Telegram Copy button does nothing and throws a script error.**
   - Repro: Chat apps › any of the 10 steps › Copy, at both viewports. The button stays "Copy" and the clipboard is unchanged. The page logs `Unexpected end of input` on each click.
   - Cause: the generator writes `onclick="copyButton(this, "/newbot")"`, putting JSON double quotes inside a double-quoted attribute. The DOM shows the broken result as `onclick="copyButton(this, " hermes="" gateway="" setup")"`.
   - The other 11 Copy prompt buttons work: they show "Copied ✓", copy the right text and reset after 2 s.
   - Anti-pattern: **Missing Feedback** (High).
   - Evidence: copy2.js, copyall.txt, copy-1400.png.
2. **"Something went wrong?" opens an empty panel on 25 of 48 steps.**
   - Repro: Install › Install Hermes desktop › Something went wrong?. The panel reads "Install Hermes desktop › Troubleshooting / What do you see?" with no symptoms and no way forward. Same at 390.
   - Affected: Install 3/5, Model 3/5, Memory 3/5, Tools 3/5, Squads 5/5, Guardrails 3/5, Sell it 5/5.
   - The PRD needs an uh-oh exit on every action screen and no dead ends.
   - Anti-pattern: **Broken Error Recovery** (High).
   - Evidence: uhoh-1400.txt, uhoh-390.txt, uhoh-empty-Install.png, uhoh-empty-Squads.png.

## Major

3. **The Telegram pairing step contradicts the setup step.**
   - Step 5 has the user enter their allowed Telegram user ID in `hermes gateway setup`.
   - Step 8 then says "Send the bot any message. It replies with a pairing code."
   - The Hermes docs (messaging page, "DM Pairing (Alternative to Allowlists)") say pairing codes go only to *unknown* users. An allowlisted user never gets a code.
   - Step 8's fix ("No pairing code arrives → check gateway, retry") loops.
   - Step 7's exit also treats a pairing code as an error ("check with your installer").
   - Repro: Chat apps › Start your bot chat, then › Pair and allowlist yourself, at 1400. Evidence: tg-1400-7.png, tg-1400-8.png.
4. **Step 4's only copy box is `/revoke`.**
   - Repro: Chat apps › Copy the bot token, at 1400.
   - The step's action is "keep the token private", but its copy box (once fixed) puts BotFather's revoke command in the main slot. Sending it kills the token the user is about to paste into the wizard.
   - The copy box should hold only what a person types on the happy path.
   - Anti-pattern: **Destructive Defaults** (High).
   - Evidence: tg-1400-4.png.
5. **The where-you-are badges are still wrong (hard rule 1).**
   - Steps 1–4 read "🧭 Browser · Telegram app → BotFather chat", but the step's own picture says "📱 Phone". This was already flagged in review 2.
   - Steps 5 and 6 are terminal-only, yet they show "📱 Phone · Telegram app" above the terminal badge, so the user can't tell where to type `hermes gateway setup`.
   - Repro: Chat apps › Store the bot token, at 1400 and 390. Evidence: tg-1400-5.png, tg-390-5.png, tg-390-1.png.
6. **The setup wizard asks for a Telegram user ID, but the page never says how to get one (hard rule 2).**
   - The Hermes Telegram docs say to message @userinfobot and note that the ID is a number, not the username. A non-coder stalls at this prompt.
   - Repro: Chat apps › Store the bot token.
7. **Four exits say "check with your installer".** These are on steps 5, 6, 7 and 9, and this audience follows the guide alone, so there is no installer to ask. It is a dead end. Step 10's exit names "Telegram bot silent in troubleshooting" but gives no link.
8. **Install and Model still show the OpenClaw "Do Everything" security prompt as their course picture** (old #4, partly fixed). Guardrails now fits, and Chat apps has its own flow picture.
   - Repro: Install › Choose Orgo cloud; Model › Primary model, at 1400.
   - Evidence: box-1400-Install-0.png, box-1400-Model-0.png.
9. **Install steps 3–5 don't meet the hard rules.** They have no where-badge, no copy box and no "You'll know it worked" line. "Install Hermes desktop" just says "Use the desktop install flow shown in session 5." This is on the main path, right after Start here. Repro: Install › Install Hermes desktop. Evidence: uhoh-empty-Install.png.

## Minor

10. **Start here leaves the page.** It goes to `runbook.html#orgo`, the older format with bold "Where:" text, not field-study step 1. It also ignores a saved Hostinger or Mac choice. Evidence: starthere-1400.png.
11. **Host tabs don't look clickable.** Orgo, Hostinger and Mac are `cursor: default` buttons. The CSS styles `.host-tabs span`, not `button`. They do work: the badge updates and the choice survives step changes and reloads (`fieldStudyHost` in localStorage).
12. **Mismatched symptom text.**
    - Step 7's symptom says "Bot never answers /start", but the step sends "Hi Hermes".
    - Memory › Interview for USER.md describes a missing *skill*.
    - Model › Turn on device code repeats the sign-in symptom text.
13. **Step 8 has two actions:** message on the phone, then approve in the terminal (hard rule 3).
14. **Runbook prompt boxes on phone are one long line (up to 1693 px).** The box scrolls inside itself and the Copy pill covers the text. The page itself doesn't scroll sideways. Evidence: rb-390-code.png.

## Checks that passed
- **Stage boxes:** every box in all 8 stages opens its own result with its own breadcrumb, at both viewports. Chat apps has 5/5 distinct; the rest have 3 boxes plus an enlarge-image each (boxes-1400.txt, boxes-390.txt).
- **Uh-oh flow on the other 23 steps:** each shows that step's own symptom. Clicking it shows fix steps, "Still broken · next check" and "Back to this step". Back returns to the same breadcrumb with the heading on screen, at both viewports.
- **Hermes commands match the docs:**
  - `hermes gateway setup` (the wizard asks for the token and allowed user IDs)
  - `hermes gateway restart`
  - `hermes gateway status`
  - `hermes pairing approve telegram CODE`
  - `hermes pairing list`
  - `/sethome`
- **BotFather order is right:** /newbot → name → username ending in "bot" → token, and the token goes only into the wizard.
- **Every Telegram step has a "You'll know it worked" line.**
- **Runbook doesn't scroll sideways:** scrollWidth equals the viewport at 1400 and 390, on every anchor and with everything expanded.
- **No script errors on load or navigation.** The only error comes from the broken Copy buttons.
- **No timestamps** on the home or stage views.
- **No tokens, IDs or emails in the field study.** The runbook has only the placeholder IDs 1234…. "the owner" and "the business" appear only in hidden embedded data; I checked that they never render, including with the Library fully expanded.
- **61 words on load.** No horizontal overflow on the field study.

## Fixed since review 2
- Fixed:
  - #1 Telegram rewrite: 10 steps with badges, worked lines and their own uh-oh.
  - #2 stage boxes now distinct.
  - #3 runbook sideways scroll.
  - #6 the uh-oh now shows that step's symptom and the right "Back to this step" for the steps that have one.
  - #8 step-card scroll: the heading lands at y=132–446.
- Partly fixed: #5 badges (still Browser for the Phone app, and Phone shown on terminal steps); #7 pictures (Install and Model still wrong).
- Not re-checked: #4 runbook uh-oh distinctness, #9 runbook breadcrumb.

FAIL
