# Desktop portfolio design QA

Source: `/var/folders/zc/751mh5p55cx5qgk1qjfs1jch0000gn/T/codex-clipboard-31ff9942-37c2-4e5f-af40-6cbe378c174f.png`, image 3 from the request. The board is 1536 × 1024 image pixels. The left panel occupies approximately 846 × 950 image pixels and represents a 1440 px desktop viewport. Compare its contents at roughly 1.70 CSS pixels per source image pixel. The board's title labels and adjacent mobile panels are outside the desktop comparison.

Implementation evidence: in-app browser screenshots in this chat for `http://localhost:3000/`, including the final 1440 × 1618 CSS px full landing comparison and 1440 × 720 hero crop. Screenshot dimensions match the viewport clip dimensions. Compared in the light theme at scroll position zero with navigation closed. Also captured Contact at 1440 × 1000 and homepage at 390 × 844.

## Findings and fixes

- P1, desktop layout and hierarchy. The previous site used paired project cards and a spacious standalone career and skills band. The mockup uses evidence-left project rows and a compact two-column overview. The revised full landing shows both project rows and the overview in the measured reference positions.
- P2, hero typography. The first implementation pass wrapped the role badge into two lines at 1440 px and pushed the headline downward. The final hero crop confirms a single-line badge, four headline lines, and the teal italic accent. Plus Jakarta Sans behaves consistently across reloads and is a visual substitute for the unidentified source font.
- P2, evidence frame proportions. The first comparison showed almost identical row heights. The final pass widens both frames and uses a shorter frame in the IFGPay Hub row, with the teal outlines and empty evidence required by the portfolio brief.
- P3, remaining differences. The generated character artwork and bottom edge have slightly different contours. The page includes the existing functional footer in place of the source's decorative bottom wave. Project summaries and role names use the CV-led site copy, and the evidence frames retain small text labels.

## Verification

- Typography: desktop font loaded successfully in the browser, with variable weight and italic face. Checked headline wrapping and spacing, button labels, case study titles, and the compact timeline.
- Layout: no horizontal overflow at 390, 768, 1024, 1440, or 1820 CSS px. Checked both the full view and the focused hero region.
- Color and imagery: checked cream background, teal buttons and outlines, coral accents, empty evidence frames, and the right-aligned desktop-only WebP. The 390 px screenshot uses the original mobile art.
- Content and interactions: checked the homepage anchor, PWA case-study navigation, keyboard toggle of the mobile menu, Contact navigation, and the résumé target. No browser errors were captured during these interactions.

final result: passed
