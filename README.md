# Andrea Murillo Martínez — personal site

A small static website: no build step, no framework, no dependencies to install.
Open `index.html` in a browser to preview it.

## Files

| File | What it is | Edit it when |
| --- | --- | --- |
| `content.js` | Every word, link and list on the site | You want to change text, add a project, award, job or photo |
| `style.css` | Colours, fonts, spacing | You want to change the look. Colours are variables at the top |
| `index.html` | Home page skeleton | You want to add or reorder whole sections |
| `projects.html` | The "All projects" page | Rarely; it fills itself from `content.js` |
| `gallery.html` | The chip gallery page | Rarely; it fills itself from the projects in `content.js` |
| `main.js` | Turns `content.js` into both pages | Rarely |
| `assets/` | Images and PDFs | You add a photo or CV |

## Common edits

- **Change text**: edit the words between quotes in `content.js`.
- **Add a project / job / award**: copy one `{ ... },` block in the matching list in `content.js`, paste it, change the text. Lists display in the order written.
- **Add a chip photo, test setup or poster to a project**: put the file in `assets/` (prefixes `CG_` chip, `CT_` test setup, `P_` poster) and write its path in that project's `chip`, `setup` or `poster` field. The chip photo becomes the card picture, a link appears at the bottom of the card, and chip and setup pictures are added to the gallery automatically. Use JPG or PNG, not HEIC.
- **Move the gallery**: `galleryPlacement` in `content.js` is `"page"` (its own page, `gallery.html`) or `"home"` (a strip on the home page).
- **Choose the three projects shown first**: reorder the blocks in `projects`; the first three are visible on the home page, the rest scroll sideways, and all appear on `projects.html`.
- **Change or hide the quote**: edit `quote` in `content.js`; an empty `text` hides it.
- **Add a gallery photo that belongs to no project**: fill in `src`, `caption` and `alt` in the `gallery` list.
- **Add your portrait** (shown in the arch at the top): put the image in `assets/` (for example `assets/andrea.jpg`, roughly 4:5 portrait) and set `photo: "assets/andrea.jpg"` in `content.js`.
- **Add a CV download**: put the PDF in `assets/` and set `resumeFile: "assets/your-file.pdf"`.
- **Link a project**: fill in its `url: ""` and the title becomes a link.
- **Change colours**: edit the `:root` variables at the top of `style.css`. The site opens in light by default; the dark colours (used when a visitor presses Dark) are in the block just below.
- **Change the four items in the band**: edit `stats` in `content.js`.

## Publish on GitHub Pages

1. Create a repository on GitHub (or reuse one) and upload all of these files to the top level, keeping `index.html` and `projects.html` at the root.
2. In the repository: Settings > Pages > Source: "Deploy from a branch" > Branch: `main`, folder `/ (root)` > Save.
3. After a minute the site is live.
   - Repository named `andreamurillomtz.github.io` gives the address `https://andreamurillomtz.github.io/`.
   - Any other name, e.g. `portfolio`, gives `https://andreamurillomtz.github.io/portfolio/`.
4. Every later change you commit is published automatically.

## Notes for an AI assistant editing this site

- Content changes belong in `content.js` only. Keep the `SITE` object's shape: `main.js` reads the field names used there.
- To add a new section: add a `<section class="block" id="...">` in `index.html` (copy an existing one), add the data to `content.js`, and add a few lines to `main.js` to render it. Add a nav link in the `<header>` if wanted.
- All paths are relative, so the site works at a domain root or in a subfolder.
- Design rules: one page, left-aligned, two typefaces (Cormorant Garamond for the name and headings, DM Sans for everything else), square corners except the portrait arch, hairline dividers. Palette is plum and blush: deep plum for text, buttons and bands, mauve for soft shapes, brass only for small labels and rules. Motion is limited to hover states. Keep it minimal: no gradients, shadows or extra accent colours.
- The phone number is intentionally not on the site.
