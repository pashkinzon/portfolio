# Editorial Portfolio Website MVP — refined version

This is a static one-page portfolio website in an editorial lime/olive collage style.
It is intentionally lightweight: only HTML, CSS, JavaScript, and replaceable assets.

## What changed in this refinement

- Hero name scaled down so it no longer collides with the bento cards
- Left/right composition improved: hero copy stays in the left column, content cards live on the right
- Bento layout made more magazine-like with offset card heights
- Card placeholders replaced with cleaner mock dashboard-style visuals
- Removed diagonal placeholder texture from project screenshots
- Warmer olive-chartreuse background color
- Navigation spacing and letter-spacing improved
- Smaller, lighter brand mark
- Footer/contact strip added in the reference style
- CTA underlines made thicker and more intentional

## How to edit

Open `index.html`, `styles.css`, and `script.js` in VS Code.

## Replace assets

Put your real files into the `assets/` folder using these exact names:

- `about-photo.jpg` — personal/city/work-life image
- `project-layout-dashboard.png` — anonymized Layoutbausteine dashboard screenshot
- `project-fuks-dashboard.png` — anonymized FUKS dashboard screenshot
- `project-cafe-website.png` — café/restaurant website screenshot
- `Pavel_Polishchuk_CV.pdf` — your downloadable CV

The current project images are polished mock placeholders, so the site already looks presentable before you replace them.

## Important confidentiality checklist

For work projects, do not publish:

- real internal company names unless explicitly allowed
- vendor names
- internal URLs or system names
- real KPIs, real sales numbers, real product/category IDs
- screenshots with sensitive filters, usernames, market IDs, or article IDs

Best approach: recreate screenshots with mock data and neutral labels.

## Contact placeholders

Search in `index.html` for:

- `hello@example.com`
- `LinkedIn`
- `GitHub`
- `Mannheim / Heidelberg, Germany`

Replace them with your real public contact details.

## Style changes

The main design variables are at the top of `styles.css`:

- `--paper` controls the olive-lime background
- `--outer` controls the grey textured background
- `--ink` controls the black text
- `--cream` and `--card` control the card/paper areas

## Deploy

You can deploy this as a static site on GitHub Pages, Netlify, or Vercel. No backend is required.
