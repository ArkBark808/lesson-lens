# Hermes course: Stage 2 gap list

Compared the 24 lesson transcripts and course map with the Hermes run-through notes and Lesson Lens PRD Part 1. “Not covered” means no concrete setup instruction was found in the supplied course materials.

## 1. Discord bot restricted to one server, one person, one channel

- **Course says:** Session 07 at 00:05:07 demonstrates Slack allowlisting and even allowing all users; no Discord bot setup is covered. Session 06 covers Telegram.
- **Why it matters:** A personal assistant must not answer strangers or act in the wrong room.
- **Recommended default:** Use your business's Discord server, allowlist your user ID, and accept commands only in `#hermes`.
- **Evidence:** PRD Part 1, “What we ended up with” and “Gotchas worth teaching”; Hermes run-through, “Recommended setup” and “Security”.

## 2. Cloud host and non-root account

- **Course says:** Session 02 at 00:02:01 uses a Hostinger VPS and its one-click Hermes image; no Orgo or non-root account boundary is specified.
- **Why it matters:** A persistent agent with admin access can damage the whole machine.
- **Recommended default:** Run it on the Orgo cloud box as a dedicated non-root, non-admin user; use Linux with a separate locked-down user if Orgo is unavailable.
- **Evidence:** PRD Part 1, “What we ended up with” and “What stalled”; Hermes run-through, “Host” and “Recommended setup”.

## 3. GitHub access is read-only

- **Course says:** Session 12 at 00:04:08 introduces GitHub as a place to find CLI/MCP code; it does not set up read-only account access. Session 12 at 00:00:00 presents connectors generally.
- **Why it matters:** Write access could let the agent change or publish code without review.
- **Recommended default:** Connect GitHub through the existing Composio account with read-only scopes; do not grant push or repository administration.
- **Evidence:** PRD Part 1, “What we ended up with” (GitHub through Composio; read and draft; hard-lock changes); Hermes run-through, “Composio”.

## 4. Spend limits and model choice for the job

- **Course says:** Session 04 at 00:00:00 discusses model billing and alternatives; the handoff says no lesson shows spend caps. Session 02 at 00:05:06 changes model/provider, without a spend ceiling.
- **Why it matters:** Always-on work or the wrong model can burn limits or paid credits unexpectedly.
- **Recommended default:** Use the ChatGPT Plus login with gpt-5.6-luna at low reasoning for research and errands; set provider-side limits where available and a hard weekly stop for all work.
- **Evidence:** PRD Part 1, “Rules to keep” and “Requirements—Cost”; Handoff, “Open before install” item 4.

## 5. Enforced tool guardrails

- **Course says:** Session 13 at 00:00:00 describes scheduled reports that can automatically send them; no technical lock prevents sending, deleting, or writing.
- **Why it matters:** Prompt instructions can be ignored, and a connected agent can make real changes.
- **Recommended default:** Put a deny filter in front of tools that blocks send, delete, and write operations, including alternate and batched tool calls; red-team config edits and restarts.
- **Evidence:** PRD Part 1, “What worked” item 5, “Rules to keep”, and “Quality gate”.

## 6. Separate personal agent with its own access boundary

- **Course says:** Session 11 at 00:00:00 shows creating a personal profile; it does not provision a separate personal host, bot, Composio login, or account lock.
- **Why it matters:** A profile inside one setup does not isolate business credentials or data.
- **Recommended default:** Give the personal agent a separate machine or user, Discord bot, and service account; deny access to business accounts.
- **Evidence:** PRD Part 1, “What we ended up with”, “Rules to keep” (separation), and “Next step for Hermes specifically”.

## 7. Recoverable backups

- **Course says:** Not covered. The backup brain discussed in session 05 is a model fallback, not a backup of configuration, memory, or secrets.
- **Why it matters:** A failed host or mistaken edit could erase the working setup and its history.
- **Recommended default:** Keep two copies of configuration and non-secret data; store secrets in the ignored Vault folder and the Mac Passwords app, and test restoring.
- **Evidence:** PRD Part 1, “Rules to keep” (two copies of everything); Handoff, “Proposed, not yet picked” (backup brain is distinct).

## 8. Safe secret-entry helpers

- **Course says:** Session 02 at 00:05:06 pastes a Hostinger API key into an agent prompt; session 07 at 00:07:10 relays credentials into chat.
- **Why it matters:** Secrets in chat or copied across windows can leak or be applied to the wrong account.
- **Recommended default:** Use one local helper per secret; let the person paste directly, clear the screen, and validate the value without displaying it again.
- **Evidence:** PRD Part 1, “What worked” item 4 and “Rules to keep”; Hermes run-through, “Secrets”.

## 9. Keep business accounts and connectors separate

- **Course says:** Session 12 at 00:00:00 explains MCP, CLI, and API connectors; it does not enforce which business identity may connect.
- **Why it matters:** A shared connector can expose one business’s mail or files to another agent.
- **Recommended default:** Use one Composio account for your business and enforce that identity; never attach your other business credentials to this Hermes.
- **Evidence:** PRD Part 1, “Rules to keep” (one account per service per business) and “Requirements—Separation”.

## 10. Verify with a real user action

- **Course says:** Session 02 at 00:05:06 checks that the desktop gateway is reachable; the install lesson does not require a real Discord message from the intended user and channel.
- **Why it matters:** A green status or passing test can hide a wrong account, channel, or permission setup.
- **Recommended default:** Finish by sending a real message in `#hermes` and confirming a reply, then verify the log channel is output-only.
- **Evidence:** PRD Part 1, “What worked” item 6 and “Quality gate”; “Gotchas worth teaching” (#hermes vs #hermes-logs).

## 11. Separate logs from the command channel

- **Course says:** Not covered for Discord. Session 07 at 00:03:03 configures Slack channels, but does not define a command-only and output-only split.
- **Why it matters:** Restart notices and operational output can be mistaken for a conversation or command target.
- **Recommended default:** Use `#hermes` for user requests and `#hermes-logs` for output only; disable restart notices during setup or mute logs.
- **Evidence:** PRD Part 1, “Gotchas worth teaching” (#hermes vs #hermes-logs and restart pings).

## 12. Durable operations and service ownership

- **Course says:** Session 13 at 00:00:00 demonstrates cron jobs; the course does not define who owns the running process, how to prevent a duplicate/root gateway, or how to recover after restart.
- **Why it matters:** Duplicate or stale processes can bypass the intended configuration or make the bot appear broken.
- **Recommended default:** Run one supervised service under the dedicated user, disable the old root process, and check service state and logs after every config change.
- **Evidence:** PRD Part 1, “What worked” item 1 (review caught old root gateway); “What stalled” item 4 (guard interrupted model login); Hermes run-through, “Operations”.
