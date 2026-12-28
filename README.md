Cechmanek Family Disambiguation Website

## Development

Install [Bun](https://bun.sh/), then run `bun run dev` and open http://localhost:3000/. Saved site changes reload the browser automatically. Edit the main page at `index.html` and the personal pages in `paula/`, `justin/`, and `brian/`.

Run `bun run build` to copy the static site and its legacy assets into `dist/`. Netlify runs this build and publishes `dist/`; `_redirects` is included for old `/grant` URLs. The local development server does not implement Netlify redirects.

Original images are retained. Brian's Elbow Falls original contains location metadata, so it stays local and is excluded from Git and the build; the site uses a metadata-stripped thumbnail. Optimised WebP copies are checked in; to regenerate them, install ImageMagick 7 and run `bun run optimize:images`. The regular build does not require ImageMagick.

Run `bun run test` to rebuild and check the site files and redirect rules.

[![Netlify Status](https://api.netlify.com/api/v1/badges/c7e02412-4143-4ade-a6dc-08d270816391/deploy-status)](https://app.netlify.com/projects/cechmanek/deploys)

=========

```
.
└── Main/
    ├── Paula
    ├── Justin
    └── Brian/
        ├── zpm
        └── wishlist
```
