# Claude review 10 (capped re-check, item 8 linkTree hand fix): hermes-field-study-item8.html, 2026-12-10

**TL;DR:** Majors 2 and 3 are fixed, and Major 1 is mostly fixed. The leading character now survives, SVG labels are intact, commands copy as one line, and badges and options are clean. But the linker still drops the plural "s" on every pluralised term, so "Squads" becomes "Squad" and "tokens" becomes "token". FAIL on the "no characters lost" check.

**Method:**
- I clicked through 144 views at 1400x900 and at 390x844: home, each of the 8 stages, and every step. On each step I also opened the first symptom, then Still broken.
- In each view I took the visible text with the `.term-icon-inline` icons removed and compared it with the shipped hermes-field-study.html.
- I also compared SVG `<text>` labels (text and rendered width), badges, `<option>` text, and selection copy of every "hermes gateway …" line in the Chat apps fixes.

**Evidence:** `/private/tmp/claude-501/s/SESSION/scratchpad/review/r10/`.
- Scripts and output: textdiff.js, textdiff-1400.txt and textdiff-390.txt.
- Screenshots: svg-model-*.png, memory1-*.png and chat8-fix-*.png.

**Cross-model:** not run. The Codex call was denied by the classifier in round 6. Single model only.

## Blocker
None.

## Major

1. **The plural "s" is still dropped after a linked term.** Same results at 1400 and 390.
   - **Cause:** the pattern is `(^|[^\w])(term)s?(?=…)`. The button holds only `m[2]`, but `last = m.index + m[0].length` skips the "s".
   - **Fix:** put `m[0].slice(m[1].length)` in the button, or put `s?` inside group 2.
   - Visible text compared with the shipped page:

     | Where (click path) | Shipped | Item 8 |
     |---|---|---|
     | Squads stage: breadcrumb and heading | "Hermes Field Study › Squads", "Squads" | "… › Squad", "Squad" |
     | Squads › Route work by specialty › Something went wrong? › chip | "Review the available agent profiles and their specialties." | "…agent profile and their…" |
     | Squads › Keep agent context distinct › Something went wrong? › chip | "Two agent profiles are using blended…" | "Two agent profile are using…" |
     | Squads › Review the team output (action) | "…combine the two profiles’ answers…" | "…the two profile’ answers…" |
     | Guardrails › Keep tokens private: breadcrumb and heading | "Keep tokens private" | "Keep token private" |

   - These are the only lost characters left. Everything else in the 37 differing views is an added icon or an intended content change: Squads 2's fix and Guardrails 1's example ID.

## Review-9 Majors

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Character before each link deleted | **Partly** | Leading character kept: "~/.hermes/SOUL.md", "(Nous Portal)" and the spaces are all back. Plural "s" still lost (Major 1 above) |
| 2 | SVG labels lose words | **Fixed** | 0 SVG text differences across 144 views at both sizes, and 0 `.term-link` inside svg. "Backup provider: Nous Portal" and "Fallback: GLM 5.2 (Nous Portal)" render (svg-model-390.png, svg-model-1400.png) |
| 3 | Commands split when copied | **Fixed** | Every "hermes gateway status/restart/setup" line copies as one line, e.g. "No reply at all: run hermes gateway status." The "hermes " skip rule works |

## Review-9 minors

| Item | Status | Evidence |
|---|---|---|
| Links in select options | **Fixed** | 0 options with emoji; values unchanged |
| Doubled badge icons | **Fixed** | Badges read "☁️ Orgo box terminal", "📱 Phone · Telegram app → your bot chat" and the like, with 0 term links in a badge |
| Links in label and summary | **Fixed** | 0 |
| Card wording, review-8 leftovers | Deferred by the coordinator | — |

## New Minor
2. **The icon leaks into the breadcrumb and "Back to this step" text.**
   - Those strings are built from `h2.textContent`, so they now read "Use a 👤non-admin account › Troubleshooting" and "Back to this step: Check 🚪gateway health", with no space.
   - The `user-select:none` rule hides the icon from selection only, not from textContent.
   - Seen on 32 breadcrumbs and 24 Back buttons at both sizes.
3. **Prose with a linked term copies with line breaks.**
   - Selecting "paste the BotFather token" copies "paste the \nBotFather \ntoken".
   - Commands aren't affected, because of the hermes skip rule.

## Regression tests

| Test | Result | Expected |
|---|---|---|
| terms.js | linker 0; 18/22 clicked (never linked: topics, vps, mcp, squad); 0 unlinked; 0 bad cards; glossary 0 missing | ✓ |
| rules.js | 45 steps, 0 missing badge/worked, 0 bare terminal, 0 errors | ✓ |
| allsteps.js | 45 steps, 0 empty, 0 copy broken, 0 errors | ✓ |
| generic.js | 0 / 0 / 0 | ✓ |
| stagebox.js (from review/r2) | 3/3 distinct in the 5 changed stages, 0 dead; Install, Model and Chat apps 0 nodes (same as baseline) | ✓ |
| clicktest.js | 184 tested, 4 dead (the known Library tabs), 0 script errors | ✓ |
| jscheck.py | ALL SCRIPTS OK | ✓ |

**Missing guard:** the terms.js linker check uses 5 sample sentences, and none has a plural. Add "Squads" or "tokens private" as a case, or a whole-page check that the text with icons removed equals the shipped text (textdiff.js does this).

## Anti-patterns (57 list)
- **Inconsistent Patterns (Medium):** singular and plural mismatch in headings and breadcrumbs.
- No Critical or High.
- No deceptive, urgency or consent patterns.

FAIL
