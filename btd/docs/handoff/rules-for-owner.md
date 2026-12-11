# Rules for working with the owner

> **Changed 2026-12-11:** browser-only. Claude builds and checks in the cloud; never use Remote Control, the desktop app or the owner's Mac. Mac paths and "open in Chrome on their Mac" steps below only apply if the owner asks for them again. Show work as a link they open in Chrome (Ultra personal account).

These are their standing rules for this project. They come from their project instructions, their account rules (v1.5) and their feedback in the threads.

## Replies
- Short. End with a bottom line they can read in ten seconds (the `tldr` skill): what they have, any failure, at most one decision. No jargon. Never write the label "TL;DR" in chat.
- "Too many things I don't need to know." Leave out the process; give the result.
- Anything to copy goes in its own code block, alone. One terminal command per block.
- Write dates ("2026-12-11"), never the word "today".
- First use of "smoke test", "guard" or "repo" in a reply: link a plain explainer and add a short meaning in brackets.
- More than one file = one zip, with the contents listed.
- Be honest about who built what (since 2026-12-11 Claude builds; earlier work was Codex).

## Their actions
- Anything they must do is a card they tap in the **project chat**, never a description of some other spot in the app. They miss prompts inside threads and dislike the Threads side panel.
- Name the exact app (Chrome, Claude desktop app, Terminal), the account (Ultra personal or the business) and the place. Never give a menu or setting you haven't checked exists.
- Do every step yourself first. Hand them only logins, secret pastes and clicks only they can make.

## Showing work
- Open pages in a **new Chrome window on their Mac**. Never in-app previews, never artifact cards they could click by mistake.
- Claude in Chrome refuses `file://` URLs, so for local pages give them a card: Chrome, Cmd+L, paste the path, Return. After an update, tell them Cmd+R.
- Visuals first. Every element clickable: it jumps somewhere related or opens a fuller explanation.

## Finding things
- Search everywhere before saying "can't find": the vault repo `SOURCE-OWNER/evolving-brain-vault`, the Mac `~/Evolving-Brain`, and their Claude skills.
- Reuse their existing kits and sheets instead of inventing structure.

## Builds
- Every build is its own **private** GitHub repo (`SOURCE-OWNER/...`), pushed, and filed in the vault by name.
- Run `repo-anonymity` before every push: no names of clients or businesses, emails, phone numbers, keys or Drive doc names, in files or history.
- PRD first (5 lines for small jobs), a quality gate (Gate 0 smoke, Gate 1 review, Gate 2 red team), one change at a time (Karpathy loop), a `KARPATHY:` line in `CHANGELOG.md`, and every lesson turned into a guard (a test, script or hook).
- Finish with "Finished" + proof, or "Incomplete" + a checkpoint.
- Hermes work never runs on Claude models or Claude credits.
- Use spare Codex credits before they reset.
