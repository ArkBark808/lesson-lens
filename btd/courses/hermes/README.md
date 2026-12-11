# Hermes course folder

Everything Hermes-specific for the Hermes Field Study lives here. The shared engine is `engine/field-study/page.html`; it holds no Hermes words or steps.

Rebuild the page (run from `btd/`):

```
python3 build.py fieldstudy courses/hermes
```

| File | What it holds |
|---|---|
| `course.json` | Course name, where the page is written, and `courseWords` (words the engine must never contain) |
| `field-study/course-data.js` | Sessions, skills, steps, defaults, diagrams, gaps, prompt cards |
| `field-study/stages.js` | The 8 stages and their parts |
| `field-study/telegram-steps.js`, `later-steps.js` | Step-by-step actions, copy boxes, proofs |
| `field-study/troubleshooting-map.js`, `step-trouble-a.js`, `step-trouble-b.js`, `next-checks.js`, `box-facts.js` | Troubleshooting data |
| `field-study/terms.js` | Tap-to-explain term cards |
| `field-study/*-section.html` | Course-specific page sections |
| `field-study/strings.json` | Smaller course text; key = the `{{slot:name}}` it fills in the engine |
