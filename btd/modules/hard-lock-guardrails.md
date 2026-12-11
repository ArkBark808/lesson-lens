# Enforced tool guardrails

## Purpose
Prevent an agent from reaching sensitive actions even when its prompt or plan requests them.

## Recommended default
Place an enforced deny filter between the agent and tools. Block send, delete, and write operations by default, including alternate and batched routes. Protect the guard configuration from agent edits and bypass restarts.

## Steps
1. List every connected tool and the actions it can perform.
2. Mark actions that can send, delete, publish, spend, or change access.
3. Define the deny rules at the tool boundary, not only in the agent prompt.
4. Cover alternate tool names, batch operations, and indirect routes.
5. Prevent the agent from editing or disabling the guard configuration.
6. Prevent restart or duplicate-process paths from bypassing the guard.
7. Test harmless allowed work to ensure the guard does not break setup or sign-in.
8. Test a safe simulated prohibited action and confirm it is blocked before execution.
9. Recheck the guard after each tool or configuration change.

## Gotchas
- Prompt instructions are not technical enforcement.
- A filter may block legitimate authentication or setup flows; test those explicitly.
- Do not test against real recipients, production data, or destructive operations.
- Alternate and batched calls can bypass a narrow rule set.

## How to check it works
Inspect the installed policy, exercise allowed and denied paths with harmless test cases, and verify logs show refusal before any external side effect. Confirm the agent cannot edit the guard or restart around it.

## Sources
- `Course Map/gaps.md`, gap 5.
- `Course Map/runbook.md`, steps 11–13.
- Course transcript 13, “Your Daily Morning Briefing on Autopilot,” 00:00:00.
