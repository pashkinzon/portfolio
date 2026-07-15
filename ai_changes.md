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
