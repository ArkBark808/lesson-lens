# Claude review 1: hermes-field-study.html (independent, 2026-12-10)

1. Clicked each of the 3 diagram boxes in Install, Chat apps, Memory, Tools, Squads, Guardrails, Sell it. All 3 boxes in a stage open the same drawer (same `openItem` id, e.g. `diagram-12-82` for all of Tools), and the breadcrumb does not change. Each box should open its own content. **Blocker.** The click tester missed this: it only tested 18 items and reported sameResult: [].
2. Clicked "Something went wrong?" on any step. It opens the whole Library (23 timestamps such as "01 · 00:09:11" on screen) and scrolls to the same all-stage troubleshooting map for every step. It should show only that step's symptoms, with no timestamps. **Blocker.**
3. Clicked Copy prompt on all 5 Guardrails steps. All 5 copy the same "Review Discord and Telegram access controls…" prompt. Each step should copy its own prompt. **Major.**
4. Opened Guardrails. Its picture is the model-routing diagram (Primary/Backup/Fallback). The Install picture and the home "Course map" thumbnail are an OpenClaw security prompt. Each picture should match its stage. **Major.**
5. Clicked a step card. The page scrolls to y=827 and the step opens about 700px below the screen, so the click seems to do nothing. The same happens with the home model boxes. The view should scroll to the new content. **Major.**
6. Opened "Check gateway health". The description shows twice, followed by a Hostinger note that contradicts Orgo, and there is no step picture. It should open on a picture with short labels. **Major.**
7. Clicked "Go back to step 1" in a fix. It lands on the Install stage, not the step you came from. **Minor.**
8. Phone (390px): the Library pill covers the end of the title. **Minor.**

Passed: no script errors; no broken visible images; 61 words on load; no timestamps on load, stage or step views; breadcrumbs update on step cards and can be clicked; runbook.html, its anchors and quiz.html resolve; no horizontal overflow on phone; Map view renders.

FAIL
