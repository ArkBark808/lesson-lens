# PRD: Field Study (the format every Lesson Lens course becomes)

Written Dec 10, 2026, from the owner's review of Hermes Field Study. Sits under [PRD-spin-through-any-course.md](PRD-spin-through-any-course.md) (the overall workflow) and [PRD-build-and-upgrade-loop.md](PRD-build-and-upgrade-loop.md) (how it gets built and checked).

**TL;DR:** A Field Study takes anyone, not just coders, from "I have this course" to "I built it and it works", through pretty, visual pages where every click goes one level deeper and every possible uh-oh has a way out.

## Who it's for
Normal everyday people. No coding background. They follow it once, by hand, and it works.

## The promise
Clean, followable, pretty, visual, made for humans. Short to read, but no step skipped.

## How it's built (the shape)
1. **Journey** on the first screen: the few big stages as a picture (for Hermes: Install, Model, Chat apps, Memory, Tools, then "Go further").
2. **Click a stage** → its picture. **Click a part** → its steps as small cards. **Click a card** → the action screen.
3. **Action screen** (one per step): where you are (badge), what you'll see, what to type (copy box), how you know it worked.
4. **Uh-oh** on every action screen: "Something went wrong?" → pick what you see → fix → button back to the right step. Dead ends are shown as red stops on the map, each with its way out.
5. **Lines and breadcrumbs** everywhere, so you always see where you came from and how to get back.

## Hard rules for every step
1. **Say exactly where you are**, with a coloured badge and the full name, every time:
   - 🖥 **Mac Terminal** (the Terminal app on your Mac)
   - ☁️ **Orgo box terminal** (the terminal inside your Orgo computer, in Chrome)
   - 🌐 **Hostinger terminal** (your Hostinger server, via its browser terminal or SSH)
   - 🧭 **Browser** (name the site, e.g. "Telegram app → BotFather chat")
   - 📱 **Phone** (name the app)
   Never write just "terminal".
2. **Spell out every question a tool asks, in order, with what to answer.** Example, BotFather in Telegram:
   1. You send `/newbot`.
   2. It asks for a **name** (what people see): type e.g. `the owner Hermes`.
   3. It asks for a **username** (must end in "bot"): type e.g. `owner_hermes_bot`. If taken, add a number.
   4. It replies with a **token**: don't copy it anywhere except the secrets helper in the next step.
3. **One action per step.** Granular, but each step fits in two short lines.
4. **Anything to type goes in a copy box.** Names and buttons in bold. No code font for labels.
5. **Secrets and long IDs never pass through chat**; the step says where they go.
6. **"You'll know it worked"** line on every step (what you should see).
7. **Plain words.** No jargon without a glossary pop-up.

## Look and feel
Visuals first. Under 100 words on screen when a page opens, under 60 per stage. Labels of 6 words or fewer. Real pictures from the course. Claude-style colours. Works on phone and desktop.

## Must keep
Course pictures, copy-ready prompts, a hands-on tool (Hermes: model routing), the troubleshooting map, the quiz, the glossary. Timestamps and transcript links only in a small Sources spot.

## Release gate (nothing reaches the learner before this)
1. **Click test** (`tools/clicktest.js`): every clickable works and shows something different. Zero dead, zero repeats, zero script errors.
2. **Independent review**: Gemini (or a second Claude reviewer when Gemini is unavailable) checks against this PRD.
3. **Claude check** with screenshots.
4. **Real-use check**: a person follows one full path by hand.

## Success
- A non-coder finishes a path without asking "which terminal?" or "what do I type here?".
- Every click goes somewhere new; no dead ends without a way out.
