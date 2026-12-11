# Claude review 2: hermes-field-study.html + runbook.html Telegram (independent, 2026-12-10)

Every check below was made by clicking in Playwright at 1400x900 and 390x844. Scripts and screenshots are in scratchpad/review/r2/.

1. **Field study, Chat apps steps (Create a Telegram bot, Store the bot token, Pair your Telegram chat, Test one private message): not rewritten.** Each step is one sentence. There is no where-you-are badge, no BotFather questions (name, username ending in bot, token into secrets helper), no "you'll know it worked" line and no uh-oh exit. They should meet the PRD hard rules, as the runbook mostly does. **Blocker.**
2. **Stage diagram boxes, all 8 stages (old #1): not fixed.** The 3 boxes in each stage open identical content: 1 distinct result out of 3 clicks, every stage. The breadcrumb doesn't change. Each box should open its own view. **Blocker.**
3. **Runbook at 1400 and 390 width: page scrolls sideways.** Step cards are 1708px wide (scrollWidth 1892 on desktop, 1728 on phone), so step text is cut off on phone. Nothing should overflow. **Blocker.**
4. **Runbook Telegram: every "Something went wrong?" opens the same thing.** All 10 buttons give the same result. Each should open that step's symptom. **Major.**
5. **Runbook Telegram badges:**
   - Steps 1–4 say "Browser · Telegram app"; it's an app, not a browser.
   - "Browser · Hermes secrets helper" and "Hermes setup screen" never say which site or terminal.
   - The badges are bold text, not coloured.
   - /newbot, My Hermes and my_hermes_bot have no copy box.
   **Major.**
6. **Field study "Something went wrong?" on a Telegram step (old #2): partly fixed.** No timestamps now, but it lists every Chat apps symptom, Discord ones included, as a fully expanded text wall. Each fix says "Go back to step 1", even when you came from step 2. **Major.**
7. **Stage pictures (old #4): not fixed.**
   - Guardrails' diagram is now the Install one.
   - Model reuses Install's security-prompt board.
   - The Chat apps image shows identity questions, not Telegram.
   **Major.**
8. **Clicking a step card (old #5): not fixed.** The step heading lands at y=999 on a 900px screen. The view should scroll to the step. **Major.**
9. **Runbook breadcrumb:** it reads "Install" on the Chat apps stage. **Minor.**
10. **The click tester still tests only 18 items on the field study and passes it.** Don't treat it as a gate. **Minor.**

Fixed: Guardrails copy prompts (old #3), step text wall (old #6), home model boxes now scroll, phone title overlap (old #8). No script errors, 61 words on load, no timestamps on the main path.

FAIL
