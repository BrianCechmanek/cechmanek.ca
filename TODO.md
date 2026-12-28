# TODO

## Verification (later)

- [ ] **Browser-test the 5 cleanup commits** (`59ed90e`..`09742fa`) — check each page
      (`/`, `/brian/`, `/brian/zpm/`, `/brian/wishlist/`, `/brian/heart/`, `/grant/`, `/paula/`)
      for layout regressions, 404s in the network tab, and console errors:
  - [ ] `59ed90e` leftover files removed — nothing should be affected
  - [ ] `65bb59e` contact forms removed — brian contact info/socials intact; grant nav/layout OK without contact section
  - [ ] `5484f78` shared libraries — jQuery 3.7.1, Font Awesome 4.7 (icons still render on brian/grant), shared Bootstrap 3 JS, shared jquery-easing (smooth scroll on grant/paula)
  - [ ] `662389a` missing-file references removed — paula gallery/slider, grant portfolio modal, brian about section
  - [ ] `09742fa` legacy IE shims removed — nothing should be affected
