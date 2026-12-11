# Safe secret-entry helpers

## Purpose
Enter and store credentials without placing their values in agent conversations, command arguments, screenshots, or source files.

## Recommended default
Use a reviewed local helper for each secret. The person pastes directly into a hidden or controlled prompt; the helper clears the screen, validates without echoing the value, and writes only to an approved secret store. Keep a separate recovery copy in an approved password manager.

## Steps
1. Identify the exact credential and the service account it belongs to.
2. Confirm the helper's source and destination before using it.
3. Open the trusted terminal or secret manager directly.
4. Run the helper without putting the secret in its command line.
5. Paste the value only into the helper's prompt.
6. Confirm the helper clears the screen and validates without printing the value.
7. Store the credential in the approved secret store with restrictive permissions.
8. Save a recovery copy in the approved password manager if policy requires one.
9. Verify the service can authenticate without displaying or copying the secret back out.

## Gotchas
- Never send secrets to the agent, chat, logs, shell history, screenshots, or source control.
- Do not invent a helper command or trust an unreviewed script.
- Avoid printing environment variables or credential files while checking setup.
- Rotate a credential if it appears in an unsafe place.

## How to check it works
The intended service authenticates; the secret is absent from command history and logs; the helper does not echo it; and file/store access is limited to the intended account.

## Sources
- `Course Map/gaps.md`, gaps 7–9.
- `Course Map/runbook.md`, step 9.
- Course transcript 02, “Setup Hermes on a VPS,” 00:05:06.
- Course transcript 07, “Bring Your Agent Into Slack & iMessage,” 00:07:10.
