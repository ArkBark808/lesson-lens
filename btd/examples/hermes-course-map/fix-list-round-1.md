# Fix list, round 1: Hermes course map (Claude check, Dec 10, 2026)

Checked against the bar in docs/PRD-build-and-upgrade-loop.md. Data is strong (24 sessions, 112 skills, 281 steps, 15 defaults, 42 diagrams, gaps). The page reads like a catalog: about 30,000 px tall, card grids, only one drawn picture.

1. **Big picture on top.** Replace the stat tiles row as the opener with one journey diagram: install → connect a model (with Nous Portal backup) → chat apps → memory and skills → tools (Gmail/Calendar/GitHub) → squads/profiles → guardrails → selling it. Each stage is clickable and filters the page to its sessions.
2. **Draw all 42 diagrams.** Render each `diagram.nodes/edges` as an SVG picture (boxes and arrows), shown inline in its session and in a "Pictures from the course" gallery. Session 01 at 17:27 (model routing) is the showcase: put it first.
3. **Sessions as a path, not a grid.** A vertical route with the 24 sessions as stops, grouped by journey stage; collapse each stop's skills and steps until clicked.
4. **"Build my personal Hermes" path.** A toggle that shows only the steps needed for that goal, in order, with the 15 defaults pre-chosen as green chips and the 12 gaps inserted where they bite (red markers), each linking to gaps.html.
5. **Connected-to highlighting.** Clicking any item highlights every related session, skill, step, diagram and gap, and dims the rest.
6. **Transcript proof.** Fix the session timestamps (all cards show 00:00). Every item's drawer opens the transcript at its moment with the words highlighted, as in examples/hermes-11-ai-team.html.
7. **One hands-on piece.** A model-routing builder: pick main model, backup and fallback; it writes the exact Hermes setting to paste. Codex/ChatGPT as the default main model, never Claude for Hermes.
8. **Quiz.** 5 scenario questions from the course, with instant feedback and the source moment.
9. **Shorter page.** Tabs or filters for Skills, Steps, Defaults, Gaps so the default view fits in about 4 screens.
10. **Glossary pop-ups** for VPS, gateway, profile, squad, MCP, Composio, allowlist.

Keep: the colors, the type, the data file, the drawer.
