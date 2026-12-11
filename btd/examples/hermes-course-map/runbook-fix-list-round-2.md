# Fix list, round 2: personal Hermes runbook + Discord module (Dec 10, 2026)

Source: the owner shared a "Hermes Messaging Channels Setup Guide" (https://snowy-charm-bhez.here.now/, author unknown, updated June 2026). Borrow its structure, not its text. Credit it as a reference; check every fact against the official Discord and Hermes docs before using it.

1. **Two ways for each step.** Each runbook step gets a short "Let the agent do it" prompt (copy button) and, below it, the manual steps. the owner still does the Learn steps by hand; the prompt is the fallback.
2. **Quick-rules card on top.** Three one-line rules before step 1 (talk in #hermes only; allowlist your own Discord account; secrets only into helpers).
3. **Copy-ready allowlist examples.** Show the Discord allowlist config as a code block with placeholder IDs (never real ones) and say where to copy the real ID from.
4. **Troubleshooting under each risky step** (bot online but silent, wrong channel, missing intents, device-code sign-in blocked).
5. **Official links at the end**: Discord developer docs and Hermes docs used for each step.
6. **modules/discord-bot.md**: rewrite with the same shape (rules, agent prompt, manual steps, troubleshooting, sources), checked against official Discord docs.
