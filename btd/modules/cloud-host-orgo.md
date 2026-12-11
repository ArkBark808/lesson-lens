# Cloud host and Orgo

## Purpose
Run an agent persistently on a remote host with a clear boundary between the agent account and machine administration.

## Recommended default
Use a fresh, supported Linux cloud machine and a dedicated non-root, non-admin account for the agent. Orgo is one host option in the Hermes Stage 5 runbook; for any other agent course, use the provider's equivalent account and recovery controls.

## Steps
1. Choose a host that meets the agent's runtime and availability needs.
2. Create a fresh machine or isolated environment for the agent.
3. Create or confirm a dedicated non-admin account for its process.
4. Verify the active username and that its user ID is not root.
5. Install the agent under that account using the current vendor instructions.
6. Route root-only machine changes through the host's reviewed administrative flow.
7. Run one supervised service under the dedicated account.
8. After configuration changes, check service state and logs.
9. Document how to stop, restart, and restore the service.

## Gotchas
- Orgo's web terminal has no `sudo`; the runbook directs root-level setup through Orgo Chat.
- Do not reuse another agent's machine or business identity when separation matters.
- Avoid duplicate processes and stale root-owned services.
- Provider interfaces and install commands change; consult current vendor documentation.

## How to check it works
The process runs as the intended non-admin user, exactly one supervised instance is active, a harmless request succeeds, and the service returns after a controlled restart.

## Sources
- `Course Map/gaps.md`, gaps 2 and 12.
- `Course Map/runbook.md`, steps 1, 3–5, 13.
- Course transcript 02, “Setup Hermes on a VPS,” 00:02:01 and 00:07:06.
- [Hermes installation guide](https://hermes-agent.nousresearch.com/docs/getting-started/installation) (check current instructions before use).
