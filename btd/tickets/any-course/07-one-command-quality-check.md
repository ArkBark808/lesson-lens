# 07: One-command quality check

**GitHub issue:** #9 (https://github.com/SOURCE-OWNER/lesson-lens/issues/9)

**Status:** ready-for-agent

## What to build

Run the release gate in one go: clicktest, the tool tests, and a reviewer pass (Gemini, Claude reviewer as fallback when Gemini is out of quota). Output a pass/fail table.

## Acceptance criteria

- [ ] One command runs clicktest, tests and reviewer
- [ ] Writes a pass/fail table next to the output
- [ ] Falls back to the Claude reviewer when Gemini fails, and says so

## Blocked by

- #3 (ticket 01)

Source: docs/PRD-spin-through-any-course.md
