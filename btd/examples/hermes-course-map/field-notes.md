# Hermes Field Study: field notes

Shared log between the owner's Hermes work (the live setup), Codex (builds) and Lesson Lens (the Field Study page).
Master copy: ~/Evolving-Brain/10 - Learning/Claude Club/Courses/Hermes Agent/Course Map/field-notes.md (mirrored to SOURCE-OWNER/lesson-lens examples/hermes-course-map/).

**Rules:** add new entries at the bottom, one per thing that happened. No secrets, tokens, codes or long IDs, ever. Lesson Lens reads new entries on each build round and turns them into troubleshooting-map paths.

## Entry format
```
### YYYY-MM-DD HH:MM · <stage: Install | Model | Chat apps | Memory | Tools | Squads | Guardrails | Sell>
- Step: what was being done (and guide step number if known)
- Where: app / site / which terminal / which box (Orgo, Hostinger, Mac mini)
- What happened: exact symptom or error text
- Fix: what fixed it (numbered if more than one step)
- Go back to: the step to return to, if any
- Status: fixed | still open
```

## Entries

### 2026-12-08 · Chat apps
- Step: first real test message to Hermes in Discord
- Where: Discord server, channel #hermes-logs
- What happened: no reply, twice
- Fix: talk in #hermes only; #hermes-logs is output-only
- Go back to: Discord channel setup (allowlist and channel)
- Status: fixed

### 2026-12-08 · Chat apps
- Step: Discord allowlist
- Where: Hermes config, Discord user ID
- What happened: Hermes ignored messages; the wrong account's ID was allowlisted
- Fix: 1. Copy your own Discord user ID (not the server's or the bot's) 2. Re-run the secrets helper 3. Restart the gateway
- Go back to: Discord allowlist step
- Status: fixed

### 2026-12-08 · Chat apps
- Step: config changes during setup
- Where: #hermes-logs
- What happened: "shutting down" and "ready" posts after every change looked like a crash loop
- Fix: turn restart notices off, or mute #hermes-logs, during setup
- Go back to: none (expected behaviour)
- Status: fixed

### 2026-12-08 · Chat apps
- Step: Discord developer portal
- Where: Mac Chrome
- What happened: Chrome was signed in to a different Discord account; the portal misbehaved
- Fix: 1. Check which account is signed in before creating the bot 2. Use another browser if the portal won't load
- Go back to: create the Discord bot
- Status: fixed

### 2026-12-08 · Model
- Step: ChatGPT sign-in for Hermes (device code)
- Where: ChatGPT settings, Security
- What happened: device code was refused; one code expired
- Fix: 1. Turn on "Enable device code authorization for Codex" 2. Request a fresh code 3. Sign in with the right ChatGPT account
- Go back to: model sign-in step
- Status: fixed

### 2026-12-08 · Install
- Step: root-level setup on the cloud box
- Where: Orgo web terminal (in Chrome)
- What happened: no sudo in the web terminal
- Fix: run root work through Orgo's Chat panel instead
- Go back to: create the non-admin Hermes user
- Status: fixed

### 2026-12-08 · Install
- Step: long root task
- Where: Orgo Chat panel
- What happened: run shows "Stopped" mid-task
- Fix: 1. Check what finished 2. Re-run only the remaining part (keep steps idempotent)
- Go back to: the step that was running
- Status: fixed

### 2026-12-08 · Install
- Step: Orgo API key
- Where: Orgo dashboard
- What happened: first key expired too soon; computer control failed
- Fix: create a non-expiring key (only those can control a computer) and save it with the secrets helper
- Go back to: Orgo API key step
- Status: fixed

### 2026-12-09 · Guardrails
- Step: closing the config back door
- Where: Hermes guard filter
- What happened: Hermes online but silent; the guard locked it out of its own model login
- Fix: 1. Allow the model login path in the guard 2. Restart the gateway 3. Send a real test message
- Go back to: guardrails step, then model sign-in check
- Status: fixed

### 2026-12-09 · Install
- Step: reviewer check after setup
- Where: cloud box processes
- What happened: an old gateway running as root was still alive next to the new one
- Fix: 1. Stop the root gateway 2. Disable its service 3. Confirm only the non-admin gateway runs
- Go back to: gateway start step
- Status: fixed

### 2026-12-09 · Install
- Step: Codex doing Mac-side work
- Where: macOS permission pop-ups
- What happened: Codex asked for Accessibility, Screen Recording and Activity Monitor
- Fix: deny them all; Codex works terminal-only
- Go back to: none
- Status: fixed

### 2026-12-09 · Model
- Step: any spoken instruction
- Where: voice-to-text
- What happened: mishears ("News Portal" = Nous Portal, "codecs" = Codex, "Astro" = Astra)
- Fix: read for intent and confirm proper nouns before acting
- Go back to: none
- Status: fixed

### 2026-12-10 08:19 · Install
- Step: full backup before a Hermes update (pre-update check)
- Where: Orgo box, user hermes, ~/backups
- What happened: the tar archive of the whole Hermes folder (about 1.7 GB) failed on permissions and was renamed .partial. Tar also skipped live socket files (gateway and browser cache).
- Fix: none needed in the end, because no newer Hermes version existed (v1.0.0 is current). For the next update: back up as a user who can read every file, and leave out state/*.sock and cache/scratch.
- Go back to: the update rehearsal (test the update on a copy first)
- Status: still open

### 2026-12-10 12:18 · Chat apps
- Step: connect Hermes to Telegram (bot token into Hermes's .env)
- Where: Orgo box, via the Orgo bash API
- What happened: the Orgo bash API only accepts the command text. Anything sent as stdin or environment is ignored, so the token would have shown up in the command and its logs.
- Fix: 1. Send the token over SSH as user hermes into a private file (owner only). 2. A fixed root command with no secret in it moves it into .env, deletes the file and restarts the gateway.
- Go back to: Telegram step "paste the BotFather token"
- Status: still open
