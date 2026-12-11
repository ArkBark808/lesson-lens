# Fix list: simplify Hermes Field Study (the owner: "too much information", Dec 10, 2026)

Goal: much less on screen, all content kept (moved behind clicks, nothing deleted). Style: Ruben Hassid tldr / no-slop. Today: about 1,300 words visible, 3 rows of navigation, 6,000 px tall.

1. **One way to get around: the journey.** The 8 stage circles are the only menu. Remove the button row (Guide / Chat apps / Quiz / Prompts) and the 11-tab row. Clicking a stage shows only that stage.
2. **First screen (60 words max):** title, one line "Build your own Hermes, step by step", the journey picture, the model diagram, and one big **Start here** button (opens guide step 1 for the chosen host). The 15 default chips collapse into one line: "15 choices already made · show".
3. **Each stage view, same 3 parts (120 words max visible):** (a) one picture, (b) "What you'll do" in 3 short lines, (c) a **Next** button. Under it, small closed sections: Sessions, Prompts, Board pictures, Practice, Something went wrong?
4. **Move things into their stage:** Chat apps tabs live in the Chat apps stage. Practice stations go to their stage (host picker → Install, channel chooser → Chat apps, identity builder → Memory and skills, security picker → Guardrails, checklist → Install). Nothing stays permanently at the bottom.
5. **Library button** (top right, small): Skills, Steps, Defaults, Gaps, Pictures, Prompts, Glossary, Quiz, Troubleshooting map. That's where the full lists live.
6. **Sessions:** 24-row list replaced by the sessions inside each stage, closed by default, title plus time only.
7. **Remove repeated labels:** "From the instructor's board" appears 15 times; use a small "Board" badge instead.
8. **Guide: one step per screen** with Back / Next and a progress path on top. Fixes, sources and "Something went wrong?" stay behind one click.
9. Check before pushing: first screen at 1400x900 shows no scrolling needed to reach Start here; count visible words on load (target under 150 total).

Keep: all data, pictures, prompts, troubleshooting, field notes, colours.

## Added by the owner (20:47)
10. **No transcript.** Remove the embedded transcript and the transcript drawer from the Field Study. Keep only the best pieces: at most 1 to 3 short key quotes or ideas per stage, as pull-quotes. (The transcripts stay in the vault as source files.)
11. **No timestamps** anywhere in the Field Study (session rows, sources, chips, diagrams). Sources say "Session 6" only.
12. **Lines connecting the paths.** Draw visible connector lines: journey stage → its steps → the fix → back to the step. When you open a stage or a fix, a drawn line shows where it connects (e.g. a fix links back to its step with a line, not just a button).
13. **Breadcrumbs** at the top of every view: Hermes Field Study › Chat apps › Telegram › Step 3 › Something went wrong. Each crumb is clickable to go back.

## the owner's review (20:49): keep, fix, move
**Backbone:** the parts he understands are Install, Model (with fallbacks), Chat apps, Memory and Tools. Make those 5 the main journey, front and centre. Squads, Guardrails and Sell it become a smaller "Go further" row after them.
**Keep and feature:** the pictures and little visuals, the prompts, the tri-model routing tool, the troubleshooting map, the quiz, the glossary.
**Fix:** the Skills section does nothing when clicked. Fold skills into each stage's "What you'll do" lines and remove the Skills tab, or make each skill open its steps. Fold it in is preferred.
**Move:** timestamps and transcript references go to one small "Sources" spot next to the Glossary (Library), never on the main path. (Updates items 10 and 11: keep them there, not deleted.)
**Trim hard:** Steps list, Defaults list, Gaps list, session list. They go into the Library, closed by default.

## the owner (20:49): "Limit the language. Show me the visuals."
Every stage and every guide step leads with a picture (diagram, board picture or little visual), with text under it in short labels, not sentences. "What you'll do" becomes 3 labelled icons, not lines of prose. Target: under 100 words visible on load, under 60 per stage view.

## the owner (20:53): every click opens something you can click deeper into
Clicking a stage (e.g. Model) must open an interactive diagram, not a text panel. Model example: the 3-box routing picture (main → backup → fallback); click a box → it expands to its 2-3 setup steps as small cards; click a card → the step's picture + copy prompt + "something went wrong?". Same pattern for every stage: picture → click a part → smaller picture or card → click → the action. No paragraph anywhere in this path; labels of 6 words or fewer. Run the no-slop/humanizer pass on every remaining sentence: cut filler ("Understand the...", "Explain the...", "Observe where...").
