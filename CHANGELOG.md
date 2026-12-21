# Changelog

- 2026-12-11 KARPATHY: change=added Telegram section with per-step required fields baseline=no section after=8 steps, guard PASS, 18 VERIFY items decision=keep lesson=a guide step without the "what you should see" field loses buyers, so the guard now enforces it
- 2026-12-11 KARPATHY: change=moved guide and guard into GitHub, guard runs on every push baseline=guard ran only by hand after=guard PASS locally and in CI decision=keep lesson=a guard nobody runs is not a guard, so CI runs it
- 2026-12-21 KARPATHY: change=turned Claude Club and engineering lessons into 41 NotebookLM sources with an index and a guard baseline=no lesson sources, no notebooks after=41 sources in 2 notebooks, guard PASS, guard self-test catches a planted token, email and unlisted file decision=keep lesson=a source set without an index silently drifts from the notebook, so notebooklm/check_sources.py fails any unlisted, oversized or secret-bearing source
