# Claude review 5: hermes-field-study.html + runbook.html (independent, 2026-12-10)

**TL;DR:** The fake ID is gone, Install and Model now have badges, host tabs and worked lines, and Install 3 gives the right CLI and DMG routes. But the generic gateway advice moved one click deeper: "Still broken" says "Check the gateway logs" on 40 of 45 steps, including before Hermes is installed. The 25 steps after Chat apps still break the hard rules, and the install path skips the documented shell reload. FAIL.

Method: I clicked through the page in Playwright Chromium (file://) at 1400x900 and 390x844. For each of the 45 steps I opened it, then Something went wrong?, then each symptom, then Still broken, then Back to this step. Both viewports give identical content.

- Scripts and logs: `/private/tmp/claude-501/s/SESSION/scratchpad/review/r5/`. They are dump.js (dump-1400.txt, dump-390.txt), tabs.js, boxes.js, copyall.js, reset.js and misc.js.
- Docs: I re-fetched them with curl into doc-*.html and doc-*.txt.
- Cross-model (Codex, read-only): **not done.** The first try was blocked by the install-gate hook, because the prompt text contained the curl one-liner. The retry was denied by the permission classifier. These findings come from one model only.

## Blocker
None.

## Major

1. **The generic gateway fallback moved from the symptom to "Still broken". It now appears on 40 of 45 steps, including before Hermes exists.**
   - Repro (1400 and 390): Install › Install Hermes desktop › Something went wrong? › Installer command did not finish › Still broken · next check.
   - The panel opens with "Check the gateway logs, then repeat the fix above and retry this step." There is no gateway yet, no log command or path is given, and "repeat the fix above" loops back to the same fix.
   - The same line appears on Install 2–5, all of Model except 1–2, all 10 Telegram steps (BotFather, @userinfobot) and every Memory, Tools, Squads, Guardrails and Sell it step. For example: Sell it › Pick a customer outcome → "Check the gateway logs".
   - The claim "no gateway advice before Hermes is installed" is false at this level.
   - Anti-pattern: **Broken Error Recovery (High).**
   - Evidence: still-390-Install-3.png, dump-1400.txt and dump-390.txt (grep "Check the gateway logs" finds 40).
   - Cross-wired "Still broken" panels:
     - Install 1 (Choose Orgo cloud) shows the symptom "Hermes install command fails".
     - Memory 1 shows "USER.md is not updated…" with "The saved skill is absent from the skills list".
     - Model 1–2 show "Model calls fail … while the gateway remains online".
2. **The 25 steps in Memory, Tools, Squads, Guardrails and Sell it still miss hard rules 1, 3 and 6.**
   - None has a where-badge or a "You'll know it worked" line (dump: BADGES [] and no worked line on steps 21–45).
   - Several are statements, not one action:
     - "Separate profile context prevents role instructions from blending" (Squads 4)
     - "Agent profiles can use different models for their roles" (Squads 2)
     - "The course recommends a dedicated non-admin user" (Guardrails 3)
   - Memory › Connect Honcho with OAuth says "Settings → Memory and Context" without naming the app or place.
   - The PRD says "every step". Review 4 checked only Install and Model, so this is newly reported, not a regression.
   - Repro: any card in those 5 stages, at 1400 and 390.
3. **The install path skips the documented shell reload, and no symptom covers "hermes: command not found".**
   - Docs, Installation › After Installation: run `source ~/.bashrc` (or ~/.zshrc). The first line of the docs' troubleshooting table is "hermes: command not found → Reload your shell".
   - The page has 0 occurrences of "source ~/.bashrc", "command not found" or "hermes doctor".
   - Install 3 promises "the hermes command is available". In the same Orgo or Hostinger terminal, Install 4's `hermes setup --portal` can fail with command-not-found. Its only symptom is "Portal sign-in did not complete", so the learner has no matching path.
   - Repro: Install › Connect model access › Something went wrong?, at 1400 and 390.

## Minor

4. **Install 3 on the Mac Terminal tab** puts two routes in one step: the DMG (a Finder action under a "Mac Terminal" badge, with no download link) and the CLI. Its title "Install Hermes desktop" is wrong for the Orgo and Hostinger tabs, which install the CLI. Evidence: install3-390-Mac.png.
5. **Install 2 "Use a non-admin account"** isn't actionable for a non-coder. It gives no command to check or switch accounts, and "standard Hermes runtime account" is jargon (**Jargon Overload**, Medium). Its symptom "Terminal account is administrator" is fine.
6. **Install 1's only symptom** ("Orgo terminal rejects admin work") belongs to step 2, not to choosing Orgo.
7. **Install 5's worked line** "The status output reports the gateway state" is true even when the gateway is down. The Telegram gateway is only configured later, in Chat apps 6.
8. **Model 2 "Turn on device code"** still doesn't say where the setting lives in ChatGPT. It comes after step 1, whose symptom depends on it. Model 3 "Fast reasoning at High effort" and Model 4–5 "backup or fallback via hermes model" are ⚠️ unverified: they aren't in the three docs pages checked.
9. **Old text, unchanged:**
   - Chat apps 8's fix says "Your /start gets a code" (the step sends "Hi Hermes") and "in the terminal you picked".
   - Chat apps 10 says "open Telegram bot silent in troubleshooting" with no link (**Dead Ends**, Medium).
   - Memory 2's symptom text is about a "saved skill".
10. **Start here** still leaves the page for runbook.html#orgo at both viewports (starthere-1400.png, starthere-390.png).
11. **Runbook prompt boxes:** 13 of 14 `pre` boxes scroll inside themselves at 390, up to 1636 px wide. The page itself has no sideways scroll on any anchor.

## Checks that passed
- **Picture boxes:** every box in all 8 stages opens its own step or panel with its own breadcrumb, at 1400 and 390. Install 4/4, Model 3/3, Chat apps 5/5 and 4/4 elsewhere, all distinct, 0 dead (boxes-1400.txt, boxes-390.txt).
- **Uh-oh flow:** every step has one step-specific symptom. "This step did not work" appears 0 times. Back to this step returns the same breadcrumb with the heading on screen, 45/45 at each viewport.
- **Copy:** 26/26 buttons copy the right text. reset.js shows "Copied ✓" from 100 ms to 1.5 s and "Copy" again by 2.5 s. Every copy box holds typed text only: /newbot, My Hermes, my_hermes_bot, /start, hermes commands, Hi Hermes, /sethome and prompts.
- **Fake ID:** 0 occurrences of <your-id>. The user-ID step's Copy box is `/start` for @userinfobot.
- **Install and Model rules:**
  - All 10 steps have a named where-badge: Browser · Orgo, Browser · ChatGPT, or host tabs for Orgo box terminal, Hostinger terminal and Mac Terminal. The tabs switch the badge and text.
  - Each step has one Copy box and a worked line.
- **Install 3 routes:** Orgo and Hostinger get the CLI installer. Mac gets DMG for Apple Silicon macOS 13+, else the CLI. Both match the docs.
- **Commands match the docs** (curl, 2026-12-10): the installer one-liner, `hermes setup --portal`, `hermes model`, `hermes gateway setup/status/restart`, `hermes pairing approve telegram CODE`, `hermes pairing list`, `/sethome` and @userinfobot.
- **Names:** grep for owner, [business names], the business, the business and  finds 0 in both files.
- **Script errors:** 0 at both viewports. 30 words on load, and no horizontal overflow on the field study.

## Anti-patterns observed (57 list)
- **Broken Error Recovery (High):** Major 1. This blocks on its own.
- **Jargon Overload (Medium):** Install 2, Model 3.
- **Dead Ends (Medium):** Chat apps 10.
- **Assumption of Context (Medium):** "the terminal you picked", "intended app account" and "intended prompt or skill".
- None of the Critical deceptive, urgency or consent patterns appear.
- UX score: not applicable, since this is not a the business client site.

## Review-4 items

| # | Item | Status |
|---|------|--------|
| M1 | Fake ID `<your-id>` in a Copy box | **Fixed** |
| M2 | Generic "This step did not work" with gateway advice | **Partly:** the symptom chips are now step-specific, but "Still broken" carries "Check the gateway logs" on 40/45 steps, including pre-install (Major 1) |
| M3 | Install and Model hard rules | **Fixed** for badges, one Copy box and worked lines. The shell reload is missing (Major 3), and two minor wording issues remain (4, 5) |
| 4 | Start here leaves the page | **Not fixed** |
| 5 | Runbook prompt boxes on phone | **Not fixed** (minor); no page-level sideways scroll |
| 6 | Chat apps 8: "/start" and "terminal you picked" | **Not fixed** |
| 7 | Chat apps 10: unlinked troubleshooting reference | **Not fixed** |
| 8 | USER.md "saved skill" and device-code text | **Partly:** the device-code symptom is new; the USER.md text is unchanged |
| 9 | Hidden personal and business names | **Fixed** (grep 0) |

## Done gate
- ✓ **Dry run:** clicked in Chromium at both viewports (dump.js, boxes.js, tabs.js, copyall.js, reset.js and misc.js in r5/).
- ❌ **RCA guard:** generic.js and allsteps.js inspect only the first-level symptom. Neither opens "Still broken", so both pass with Major 1 present.
- **Lint:** not applicable (static HTML).
- ✓ **Tests:** copyall gives 26 ok and 0 bad; boxes give 0 dead; 0 page errors.

FAIL
