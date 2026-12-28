# TODO

## Theme trials

- **Main page: chosen theme is #3 Aerial** (HTML5 UP, CC BY 3.0 — credit required).
  Working copy: `trials/main/03-aerial/index.html`; run `bun trials/serve.ts main 3000`.
  Changes from stock: diagonal-line overlay removed, faster intro animation, sibling cards with
  face-cropped thumbnails (order: Paula, Grant (Justin), Brian; Grant links to /justin/), compact card layout on mobile.
- **Paula's page (Aerial style): `trials/main/03-aerial/paula/`** (served at `/3/paula/`).
  Sections: hero, About, Publications (abstracts collapsible), Presentations, Gallery (lightbox).
  No jQuery; vanilla JS lightbox (`<dialog>`) + scroll reveal. Images still load from `/paula/images/`.
  Painting titles from file names are approved. To confirm with Paula: current role/affiliation, photo choices.
- **Colour reference — liked #18 Grayscale's palette** (Start Bootstrap, MIT); may reuse later.
  Theme source kept at `trials/_src/sb-grayscale/`.
  - primary (teal): `#64a19d`
  - dark text: `#212529`; muted: `#6c757d`; light bg: `#f8f9fa`; borders: `#dee2e6`
  - black sections: `#000`, with gradients `rgba(0,0,0,.3) → rgba(0,0,0,.7) → #000` over a greyscale hero photo
  - secondary accents defined in the theme: `#a16468` (rose), `#67c29c` (green), `#e4c662` (gold), `#7464a1` (violet), `#1cabc4` (cyan)
  - fonts: Varela Round (headings/nav), Nunito (body)

## Verification (later)

- [ ] **Browser-test the 5 cleanup commits** (`59ed90e`..`09742fa`) — check each page
      (`/`, `/brian/`, `/brian/zpm/`, `/brian/wishlist/`, `/brian/heart/`, `/justin/` (was `/grant/`), `/paula/`)
      for layout regressions, 404s in the network tab, and console errors:
  - [ ] `59ed90e` leftover files removed — nothing should be affected
  - [ ] `65bb59e` contact forms removed — brian contact info/socials intact; justin nav/layout OK without contact section
  - [ ] `5484f78` shared libraries — jQuery 3.7.1, Font Awesome 4.7 (icons still render on brian/justin), shared Bootstrap 3 JS, shared jquery-easing (smooth scroll on justin/paula)
  - [ ] `662389a` missing-file references removed — paula gallery/slider, justin portfolio modal, brian about section
  - [ ] `09742fa` legacy IE shims removed — nothing should be affected
