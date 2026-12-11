# Claude review 4: hermes-field-study.html + runbook.html (independent, 2026-12-10)

**TL;DR:** Copy buttons, picture boxes, the pairing flow, badges on the Telegram steps and host tabs all work now. Three majors remain: a fake user ID in a Copy box, a "do it again, restart the gateway" fallback on 25 steps, and Install/Model steps that don't follow the hard rules. FAIL.

Method: I clicked through the page in Playwright Chromium at 1400x900 and 390x844 (file://). Scripts, logs and screenshots are in `/private/tmp/claude-501/s/SESSION/scratchpad/review/r4/`: boxes.js, uhoh.js, tg.js, steps.js, host2.js, generic.js, copyall.js, misc.js, rb.js and rb2.js. I re-fetched the Hermes docs with curl (doc-tg.html.txt, doc-msg.html.txt, doc-inst.html).
Cross-model check: **not done.** The `codex exec --sandbox read-only` run was denied by the permission system, so these findings come from one model only.

## Blocker
None.

## Major

1. **Chat apps › Get your Telegram user ID: the Copy box holds the placeholder `<your-id>`.**
   - Repro: Chat apps › Get your Telegram user ID › Copy, at 1400 and 390.
   - The line above it says "copy that number". The Copy button sits right under that instruction, so clicking it puts the fake ID on the clipboard and overwrites the real ID the user just copied from @userinfobot.
   - The wizard in the next step then allowlists <your-id>. The real user's "Hi Hermes" gets a pairing code or nothing.
   - This breaks the hard rule that copy boxes hold only text the person types, and hard rule 5 (long IDs).
   - Evidence: tg-1400-5.png, tg-390-5.png, copyall.txt (clip="<your-id>").
2. **The generic fallback "This step did not work" on 25 of 45 steps gives a fix that is wrong for most of them.**
   - The fix reads: "Do the step once more … Still stuck: restart the gateway (hermes gateway restart)". "Still broken" then says "Check the gateway logs" and gives no command.
   - Repro: Install › Install Hermes desktop › Something went wrong? › This step did not work, at 390. The fix tells the user to restart a gateway for Hermes, which isn't installed yet.
   - The same fix appears on Sell it › Pick a customer outcome, Squads › Give each agent a role, Model › Pick GPT-5.5 Fast, and others (list in uhoh-1400.txt).
   - This isn't a dead end any more, but it is not "pick what you see → fix" (PRD point 4).
   - Anti-pattern: **Broken Error Recovery** (High). The symptom is literally "an error occurred".
   - Evidence: fix-390-Install-3.png, still-390-Install-3.png, uhoh-1400.txt, uhoh-390.txt.
3. **Install and Model steps still miss the hard rules (rules 1, 2, 4, 6) on the main path.**
   - Badges and "You'll know it worked" lines:
     - Install 1 (Choose Orgo cloud) and Install 2 (Use a non-admin account): no badge and no "You'll know it worked". Each repeats the same sentence twice.
     - Install 5 (Check gateway health): no badge and no worked line. It says "your selected host terminal" and has no host tabs.
     - Model 1–5: no badge, no Copy box and no worked line on any of them. "Turn on device code" doesn't say where the setting lives.
   - Install 3 (Install Hermes desktop):
     - Its badge is "🖥 Your chosen host" with the Mac Terminal icon, which is not one of the named places.
     - It says "Open the Hermes installer from the selected host setup page". The only Copy box is the docs home page URL.
     - The Hermes install docs say the Desktop bundle is macOS 13+ or Windows 11 only. Linux hosts (Orgo, Hostinger) use the CLI install script, which the step never gives.
   - Install 4: its badge is "🔐 Hermes sign-in screen" (not a named place), and it says "the intended provider" without naming one.
   - Repro: Install › each card, and Model › each card, at 1400.
   - Evidence: steps-Install.txt, steps-Model.txt, step-1400-Install-3.png, step-1400-Model-1.png.

## Minor

4. **Start here still leaves the page** for runbook.html#orgo and ignores the saved host (starthere-1400.png, starthere-390.png).
5. **Runbook prompt boxes on phone:** 13 `pre` boxes, up to 1604 px wide, scroll inside themselves. The page itself doesn't scroll sideways: scrollWidth is 390 and 1400 on every anchor and with everything expanded (rb.txt, rb2.txt).
6. **Chat apps › Start your bot chat:**
   - The fix says "Your /start gets a code", but the step sends "Hi Hermes".
   - It also says "in the terminal you picked" instead of naming the saved host. The host is in localStorage, so the page could name it.
   - Evidence: fix-390-Chatapps-8.png.
7. **Chat apps › Test one private message** still says "open Telegram bot silent in troubleshooting" with no link (generic.js controls list).
8. **Old symptom text is unchanged:**
   - Memory › Interview for USER.md still describes a missing "saved skill".
   - Model › Turn on device code repeats the sign-in description.
9. **Hidden embedded data** contains "the owner's user ID" and "the business". It doesn't render, but it is visible in view-source if the page is ever published.

## Checks that passed
- **Picture boxes:** every box in all 8 stages opens its own step or panel with its own breadcrumb, at 1400 and 390. Install 4/4, Model 3/3 and Chat apps 5/5 are distinct; the rest are 4/4 including enlarge. No dead clicks (boxes-1400.txt, boxes-390.txt).
- **Install and Model pictures** are now drawn clickable flows: "Pick host → Install Hermes → Sign in → Gateway running" and "Codex → Nous Portal → GLM 5.2" (stage-1400-Install.png).
- **Uh-oh flow:** every one of the 45 steps has a symptom. Each fix shows "Still broken · next check" and "Back to this step". Back returns to the same breadcrumb with the heading on screen, at both viewports.
- **Copy buttons:** 22/22 show "Copied ✓", copy the right text and reset to "Copy" after about 2.6 s (copyall.txt, host2-*.txt).
- **Telegram flow (10 steps):**
  - Badges: steps 1–5 and 8–10 show 📱 Phone · Telegram app (→ chat named). Steps 6–7 show only the host badge.
  - No bare "terminal" in the step bodies.
  - BotFather order is /newbot → name → username ending in "bot" → token. Step 4 has no Copy box, and /revoke appears only as text in its uh-oh.
  - The token goes only into `hermes gateway setup`. The user ID comes from @userinfobot before the wizard. Pairing appears only as an uh-oh.
  - Every step has a "You'll know it worked" line.
- **Host tabs** have cursor:pointer. The choice updates the badge, carries over from step 6 to step 7 and survives a reload (host2-1400.txt, host2-390.txt).
- **Hermes commands match the docs** (curl, 2026-12-10):
  - `hermes gateway setup`, `restart` and `status`
  - `hermes pairing approve telegram CODE` and `hermes pairing list`
  - `/sethome`
  - Docs Step 4 "Find Your User ID" names @userinfobot and a numeric ID.
- **No script errors** at either viewport. 61 words on load, and no horizontal overflow on the field study.
- **No real tokens, emails or IDs** in either file (grep for token, email and key patterns).
- **Builder guard** allsteps.js: 45 steps, 0 empty, 0 copy broken, 0 errors. Note: it counts chips only, so it can't catch findings 1 or 2.

## Anti-patterns observed (57 list)
- **Broken Error Recovery (High):** the generic fallback (Major 2).
- **Assumption of Context (Medium):** "the selected host setup page" and "the terminal you picked".
- **Jargon Overload (Medium):** Model steps such as "device code authorization for Codex" and "Fast reasoning at High effort", with no glossary pop-up seen.
- **Dead Ends (Medium):** step 10's troubleshooting reference has no link.
- None of the Critical deceptive, urgency or consent patterns appear.
- UX score: not applicable, since this is not a the business client site.

## Review-3 items

| # | Item | Status |
|---|------|--------|
| 1 | Telegram Copy buttons broken | **Fixed:** all show "Copied ✓", copy and reset |
| 2 | Empty uh-oh panels (25) | **Partly:** none empty now, but 25 get a generic fix that is wrong at that point (Major 2) |
| 3 | Pairing contradicts setup | **Fixed:** user-ID step added, pairing only as an uh-oh |
| 4 | /revoke in a Copy box | **Fixed** |
| 5 | Phone vs Browser badges | **Fixed** for Telegram; Install and Model badges are still wrong (Major 3) |
| 6 | No way to get the user ID | **Fixed**, but the new step's Copy box holds a fake ID (Major 1) |
| 7 | "Check with your installer" exits | **Fixed:** removed; step 10 still has an unlinked reference (Minor 7) |
| 8 | Install/Model show the OpenClaw picture | **Fixed:** drawn clickable flows |
| 9 | Install steps miss the hard rules | **Partly:** steps 3–4 got a worked line and a badge, but the badges aren't named places; steps 1, 2 and 5 still miss them; Model has the same gap |
| 10 | Start here leaves the page | **Not fixed** |
| 11 | Host tabs don't look clickable | **Fixed** |
| 12 | Mismatched symptom text | **Partly:** step 8 still says "/start"; USER.md and device-code text unchanged |
| 13 | Step 8 has two actions | **Fixed** |
| 14 | Runbook prompt boxes on phone | **Not fixed** (minor); the page itself has no sideways scroll |

## Done gate
- ✓ Dry run: clicked in Chromium at both viewports (scripts above).
- ❌ RCA guard: allsteps.js checks only that something exists, not that it is relevant. It passes with Majors 1 and 2 present.
- Lint: not applicable (static HTML, no linter for these files).
- ✓ Tests: `node tests/allsteps.js <page>` gives 45 steps, 0 empty, 0 copy broken, 0 errors.

FAIL
