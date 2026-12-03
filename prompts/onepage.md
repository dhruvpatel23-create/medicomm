# /onepage — MedullaPrep one-page revision notes

Use this file as the instruction body for `/onepage <scope>`. Produce one concise, ruled revision sheet for each eligible starred question and add it to the question’s **Onepage Note** toolbar button. The main model answer and study workflow stay in place. A request for a preview or draft only produces the requested review assets. An invocation without a usable scope should ask which subject, topic or question to use. Writing or editing this prompt does not run it.

## Choose the questions

- Read `AGENTS.md` and the `theory` skill. Follow the theory skill’s sheet and typography conventions. Use the one-page limit, brevity and list layout below for this command.
- Resolve the exact subject, topic and canonical question in `public/short-notes.json`. Select records with numeric `emphasis > 0`, including one-star questions. `first N topics` refers to catalog order. Match repeated titles by question ID. Work through larger requests topic by topic, in order.
- Use the existing model answer and its checked references to extract the highest-yield material. Verify any newly introduced threshold, classification, clinical recommendation or dosing detail against an authoritative source. Address the exact question wording. If a question has no usable `answerDocument` or no matching app record, report that case rather than attaching the note elsewhere or generating a full answer as a side effect.
- For a revision request, update only the requested note and portions. Reuse other verified notes and existing app plumbing. Render once per usable draft, batch independent checks, and re-render only pages that need correction.

## Write for quick revision

- Start with the topic or question title and, when helpful, one or two plain sentences under **What it means**. Put the most examinable material immediately after that. Keep important medical terms so students know what to write in the exam. Briefly explain uncommon terms in context.
- Use the headings the question needs, such as **Classification**, **Diagnostic criteria**, **Clinical features**, **Rules and formulas**, or **Management**. Include the most useful definitions, thresholds, formulae, differentiating findings, important red flags and decisive treatment points. Keep a single idea per bullet whenever possible. Omit repeated recap, background history and lengthy explanations that do not answer the question.
- **Number classification groups 1, 2, 3 and onward as needed.** A number introduces one actual basis of classification or one stage in a flat list. Put every named subtype, grade or stage on its own line, with a short defining feature after it. Indent subtypes beneath their group. Never pack multiple type names and descriptions into a single paragraph. Preserve the actual hierarchy and order. Use a compact table when columns are needed, with each category on its own row and numbered groups where applicable.
- Put each formula or rule on its own line. Define symbols and units where needed, and use at most one short worked example if it prevents confusion. Give multi-part mnemonics or criteria one line per component. State qualifiers next to their rule.
- List distinctive clinical findings separately when combining them would obscure what the examiner expects. Put applicable management under a clear **Management**, **Treatment** or **Surgery** heading and present steps in clinical order. If a named operation is central to the question, reserve space for its indication, essential manoeuvre, structures at risk, endpoint and aftercare. Check drug doses, units, routes, schedules and relevant limits when a regimen belongs in the note. Keep classification-only notes focused on classification.

## Match the revised sheet

Use the [approved Astigmatism Onepage Note](../public/theory-answers/ophthalmology/topic-01/01-astigmatism/onepage-note.webp) as the reference. It is the version with red numbered classification labels, one line per subtype and visible space between prose bullets.

- Exactly **one A4 portrait page per question**. Use the theory skill’s warm beige sheet, pale blue-grey rules, left double margin, right margin and restrained MedullaPrep corner marks. Use a small subject and topic header and `1 / 1` in the lower right. Follow the existing proportions and export a sharp, compressed WebP, around 1654 × 2339 px as in the approved notes.
- Use Carlito Italic where available or Calibri Italic as in the approved rendering. Use dark blue-violet body ink, bold near-black section headings, a red double underline under the title, and muted red for list numbers and bullet markers. Use the title once. Align running text to the ruled baselines. Measure text before wrapping and keep lines clear of the right margin.
- **Spacing matters.** Leave one full blank ruled line between prose bullets or paragraphs, and roughly two between sections when space permits. Keep a numbered classification label close to its indented subtype lines. Group related one-line subtypes on consecutive rules and start every new label on a fresh line. Preserve more space between sections than between related rows. Use the available page height before considering smaller text. If it overflows, shorten wording, trim low-priority content, or tighten only the gaps within a related group. Keep readable body text and the footer clear.
- **Fill at least 75% of the usable ruled writing area on every page.** Measure vertically from the first body-text baseline to the last usable ruled line above the footer. The final substantive line, table row or diagram should reach at least the three-quarter point. Keep the standard spacing and font sizes. If a draft falls short, add relevant, verified exam points within the question’s scope and check the rendered page again.
- Add a small diagram only when it explains an important distinction more efficiently than prose. A compact numbered list is sufficient for most revision sheets. Keep the sheet legible at phone width and easy to enlarge in the toolbar viewer.

### Classification example — Astigmatism

Arrange the classification block like this, with the numbered labels in red and each subtype indented on its own ruled line.

1. **Meridians**
   - Regular — the two main meridians are at right angles.
   - Irregular — power varies unevenly, as in keratoconus or a scar.
2. **Steeper meridian in regular astigmatism**
   - With-the-rule — vertical, minus cylinder axis near 180°.
   - Against-the-rule — horizontal, minus cylinder axis near 90°.
   - Oblique — the main meridians lie diagonally.
3. **Focal lines in regular astigmatism**
   - Simple — one focal line is on the retina.
   - Compound — both lines are in front of or both behind the retina.
   - Mixed — one line is in front and the other is behind.

Follow with separate prescription rules for cylinder power, transposition and spherical equivalent, then a brief clinical and correction section. Apply the same hierarchy to other subjects using their own classification system.

## Publish and verify

1. Check local API readiness and the frontend’s unauthenticated session endpoint before and after changes as specified in `AGENTS.md`. Use the single `npm run dev` launcher and restart it when backend changes or catalog reloads require it.
2. Stage the WebP outside `public`. Inspect each rendered page for complete content, at least 75% coverage of the usable ruled writing area, numbered groups, distinct subtype lines, paragraph spacing, legible type, baseline alignment, and no clipping. Check the note against the selected canonical question.
3. Place one `onepage-note.webp` in the question’s existing `public/theory-answers/` directory. In `public/short-notes.json`, set the existing `answerDocument.onepageNote` field to its `/theory-answers/.../onepage-note.webp` URL. Preserve the model PDF, page previews, question identity, stars, review settings and annotations. Reuse the existing **Onepage Note** button in the model-answer viewer and study notepad; it appears only when the field is present. Apply the same sample or subscription access rules as the model answer.
4. Replace an existing note through a unique temporary file and atomic swap after verifying the new file. Keep one active WebP per question. For new catalog mappings, verify the asset exists before the atomic catalog write and avoid overwriting unrelated or concurrent edits. Remove successful staging copies after verification. Preserve failed-write backups as required by `AGENTS.md`. Keep model-answer PDFs and previews out of the cleanup.
5. Verify the catalog maps each selected ID to the correct WebP, the toolbar button opens that note, and closing it returns to the full answer. Check the asset response and existing access restrictions with permitted local or isolated checks. Report the notes added or revised, which checks ran, and any blocker. Use an isolated build output with public copying disabled when a build is needed.

## Examples

- `/onepage Ophthalmology / Errors of Refraction and Accommodation`
- `/onepage Ophthalmology / Errors of Refraction and Accommodation / Astigmatism`
- `/onepage Ophthalmology first 5 topics`
