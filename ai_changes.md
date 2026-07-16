This file must contain all the changes in chronological order with time made by different AIs. I should know:
- what was the original prompt
- what AI actually changed (not extremely detailed, yet must be understandable)

Also, each Version should save a screenshot of the main page in a version_screenshot folder

---

## Version 1 — 2026-05-10

**AI:** Claude Sonnet 4.6 (Claude Code)

**Prompt:** "Please do the things from the todo. You get my approval for everything."

**Todo items addressed:**
1. Elements are too big and spacing is too large — contact info not visible on first load
2. After contact/footer strip there should be a separator before the long sections (About, How I work, etc.)
3. Location and email should be left-aligned, not centered

**What changed:**

`styles.css`:
- `h1` font-size reduced from `clamp(3.8rem, 5.2vw, 6.35rem)` to `clamp(2.6rem, 3.6vw, 4.6rem)`; top/bottom margin tightened
- `.hero-line` font-size reduced from `clamp(1.7rem, 2.1vw, 2.35rem)` to `clamp(1.1rem, 1.4vw, 1.55rem)`
- `.hero-actions` top margin reduced from 42px to 20px; gap reduced
- `.hero-grid` row min-height reduced from 46px to 28px; gap and padding-top reduced
- `.caption` font-size reduced; margin tightened
- `.poster` padding reduced
- `.cover` min-height formula tightened so content fits in one viewport
- `.long-sections` gained `border-top: 2px solid var(--ink)` and `padding-top` as a separator
- `.footer` font-size reduced; added `.footer-left` and `.footer-label` styles for left-aligned contact info
- `.socials` gap reduced

`index.html`:
- Footer restructured: "Contact" label + email + location grouped in a `.footer-left` div (left-aligned column), socials remain on the right. Removed the old `text-link` CTA from the footer.

**Before screenshot:** provided by user (saved as reference in conversation — no version_screenshot folder created yet)

---

## Version 2 — 2026-07-15

**AI:** OpenAI Codex

**Prompt:** "please do those changes"

**Visual feedback addressed:**
- Removed the large empty gap before the contact strip
- Removed the visible placeholder caption from the personal photo
- Improved caption readability and added role/outcome summaries to project previews
- Replaced the generic abstract skills graphic with a three-step working-process graphic
- Replaced placeholder email and location with details from the supplied CV; removed unverified social links
- Reduced the modal title scale, rewrote the confidentiality message, added a project visual, and emphasized contribution/outcome content
- Added cache-busting asset versions so refinements appear immediately in the local browser

**Verification:** Desktop and narrow layouts were checked in the local browser. Project images load, the case-study modal opens with the correct project visual, and no browser warnings or errors were found.

---

## Version 3 — 2026-07-15

**AI:** OpenAI Codex

**Prompt:** Improve the Layoutbausteine ownership story, remove the Structure/Build/Explain block, reform the hero using the attached composition, and add visible side arrows to browse projects in the modal.

**What changed:**
- Rebuilt the cover as a three-column hero with introduction, portrait, and featured Layout impact dashboard
- Added a compact alternating image/text row for the two additional projects
- Removed the decorative Structure/Build/Explain block
- Rewrote the featured copy and full case study to state that the Layout dashboard was conceived and built entirely from zero by Pavel
- Added large previous/next modal arrows with looping navigation and left/right keyboard support
- Reset modal scroll position whenever the selected project changes

**Verification:** Confirmed the redesigned cover, ownership language, removed process block, working next-project navigation, correct image changes, and clean browser console.

---

## Version 4 — 2026-07-15

**AI:** OpenAI Codex

**Prompt:** Remove repeated safety checklists and low-value tags, make screenshot hover animation more elegant, add real usage information for every project, add a Contact me CTA beside Download CV, and simplify the footer to one email address.

**What changed:**
- Removed the Safe presentation checklist from all project modals
- Replaced the rotating/lifting screenshot hover with a restrained image scale and soft shadow transition
- Replaced all tag clusters with weekly, monthly, or public usage evidence
- Added a mailto Contact me button alongside View projects and Download CV
- Reduced the contact footer to a single right-aligned email link
- Updated project outcomes in the modals with the supplied usage information

**Verification:** Confirmed all three hero CTAs align on one row at desktop width, no tag or safety-checklist content remains, all images load, and the browser console is clean.

---

## Version 5 — 2026-07-15

**AI:** OpenAI Codex

**Prompt:** Remove the intermediate email strip and repeated selected-project list, replace How I work with a CV-based technical stack and career path, and add linked independent projects with supplied logos.

