# Model choice and spend controls

## Purpose
Choose a model that fits the job and constrain ongoing usage so continuous or repeated work stays predictable.

## Recommended default
Start with the least costly capable model at low reasoning for routine tasks. Set provider-side usage limits where available, monitor actual use, and define a hard usage stop. Choose a fallback from a separate supported route when resilience is needed.

## Steps
1. Write down the task's quality, speed, and privacy needs.
2. Select the least costly model that meets those needs.
3. Set reasoning effort to the lowest level that works.
4. Check the provider's current pricing and available usage controls.
5. Set a spend or usage limit before enabling recurring work.
6. If needed, configure a supported fallback on a separate provider route.
7. Run a small representative task and inspect quality and usage.
8. Review usage after the first operating period and adjust the model or cap.

## Gotchas
- A model fallback is not a backup of configuration, memory, or data.
- A second label for the same failed provider is not an independent fallback.
- Provider pricing, model names, and caps change; verify at the source.
- Do not enable schedules before verifying the request volume and limits.

## How to check it works
Confirm the active model and reasoning setting, verify the cap in provider controls, test normal routing, and test fallback behavior without exposing credentials. Compare actual usage with the expected budget.

## Sources
- `Course Map/gaps.md`, gap 4 and gap 7.
- `Course Map/runbook.md`, steps 6–7 and “Done means.”
- Course transcript 04, “Set Up Your Computer & Repair Buddy,” 00:00:00.
- Course transcript 05, “Install Hermes & Connect Its Brain,” 00:01:00.
- Course transcript 02, “Setup Hermes on a VPS,” 00:05:06.
