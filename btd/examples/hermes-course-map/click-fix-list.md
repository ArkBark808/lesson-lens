# Fix list: clicks that do nothing (the owner, 21:01) — found by tools/clicktest.js

Run: `node tools/clicktest.js examples/hermes-course-map/hermes-field-study.html` (needs Playwright). Must end with dead: 0, sameResult: [], scriptErrors: [].

Current result (Dec 10, 21:15 UTC): 36 clickables tested, 1 dead, 9 that show the same thing as a sibling:
1. **Model › Backup provider** and **Model › Fallback** open the exact same panel as Primary model (a generic "Model routing" text). the owner sees "nothing happens". Each box must open its own content in place, right under the box, joined by a line: Backup → "Add Nous Portal backup" card (sign in to Nous Portal, add as backup provider, test by switching off main). Fallback → "Set GLM 5.2 fallback" card. Primary → "Sign in with ChatGPT", "Turn on device code", "Pick GPT-5.5 Fast". Each card: small picture or icon, copy prompt, "Something went wrong?".
2. **Model › Identity files / Memory hub / Security / board pictures** all open the same thing as "Course map". Each board picture must open its own enlarged picture.
3. **Install › Install Hermes** and **Launch desktop** show the same as "Download desktop app"; **Use a non-admin account, Install Hermes desktop, Connect model access, Check gateway health** show the same as "Choose Orgo cloud". Each step card opens its own detail.
4. **Close** in the side panel can't be clicked (covered or off-screen). Make it reachable, top-right, always visible.
5. No side drawers for step content: open in place under what was clicked, with a connector line and the breadcrumb updated.