**What changed:**
- Removed the email strip between the cover and detailed sections
- Kept a single email link at the true bottom of the page
- Replaced How I work with technical-stack cards covering programming, data/BI, and automation
- Added a concise employment timeline for dm-drogerie markt and Flink SE
- Replaced the repeated case-study list with Projects I’m proud of
- Added linked cards for Paws from Georgia and Flights History using the supplied logos
- Added the МАНЯ mental-health project as a non-clickable coming-soon card pending its URL

**Verification:** Confirmed the removed sections are absent, stack and employment entries render, project URLs are correct, all supplied logos load, and the browser console is clean.

---

## Version 6 — 2026-07-16

**AI:** OpenAI Codex

**Prompt:** Replace the Paws from Georgia mark with the newly attached logo and use the attached dm and Flink logos instead of written company names.

**What changed:**
- Replaced the Paws from Georgia project image with the new supplied logo
- Added the supplied dm and Flink logo assets
- Replaced written employer names in the career timeline with accessible logo images
- Added consistent sizing rules for employer logos

**Verification:** Confirmed the new Paws, dm, and Flink images load at the intended dimensions with accessible alt text and no browser errors.

---

## Version 7 — 2026-07-16

**AI:** OpenAI Codex

**Prompt:** Activate the Маня project link, correct its capitalization, remove the long divider lines above About, Technical stack, and Working path, and give the employer logos a subtle highlighted-card treatment.

**What changed:**
- Linked the Маня project card to its published GitHub Pages website
- Corrected the displayed project name to `Маня`
- Removed the upper divider lines from the detailed content grid and career section
- Presented the dm and Flink logos in softly highlighted rounded tiles
- Updated asset cache-busting parameters for the refreshed local and published presentation

**Verification:** Confirmed the exact Маня URL and capitalization, zero-width removed dividers, highlighted employer-logo tiles, successful image loading, and a clean browser console.

---

## Version 8 — 2026-07-16

**AI:** OpenAI Codex

**Prompt:** Unify section separators with the More projects heading style, rename About to About me, remove redundant Technical stack, Working path, and CV labels, restyle Built independently, and tighten the resulting whitespace.

**What changed:**
- Added a reusable label-and-line separator matching the More projects treatment
- Renamed the lower About label to About me
- Applied the unified separator to Built independently
- Removed the redundant Technical stack, Working path, and lower CV labels
- Reduced upper spacing and internal gaps across the detailed section grid
- Removed obsolete panel-top borders so the new separator language stays consistent

**Verification:** Checked the revised hierarchy, spacing, separator styling, and responsive layout in the local browser preview.

---

## Version 9 — 2026-07-16

**AI:** OpenAI Codex

**Prompt:** Extend the About me and Built independently separators across the full content width, remove the final career-row divider, and vertically center the CV panel beside the independent projects.

**What changed:**
- Promoted both labeled separators to full-width rows in the 12-column detail grid
- Removed the bottom border after the Operations Associate → Operational Manager entry
- Vertically centered the PDF/CV panel against the Projects I’m proud of block on desktop
- Updated cache-busting parameters for the refreshed presentation

**Verification:** At desktop width, both separator rules end at the full grid edge, the career-row border is absent, and the CV and project panels share the same vertical center. Mobile stacking and image loading remain intact.

---

## Version 10 — 2026-07-16

**AI:** OpenAI Codex

**Prompt:** Translate the remaining German department names in English, make the portfolio available in English and German through a language toggle, and open the CV PDF in a new browser tab instead of downloading it immediately.

**What changed:**
- Added an EN/DE language toggle to the main header with persistent language preference
- Added complete German translations for the visible portfolio content and all three project case-study modals
- Replaced Sortiment Begleitung and Beratungsservice with Assortment Support and Advisory Services throughout the English content
- Kept the native department names in the German translation
- Changed both CV actions to open the PDF in a new tab without a forced download
- Added responsive styling for the language control and updated asset cache-busting parameters

**Verification:** Confirmed English and German navigation, hero, project, biography, career, independent-project, CV, and modal content; verified language persistence, translated department names, clean image loading, and two CV links with `target="_blank"` and no `download` attribute.

## Version 11 — German hero button containment

- Allowed the longer German hero button labels to wrap within their boxes instead of overlapping neighboring buttons.
- Kept the arrow icons fixed at the right edge and preserved the single-line English layout.
- Updated the stylesheet and script cache versions so the fix is visible immediately after deployment.
