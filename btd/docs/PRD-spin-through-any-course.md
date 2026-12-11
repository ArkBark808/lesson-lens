# Hermes lessons learned + "Spin Through Any Course" workflow PRD

Handoff for Lesson Lens. Written Dec 10, 2026, from the Hermes project (Dec 8 to 9). Adopted as the Lesson Lens plan on Dec 10, 2026.

**TL;DR:** We got Hermes live in about a day, but Claude did nearly all of it, so the owner finished without knowing how to set it up himself. The fix for Lesson Lens is that every course ends in a **real working setup that the learner rebuilds with their own hands**, guided by a runbook that has passed a quality gate (build, Codex red team, Gemini review). Courses get faster when the agent builds first and the human runs second.

---

## Part 1. Lessons learned (Hermes, Dec 8 to 9)

### What we ended up with
- Hermes runs on an Orgo cloud box as a locked-down, non-admin user, never on the Mac mini.
- You talk to it in Discord (the business server, #hermes, allowlisted to the owner only).
- Its brain is the ChatGPT Plus login ([account]), on gpt-5.6-luna with low reasoning, not Claude.
- It reaches Gmail, Calendar and GitHub through the business's single Composio account. It can read and draft. Sending, deleting and changing are hard-locked.
- A sellable client kit: install script, client checklist, operator runbook.
- Operations are handed to Codex, with Claude as supervisor and reviewer only.

### What worked
1. **Agent builds, second agent reviews.** Codex did the box work and Claude checked it against the course. The reviewer pass found two real fails: the old root gateway was still running, and an Anthropic setting was left over.
2. **The course as the default.** Once the owner said the vault course's recommendations are the default, decisions sped up, with no re-asking.
3. **"Recommended option is the default, proceed."** This cut the waiting a lot.
4. **Helpers for secrets.** One command per secret (for example, a command that sets the Discord token and IDs) with a visible paste, a cleared screen and a validation check. The human only does the paste.
5. **A quality gate before calling it done.** Build, then a Codex red team, then an independent Gemini review. It caught a real back door: Hermes could edit its own config to skip the guard.
6. **Real-use check last.** The tests passed, but the truth only came when the owner sent a real message in #hermes.

### What stalled
1. **"10-minute job" became two-plus hours.** Discord's developer portal, account confusion and copy-paste relays between three windows (Claude, Codex chat, Codex in Terminal) ate the morning.
2. **Agents couldn't reach each other.** Claude couldn't see Codex, so the owner was the router. It got fixed by having Claude drive Codex directly on the Mac (Remote Control).
3. **Browser and account mix-ups.** Mac Chrome was logged into a different Discord account. The dev portal only worked in Firefox. ChatGPT has several accounts ([account] vs [account]). Composio's login was unknown, and a Google login created a stray empty org that had to be deleted.
4. **ChatGPT device-code sign-in was blocked** until a toggle was turned on in ChatGPT settings, under Security: "Enable device code authorization for Codex". It cost one dead code.
5. **Orgo quirks.** The Orgo web terminal logs in as a user without sudo, so root work goes through Orgo's Chat panel. That chat often shows "Stopped" mid-run. The first Orgo API key expired too soon, and only non-expiring keys can control a computer.
6. **The guard broke the model login once.** Closing the back door locked Hermes out of its own login, so Hermes looked online but didn't answer.
7. **Claude burned Anthropic credits** doing Hermes work and running Hermes on a Claude model. That led to the hard rule that nothing for Hermes runs on Claude.

### Patterns to keep (rules)
- **Instruction clarity (the owner-step-instructions skill):** a TL;DR line first. Name the app or site, then the place in it, then give a direct link. Always say which terminal: "Mac Terminal app" or "Orgo web terminal (in Chrome)". Anything to paste goes in a code block with a copy button. Say "stand by" when he must wait. Batch the asks.
- **Do it yourself first.** Only hand the human what the agent truly can't do, which is pasting secrets and sign-in clicks.
- **Guardrails are hard locks, not prompts.** A SOUL.md rule is only a request. The real guard is a filter in front of the tools that blocks send, delete and write slugs, then gets red-teamed.
- **the business-account-only is a lock too.** Hermes connects only through the business's account ([account]), enforced the same way as the send lock.
- **One account per service.** One Composio account, the business's. No duplicates. the business never touches it.
- **Two copies of everything.** For secrets, that means a git-ignored Vault folder plus a password manager (the Mac Passwords app).
- **Long numeric IDs get scrambled in chat.** Never pass IDs through messages. Copy them fresh from the source.
- **Model choice by job.** Hermes does research and errands, not deep reasoning, so it gets a light model (Luna) on low reasoning to protect Plus limits. Step up only if answers feel thin.
- **Verify before claiming.** "Everything works" must mean a human used it, not just that the tests passed.

### Gotchas worth teaching
- **Voice-to-text mishears.** "Bang & Olufsen" meant the business, "News Portal" meant Nous Portal, "Astro" meant Astra, "codecs" meant Codex, "Kate, can you" meant "can you", and "Weld and Setup" meant the owner-step skill. Agents should read for intent and confirm proper nouns.
- **#hermes vs #hermes-logs.** the owner twice tested in #hermes-logs and got no reply. Hermes only answers in #hermes, and logs is output-only. Put this in the checklist: "talk in #hermes only".
- **Discord restart pings.** Every config change reloaded Hermes and posted "shutting down" and "ready" in #hermes-logs, which sounded like a crash loop. Turn restart notices off, or mute #hermes-logs, during setup.
- **Which Discord account.** The user ID to allowlist is the human's own account (Krypto), not the server's or the bot's. Label it that way.
- **Permission popups from Codex.** Codex asked for Accessibility, Screen Recording and Activity Monitor on the Mac. It never needs them. Keep it terminal-only.

### Course gaps found (the Codex-built Hermes course)
The course didn't cover:
- **Discord** (server, bot, intents, allowlist, which channel to use)
- **Orgo or Linux cloud hosting** (non-root user, how root works, API keys)
- **GitHub** (read-only through Composio, never push to main)
- **Spend caps and model choice** (subscription vs API, light model, reasoning level)
- **Hard-lock guardrails** (the course says "human check before email" but doesn't say how to enforce it)
- **Second agent for personal use** (separate machine, bot, Composio login and lock; still on the backlog)

These gaps are exactly where the time went. Lesson Lens should detect them: compare the course with what the real build needed.

---

## Part 2. Workflow PRD: Spin Through Any Course Faster

### Problem
the owner takes courses to be able to *do* the thing, and in the Hermes case to sell it. Watching or reading a course is slow, and having an agent do the setup is fast, but then the human hasn't learned it. Hermes proved both sides: the setup got done, and the owner still said "I don't actually know how to hook up Hermes yet."

### Goal
For any course, go from "I have the course" to "I built it myself and it works" in the fewest human hours, with a working, reviewed reference build and a runbook the learner can also sell or reuse.

### Users
- **the owner (learner and operator):** wants speed, plain steps and a real result.
- **Clients (later):** the same runbook becomes a client install kit.

### Workflow (6 stages)

**1. Ingest (agent, no human)**
- Input: course transcripts and visual guides (Codex already builds these: HTML guides, data JSON, a Course Breakdown and transcripts in the vault).
- Output: a **course map** (lessons, then skills, then the concrete setup steps) and the course's **recommended defaults**, which become the default decisions.
- Output: the course's **teaching diagrams** (see Requirement "Teaching diagrams" below), captured as frames with their timestamp and redrawn as clickable Lesson Lens diagrams.

**2. Gap check (agent)**
- Compare the course map with what a real build needs: accounts, hosting, chat interface, keys, spend caps, guardrails, backups.
- Output: a **gap list** with a recommended default for each gap. the owner approves the list once, and the recommended option is the default.

**3. Reference build (Codex builds, Claude supervises)**
- An agent builds the real working setup on a throwaway or target machine, following the course plus the gap defaults.
- It logs every step, every place a human was needed (secret pastes, sign-ins, toggles) and every error it hit.
- Output: a working system plus a **build log**.

**4. Quality gate (must pass before any human runs it)**
1. **Build check:** it runs and a real-use test passes (for example, a real message gets a real answer).
2. **Codex red team:** tries to break the guardrails (prompt injection, alternate tool names, batched calls, editing its own config, restarts).
3. **Gemini independent review:** gets the code and the attack list, not the other reviewers' conclusions.
4. **Course diff:** flags every place the build differs from the course, and why.
- Output: a pass/fail table. Anything failing gets fixed and re-tested.

**5. Learner runbook (agent writes, using the owner-step-instructions rules)**
- Turn the build log into a hands-on runbook: a TL;DR, then numbered steps, one action each, each naming the app, the place and a direct link, with pastes in code blocks.
- Include the known gotchas (wrong channel, wrong account, toggles, which terminal).
- Mark each step **Learn** (do it by hand) or **Skip** (the helper script does it, explained in one line).
- Put the matching teaching diagram next to the steps it explains.

**6. Hands-on run (the owner does it, agent coaches)**
- the owner rebuilds the setup on a fresh machine or user (for Hermes, this doubles as the backlog item: his personal Hermes).
- The agent watches, answers questions and stops only on errors. It doesn't do the steps for him.
- Output: the owner's own working build plus a **"can I do it alone" check**: a 5-question quiz and one cold re-run of the hardest step.
- Then: polish the runbook into a **client kit** (script, client checklist, operator runbook).

### Requirements
- **Speed:** the human's time should be only stages 2 (one approval) and 6 (the hands-on run). Everything else runs without him.
- **Clarity:** every human instruction follows the owner-step-instructions skill.
- **Safety:** secrets are pasted only by the human, into helpers, and never in chat. Long IDs never go through chat. Guardrails are hard locks plus a red team.
- **Cost:** heavy or 24/7 work runs on Codex/ChatGPT, not Claude. Light models for research-type agents.
- **Backup:** every output is stored in two places (vault plus project files or git).
- **Separation:** one account per service per business, and agents can't reach other businesses' accounts.
- **Teaching diagrams (added Dec 10 by the owner):** the pictures instructors put on screen are some of the most useful parts of a course (example: at 17:00 in session 01 of the Hermes Agent course, the instructor shows his model setup screen: a main model plus Nous Portal as the backup brain, with a fallback model). The transcripts alone miss these: the vault course folder has no video frames or screenshots, so Lesson Lens must pull them from the video itself. Stage 1 must find every such diagram (scan video frames for slides and drawings, not just the transcript), save the frame with its timestamp, and rebuild it as a clickable Lesson Lens diagram. The course map and the runbook must both include them, placed beside the steps they explain.
- **Interactive troubleshooting map (added Dec 10 by the owner):** the heart of every field study. For each step: what can go wrong, how you spot it (the exact symptom), the fix, and which earlier step to go back to. It works as a clickable decision path ("if this happens, go here; step 1, step 2"), linked from every step, every install branch and every chat app. Built from every source we have: transcripts, Miro board, reference guides, real build logs and lessons learned, official docs.
- **Field Study format (added Dec 10 by the owner):** every course output is a "<Course> Field Study": visuals first, under 100 words on open, every click goes deeper, lines and breadcrumbs, no transcript or timestamps on the main path. Full pass/fail list: the bar in [PRD-build-and-upgrade-loop.md](PRD-build-and-upgrade-loop.md).
- **Ruben Hassid's methods (added Dec 10 by the owner):** every page and reply in this workflow uses Ruben Hassid's skills: **tldr** for every message to the owner (bottom line, at most one decision), **no-slop-artifacts / grenade** for every HTML page (course map, runbook, quiz, client kit), and his How to AI skill packs where they fit a stage (start with the **Study** and **Essentials** categories for stages 1, 5 and 6). Sources on the Mac: `7 - Resources/Skills and Prompts/Ruben How to AI - Ready/` (84 ready skills), `7 - Resources/How To AI/Ruben/` (grenade notes, free resources), pinned upstream copies in `9 - Operations/upstream/` (ruben-grenade, ruben-howtoai-skills, ruben-remake). Light vet applies (Ruben is a trusted source).

### Success measures
- the owner can rebuild the setup alone, from the runbook, in under 60 minutes.
- Zero "which terminal or which settings?" questions during the hands-on run.
- The quality gate passes before the human starts.
- Each course yields a reusable client kit.

### Out of scope (for now)
- Lesson Lens operating the live systems it builds (operations hand off to Codex).
- Auto-buying services or setting up paid accounts.

### Open questions (recommended defaults, proceed unless the owner says otherwise)
1. Should stage 6 always use a fresh machine, or is a second user on the same box enough? **Default: fresh machine** (for Hermes, the personal-Hermes box, which clears the backlog item too).
2. Which quiz format works best for the owner: questions, or "break it and fix it"? **Default: both, short.** 5 scenario questions plus one "break it and fix it" (the cold re-run of the hardest step).
3. Should Lesson Lens store the gap list per course, so that patterns (Discord, hosting, keys) become reusable modules? **Default: yes.** Gap fixes go in `modules/` (e.g. `modules/discord-bot.md`) and are reused by later courses.

### Next step for Hermes specifically
Run stage 6 now: the owner builds his **personal Hermes** from the client kit runbook, hands-on, with Claude coaching. That teaches the setup and clears the backlog item in one go.

---

## How today's Lesson Lens fits

| Stage | What Lesson Lens already has | What to add |
|---|---|---|
| 1. Ingest | Transcript to clickable visual lesson (Quick and Claude modes), v2 lesson format (retired Dec 10; the Hermes course map replaces it) with course map, quiz, checklist | Whole-course mode: read all session transcripts plus Codex's data JSON at once and output one course map (lessons, skills, setup steps, defaults). Diagram capture from video frames. |
| 2. Gap check | Nothing | Checklist of what real builds need, compared against the course map |
| 3 to 4 | Nothing (Codex work) | Build-log format Codex writes to |
| 5. Runbook | Do-it checklist with "you'll know it worked" lines | Runbook page in owner-step-instructions format, Learn/Skip tags |
| 6. Hands-on | Quiz and flip cards | Cold re-run check |

**Build first:** stage 1 whole-course map for Hermes (18 sessions), with the teaching diagrams, run as a Codex job. It reuses the v2 lesson engine and directly feeds the Hermes stage 6 run.

## Source files (in the Hermes project)
- Hermes handoff: hermes-handoff.md
- Client kit: client-kit/ (hermes-install.sh, client-checklist.md, operator-runbook.md)
- Course in the vault: 10 - Learning/Claude Club/Courses/Hermes Agent/
