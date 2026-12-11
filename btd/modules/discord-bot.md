# Discord bot access: personal Hermes

## Quick rules

- Talk to the bot in `#hermes` only; do not allow `#hermes-logs` as an input channel.
- Allow only your own Discord account ID.
- Put the bot token only into a reviewed secret helper. The helper command is **⚠️ unverified** until reviewed.

## Steps

1. **Create the bot.** In the [Discord Developer Portal](https://discord.com/developers/applications), create a personal application and bot for the intended server.

   **Let the agent do it:** “Guide me through creating a personal Discord application and bot. Do not create it or expose its token.”

   **Manual:** Create the application and bot in the Developer Portal. Keep the token private. See the [Hermes Discord setup guide](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/discord).

2. **Enable required intents.** In the app's **Bot** page, enable **Server Members Intent** and **Message Content Intent**. Hermes lists these requirements in its [Discord setup guide](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/discord); Discord explains intents in its [Gateway documentation](https://discord.com/developers/docs/topics/gateway).

   **Let the agent do it:** “Show me where to check Hermes' required intents in the Developer Portal. I will change the switches.”

   **Manual:** Open the app > **Bot**, turn on both intents, and save if asked.

   **If online but silent:** Check both intents and confirm the gateway is running.

3. **Invite with limited permissions.** In the Developer Portal, create an install link for the intended server using Hermes' documented minimum permissions.

   **Let the agent do it:** “Help me review the minimum permissions Hermes documents. Do not invite the bot or grant Administrator.”

   **Manual:** Follow [Hermes' invite instructions](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/discord#inviting-the-bot). Grant only View Channels, Send Messages, Embed Links, Attach Files, and Read Message History as needed. Do not grant Administrator. See [Discord permissions](https://discord.com/developers/docs/topics/permissions).

4. **Copy your own account and channel IDs.** In Discord, enable **User Settings > Advanced > Developer Mode**, then right-click your username and `#hermes` to choose **Copy User ID** and **Copy Channel ID**. See [Discord Developer Support](https://support-dev.discord.com/hc/en-us/articles/360028717192-Where-can-I-find-my-Application-Team-Server-ID).

   **Let the agent do it:** “Tell me how to copy my own Discord user ID and the `#hermes` channel ID. Do not ask me to send either ID to you.”

   **Manual:** Copy both IDs in Discord yourself. Use only the `#hermes` channel ID for allowed input.

5. **Configure the allowlist.** In the **Orgo web terminal**, set Hermes' documented `DISCORD_ALLOWED_USERS` and `DISCORD_ALLOWED_CHANNELS` environment values. See [Hermes access controls](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/discord#access-control).

   **Let the agent do it:** “Show me a placeholder-only example for Hermes' user and channel allowlists. Do not handle my token or replace the IDs.”

   **Manual:** Replace the fake digits below with IDs you copied. Do not include `#hermes-logs`.

   ```dotenv
   # ~/.hermes/.env — placeholders only
   DISCORD_ALLOWED_USERS=<your-id>
   DISCORD_ALLOWED_CHANNELS=<your-id>
   DISCORD_REQUIRE_MENTION=true
   ```

   **If replies go to the wrong channel:** Check that the `#hermes` channel ID is in `DISCORD_ALLOWED_CHANNELS`. Keep mention-required behavior enabled.

6. **Store the token safely.** Use a reviewed helper on the Orgo computer; the helper command is **⚠️ unverified** until reviewed.

   **Let the agent do it:** “Help me check whether a reviewed secret helper exists. Do not ask me to reveal the token or invent a helper command.”

   **Manual:** Stop until the helper has been reviewed. Enter the token only at its private prompt. Never put it in chat, a command argument, page, or screenshot.

7. **Start and check the gateway.** In the **Orgo web terminal**, follow Hermes' documented Discord setup and gateway instructions.

   **Let the agent do it:** “Guide me through the official Hermes Discord gateway setup. Pause before commands and never display the token.”

   **Manual:** Follow [Hermes' Discord setup guide](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/discord#setup). Test a harmless message in `#hermes` from your allowed account. Confirm a non-allowed account cannot invoke the bot.

   **Troubleshooting:** If the bot is online but silent, check gateway state, both intents, user ID, allowed channel, and mention requirement. If you get a reply in the wrong channel, correct the configured channel ID before continuing.

## Sources

- [Hermes Discord setup and access controls](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/discord) — intents, permissions, allowlist, setup.
- [Discord Gateway and intents](https://discord.com/developers/docs/topics/gateway).
- [Discord permissions](https://discord.com/developers/docs/topics/permissions).
- [Discord Developer Portal](https://discord.com/developers/applications).
- [Discord Developer Support: Copy an ID](https://support-dev.discord.com/hc/en-us/articles/360028717192-Where-can-I-find-my-Application-Team-Server-ID).
- [Hermes Messaging Channels Setup Guide](https://snowy-charm-bhez.here.now/) — structure reference only; text not copied.
