# Hermes setup runbook

[← Course Map](hermes-field-study.html) · [Quiz →](quiz.html)

## Chat apps

Do Telegram first, then Discord, Slack, and iMessage. Keep tokens and passwords out of chat. Only enter secrets into the reviewed secrets helper. Each step ends with proof and a troubleshooting path.

### Telegram · complete first

1. **Where: Browser · Telegram app → BotFather chat.** Send `/newbot`. **Worked:** BotFather asks for a name. **Uh-oh:** [Telegram bot setup](troubleshooting.json). [Telegram Bot docs](https://core.telegram.org/bots)
2. **Where: Browser · Telegram app → BotFather chat.** For the name question, type `My Hermes`. **Worked:** BotFather asks for a username. **Uh-oh:** [Telegram bot setup](troubleshooting.json).
3. **Where: Browser · Telegram app → BotFather chat.** For the username question, type `my_hermes_bot`; if taken, add digits before `bot`. **Worked:** BotFather confirms the bot. **Uh-oh:** [Telegram bot setup](troubleshooting.json). [Hermes Telegram docs](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/telegram)
4. **Where: Browser · Telegram app → BotFather chat.** Copy the token BotFather sends; keep it private. **Worked:** token is ready for the secrets helper. **Uh-oh:** use BotFather `/revoke` if exposed.
5. **Where: Browser · Hermes secrets helper.** Paste the token only into the reviewed helper as `TELEGRAM_BOT_TOKEN`; never into chat. **Worked:** helper confirms saved. **Uh-oh:** stop if no reviewed helper exists.
6. **Where: Browser · Hermes setup screen.** Choose Telegram and restart the Hermes gateway. **Worked:** setup confirms restart. **Uh-oh:** [Telegram gateway](troubleshooting.json). [Hermes Telegram docs](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/telegram)
7. **Where: Phone · Telegram app → your bot chat.** Send `/start`. **Worked:** Hermes shows a pairing code. **Uh-oh:** [Telegram pairing](troubleshooting.json).
8. **Where: Browser · Hermes setup screen.** Enter the pairing code and approve your own account. **Worked:** your account shows approved. **Uh-oh:** request a fresh code in the bot chat.
9. **Where: Phone · Telegram app → your bot chat.** Send `/sethome`. **Worked:** Hermes confirms this home chat. **Uh-oh:** [Telegram home chat](troubleshooting.json).
10. **Where: Phone · Telegram app → your bot chat.** Send `Hi Hermes`. **Worked:** the bot replies. **Uh-oh:** [Telegram bot silent](troubleshooting.json).

### Discord

1. **Where: Browser · Discord Developer Portal.** Create an application and add its bot. **Worked:** its Bot page appears. **Uh-oh:** [Discord app missing](troubleshooting.json). [Hermes Discord docs](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/discord)
2. **Where: Browser · Discord Developer Portal → Bot.** Enable the intents named in Hermes docs. **Worked:** required intents are on. **Uh-oh:** [Discord bot silent](troubleshooting.json).
3. **Where: Browser · Discord Developer Portal → OAuth2.** Invite the bot with View Channel, Send Messages, and Read Message History; no Administrator. **Worked:** bot joins your server. **Uh-oh:** [Discord invite](troubleshooting.json).
4. **Where: Browser · Hermes secrets helper.** Save the bot token in the reviewed helper only. **Worked:** helper confirms saved. **Uh-oh:** stop if no reviewed helper exists.
5. **Where: Browser · Hermes setup screen.** Allow your Discord user and restart the gateway. **Worked:** gateway is running. **Uh-oh:** [Discord gateway](troubleshooting.json).
6. **Where: Browser · Discord app → allowed channel.** Mention the bot in a harmless test. **Worked:** Hermes replies. **Uh-oh:** [Discord bot silent](troubleshooting.json).

### Slack

1. **Where: Orgo box terminal.** Run `hermes slack manifest --agent-view --write`. **Worked:** manifest file is created. **Uh-oh:** [Slack manifest](troubleshooting.json). [Hermes Slack docs](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/slack)
2. **Where: Browser · Slack API app page.** Create an app from a manifest; select workspace, paste manifest, review, Next, Create. **Worked:** app appears. **Uh-oh:** [Slack app creation](troubleshooting.json).
3. **Where: Browser · Slack API app → Install App.** Install it to your workspace. **Worked:** Slack confirms installation. **Uh-oh:** [Slack install](troubleshooting.json).
4. **Where: Browser · Hermes secrets helper.** Save the bot and app-level tokens in the helper only. **Worked:** helper confirms both saved. **Uh-oh:** stop if no reviewed helper exists.
5. **Where: Browser · Hermes setup screen.** Allow your Slack user and channel; restart gateway. **Worked:** gateway connects. **Uh-oh:** [Slack gateway](troubleshooting.json).
6. **Where: Browser · Slack app → allowed channel.** Send a harmless test. **Worked:** Hermes replies. **Uh-oh:** [Slack bot silent](troubleshooting.json).

### iMessage

1. **Where: Browser · BlueBubbles website.** Download and install BlueBubbles Server on an always-on Mac. **Worked:** setup wizard opens. **Uh-oh:** [BlueBubbles install](troubleshooting.json). [Hermes BlueBubbles docs](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/bluebubbles)
2. **Where: Mac · Messages app.** Sign in with your Apple ID. **Worked:** your conversations appear. **Uh-oh:** [Messages sign-in](troubleshooting.json).
3. **Where: Mac · BlueBubbles Server app → Settings → API.** Copy server URL and password privately. **Worked:** both values are available. **Uh-oh:** regenerate password if exposed.
4. **Where: Orgo box terminal.** Run `hermes gateway setup`; choose BlueBubbles and enter URL/password in setup. **Worked:** setup completes. **Uh-oh:** [BlueBubbles connection](troubleshooting.json).
5. **Where: Browser · Hermes setup screen.** Approve your sender when its pairing code arrives. **Worked:** sender is approved. **Uh-oh:** request a fresh code.
6. **Where: Phone · Messages app.** Send a test message. **Worked:** Hermes replies. **Uh-oh:** [iMessage bot silent](troubleshooting.json).

## Install branches

Choose one host branch before running host commands. Follow only that branch. The official Hermes installer is the source for installation commands; stop if it asks you to improvise or use root.

### Orgo

1. **Where: Browser · Orgo workspace.** Create a fresh Linux computer. **Worked:** its desktop opens. **Uh-oh:** [Orgo computer unavailable](troubleshooting.json).
2. **Where: Orgo box terminal.** Open Terminal inside the Orgo desktop. **Worked:** terminal prompt appears. **Uh-oh:** reopen the computer in Orgo.
3. **Where: Orgo box terminal.** Follow the [official Hermes installation guide](https://hermes-agent.nousresearch.com/docs/getting-started/installation) for Linux. **Worked:** Hermes setup starts. **Uh-oh:** stop if steps differ or request root.

### Hostinger

1. **Where: Browser · Hostinger hPanel.** Create or select your Linux VPS. **Worked:** VPS shows running. **Uh-oh:** [Hostinger VPS unavailable](troubleshooting.json).
2. **Where: Browser · Hostinger hPanel.** Open its browser terminal. **Worked:** server prompt appears. **Uh-oh:** use Hostinger's recovery console.
3. **Where: Hostinger terminal.** Follow the [official Hermes installation guide](https://hermes-agent.nousresearch.com/docs/getting-started/installation) for Linux. **Worked:** Hermes setup starts. **Uh-oh:** stop if steps differ or request root.

### Mac mini

1. **Where: Mac · System Settings → Users & Groups.** Create a standard user for Hermes. **Worked:** user appears in the list. **Uh-oh:** ask an administrator to create it.
2. **Where: Mac · sign-in screen.** Sign in to the Hermes user. **Worked:** its desktop opens. **Uh-oh:** restart and choose that user.
3. **Where: Mac Terminal.** Follow the [official Hermes installation guide](https://hermes-agent.nousresearch.com/docs/getting-started/installation) for macOS. **Worked:** Hermes setup starts. **Uh-oh:** stop if steps differ or request admin access.

## Official sources

- [Telegram Bot documentation](https://core.telegram.org/bots)
- [Hermes Telegram](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/telegram)
- [Hermes Discord](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/discord)
- [Hermes Slack](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/slack)
- [Hermes BlueBubbles / iMessage](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/bluebubbles)
- [Hermes installation](https://hermes-agent.nousresearch.com/docs/getting-started/installation)
