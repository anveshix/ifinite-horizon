# UX audit — Dec 2026

Method: VectorLab UX skills (ux-audit hard gate) plus the frontend-design brief. Screenshots at 1280 and 375 px before and after, a browser check of the pager order, `npm test` (all suites pass).
Profile: `.ux-profile.md` missing, so catalog defaults were used.

## Fixed

| # | Problem | Fix |
|---|---|---|
| 1 | Home course tabs (Class X / IX / IX Advanced) overlapped: an inline 520 px cap squeezed three tabs into four columns. | Three equal tabs; stacked rows with a left marker under 640 px. |
| 2 | Sidebar course tabs left "IX Advanced" as an orphan on a second row. | Class X and IX share a row, IX Advanced takes the full row. |
| 3 | The "Parts of this model" list was open by default and covered the 3D model (and the lesson text on phones). | Closed by default. It is still visually hidden but keyboard-reachable and appears on focus (existing a11y rule). |
| 4 | Stage toolbar wrapped to two rows on desktop. | One row; breadcrumb truncates; Auto rotate is icon-only under 1500 px. Phones fade the scroll edge. |
| 5 | Phone home header: nav labels wrapped ("Mind / map") and "For teachers" sat alone. | Brand and teacher button share a row; nav is one scrollable row. |
| 6 | Course structure: Class X chapter numbering ran 1, 2, 3, 4, **14**, 5 … in the sidebar and put chapter 14 last, under "Chemistry", on the home grid. Groups were subjects, not CBSE units. | Class X is grouped by CBSE unit with marks (I Chemical Substances 25, II World of Living 25, III Natural Phenomena 12, IV Effects of Current 13, V Natural Resources 5), matching Class IX and the mind map. Periodic Classification sits in Unit I after Carbon, badged ★ and labelled "Formative only — not in the year-end exam". Home, sidebar and the Previous/Next pager now agree on one order. |

Chapter keys (`ch14/...`) and the model order used by student report codes are unchanged, so saved progress and existing report codes stay valid.

## Also fixed in the second pass

| # | Problem | Fix |
|---|---|---|
| 7 | "My report" dialog ran past the right edge on phones (inputs, chips and chart cut off). | The grid item may now shrink; the dialog scrolls if the screen is short. |
| 8 | Mind map on phones opened on an empty dotted area, with the root off screen. | It opens scrolled to the root node. |
| 9 | Formative-only topics inside a chapter (Evolution topics, Electromagnetic induction, Electric motor) carried no marker in the sidebar. | They now show "Formative only — not in the year-end exam", taken from the app's own topic data (no new claims). |
| 10 | Sidebar tagline wrapped to three lines. | Balanced two lines; "Class IX & X" no longer splits. |

Checked and fine: "All labels", "Reset view", "Simulator" and "Mind map" are inside the stage "More" menu, so nothing is lost on desktop. Remaining horizontal scroll rows (simulator picker, mind-map unit chips) are intentional.

## Follow-up

- Class IX unit labels are shortened to "World of Living · 27 marks", "Matter · 25", "Earth as a System · 5", "Motion, Force, Work & Sound · 23". They carry no Roman numerals on purpose: the app lists the Earth chapter (app ch 8) before the Motion chapters, which differs from the CBSE unit order, so numbering by appearance would be wrong and numbering by CBSE would jump. Reordering Class IX needs a decision because chapter keys and report codes depend on the current order. The "not chapter-specific" caveat stays in `docs/class9-coverage.json`.

## Class X chapter sweep (Dec 2026)

All 105 Class X topics were opened at 1280 px and 375 px: no script errors, no failed requests, no horizontal overflow, every topic has a title, Hindi text and a quiz.

Fixed:

- Wide text panels (Periodic Classification, Life Processes reading cards, Evolution, etc.) were cut off left and right on phones. Scenes with a `gpanel` now report their width and the camera zooms out far enough to fit it.
- Heterotrophic nutrition: the text card sat half outside the stage and its lines were clipped. It is now centred above the cell and wraps its text.
- Ozone step 2 had no Hindi sentence (only the equation). Added one.
- The sidebar did not follow the current topic: opening a topic from a link or Previous/Next left it scrolled out of view. It now scrolls to it.

Known, not changed: the dark text cards (Exothermic reactions, pH in everyday life, Chemicals from salt, Life processes, Respiration, Excretion in plants, Copying DNA, Family planning, Variation, Fossils, Evolution by stages, Concave mirror applications, Periodic Classification) still use a dark palette inside the light UI and small type. They have no part labels. Redrawing them is a larger design task; the lesson panel carries the same text at normal size.
