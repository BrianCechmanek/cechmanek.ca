# TODO

## Site redesign

- Main page and personal pages use Aerial (HTML5 UP, CC BY 3.0 — credit required).
  Edit `index.html`, `paula/`, `justin/` and `brian/` directly; preview with `bun run dev`.
- Run `bun run build` to produce the static site in `dist/`. Netlify publishes that directory.
  The build retains existing original images and legacy paths. Brian's new original photo stays
  local because it contains location metadata; the site uses its stripped thumbnail. See README.
- Justin and Brian's original redesign notes are in `justin/NOTES.md` and `brian/NOTES.md`;
  page content may have changed since those notes were written.
- Colour reference: #18 Grayscale (Start Bootstrap, MIT), primary teal `#64a19d`, dark `#212529`,
  muted `#6c757d`, light `#f8f9fa`. Its theme source remains in the local ignored `trials/` folder.

## Verification

- [x] Browser-tested the current main pages and Brian's ZPM, wishlist and heart subpages at
      desktop and phone sizes. Checked navigation, image loading, icons and lightboxes.
- [x] Tested the five cleanup commits (`59ed90e` through `09742fa`) against their immediate
      parents using archived snapshots and desktop/phone Chrome smoke tests. The legacy Brian
      scripts had pre-existing errors, with an additional jQuery `.load` incompatibility after
      the library update; the redesigned Brian page no longer uses those scripts. IE was not tested.
- [x] Tested `/grant`, `/grant/`, `/grant/index.html`, `/grant/style.css`, and a nested image
      redirect in Netlify CLI's local preview of `dist/`; each returned a 301 to `/justin/` or the
      corresponding path. Confirm again after deployment if needed.
- [ ] Review on Safari, Firefox and real mobile devices; automated checks used headless Chrome.
