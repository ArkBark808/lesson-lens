# Fix list, round 3 (last): Hermes course map (Claude re-check, Dec 10, 2026)

Round 2 is close: journey picture and first-screen diagram are there, no script errors. Visible bugs at 1400 px wide:

1. **Model diagram overflows its card** (right box sticks out past the border), box text is about 9 px and the arrow labels are cut off ("rimary rou"). Stack the three boxes vertically or widen the card; text at least 14 px; arrow labels fully visible ("if down →").
2. **Session thumbnails are broken images** (alt text "Model..." shows instead of a picture). Render each thumbnail as inline SVG from the diagram data, or a data: URI; never an external/relative file.
3. **Default chips still show only names** ("Primary model", "Reasoning setting"). Show the value on the chip itself: "Main model: ChatGPT (Codex)", "Reasoning: low", "Backup: Nous Portal", etc.
4. Test at 1400 px and 390 px (phone) widths with a headless screenshot before pushing; nothing may overflow.

After this round, stop and report what's still imperfect.
