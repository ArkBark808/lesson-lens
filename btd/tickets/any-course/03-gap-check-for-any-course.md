# 03: Gap check for any course

**GitHub issue:** #5 (https://github.com/SOURCE-OWNER/lesson-lens/issues/5)

**Status:** ready-for-agent

## What to build

Compare a course map with what a real build needs (accounts, hosting, chat app, keys, spend caps, guardrails, backups). Output a gap list where each gap has a recommended default, reusing modules/ where one already fits. The learner approves the list once.

## Acceptance criteria

- [ ] One command produces a gap page for any course folder
- [ ] Each gap has one recommended default and links to a module when one exists
- [ ] New gap fixes are saved as reusable modules/
- [ ] Running it on Hermes finds the known gaps (Discord, hosting, GitHub, spend, hard locks)

## Blocked by

- #4 (ticket 02)

Source: docs/PRD-spin-through-any-course.md
