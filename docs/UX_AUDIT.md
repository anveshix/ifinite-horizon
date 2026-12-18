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

## Not changed — needs a decision

- Only Periodic Classification is labelled formative. The 2026–27 syllabus also lists Evolution and Electromagnetic induction / motor / generator as formative-only, but the source is ambiguous on whether that is whole chapters or topics. Confirm with a subject teacher, then flag the topics.
- Sidebar subtitle "Science in 3D · Class IX & X · 2026–27" wraps to three lines at the default text size.
- Stage toolbar still hides "All labels", "Reset view", "Simulator" and "Mind map" at this width; consider moving them into the "More" menu on every width.

## Follow-up

- Class IX unit labels are shortened to "World of Living · 27 marks", "Matter · 25", "Earth as a System · 5", "Motion, Force, Work & Sound · 23". They carry no Roman numerals on purpose: the app lists the Earth chapter (app ch 8) before the Motion chapters, which differs from the CBSE unit order, so numbering by appearance would be wrong and numbering by CBSE would jump. Reordering Class IX needs a decision because chapter keys and report codes depend on the current order. The "not chapter-specific" caveat stays in `docs/class9-coverage.json`.
