# Lesson Lens

Step-by-step buyer guide for connecting a Hermes agent (our AI agent service) to the apps a client uses. Paying clients follow it on their own, so no step may assume knowledge.

## Files

- `lesson-lens.md`: the guide. Current section: Connect Hermes to Telegram (Telegram for Mac, 8 steps).
- `check_steps.py`: the guard. It fails if any `### Step N.` block is missing a required field (App, Click path, What you should see, Watch out, screenshot line, Last verified), if the 90-day re-check note is missing, or if anything shaped like a real bot token appears. It also counts open `[VERIFY: ...]` items.
- `CHANGELOG.md`: one line per change, in the KARPATHY format.

## Run the guard

```
python3 check_steps.py lesson-lens.md
```

The same check runs on GitHub on every push and pull request (`.github/workflows/check-steps.yml`).

## Rules for new sections

- Exact button and tab names, and which app. One screen per step.
- Write `[VERIFY: button name]` when unsure. Never guess a menu name.
- Every step carries `_Last verified: ..._`. Re-check every 90 days.
- Never commit a real token, phone number or ID.
