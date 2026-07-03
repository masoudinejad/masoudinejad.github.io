# Website review — masoudinejad.xyz

Reviewed: `index.html`, `experience.html`, `publications.html`, `downloads.html`
Method: rendered all four pages in headless Chromium (Playwright) at 320/375/768/1280/1920px, in light + dark mode, in English + German; ran an automated WCAG 2 AA contrast audit (`axe-core`); read every source file (`site/*.jsx`, `site/*.css`) and all content in `Data.jsx`/`i18n.jsx`; spot-checked outbound links live.

All findings below have been fixed and verified (see git history for individual commits). Nothing remains open from this pass.

---

## 5. What's already solid (not a complaint, context for the above)

- No horizontal-scroll/overflow bugs at any tested width (320–1920px) on any of the four pages.
- All 43 file paths referenced in `Data.jsx`'s `DOWNLOADS` list resolve to real files in the repo; none are missing.
- Spot-checked outbound links (Wikipedia/Dezful, ORCID, GitHub, Google Scholar, Coursera verification pages) all resolve with 200 OK.
- Dark mode is implemented consistently across all four pages with no obvious broken/unthemed elements.
- German translations are otherwise fluent and complete for all UI chrome (nav, section headers, buttons).
- Publication/experience/download counts shown in the hero and section headers ("34 publications", "6 research & engineering roles") are correctly derived from the underlying data arrays, not stale hardcoded numbers.
