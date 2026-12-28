# Justin Cechmanek: Aerial page notes

Files: `index.html`, `style.css` (copied from `../paula/style.css`; hero, mountains, palette, type, lightbox, reveal
and footer are unchanged. Paula's About/Publications/Presentations rules were replaced with Education/Portfolio rules).
Source: `/justin/index.html` (Start Bootstrap "Freelancer", 2015). All images are referenced from `/justin/img/...`.

## Sections
1. **Hero** (sky + mountains): "← The Cechmaneks", portrait, name, role, tagline, section pills.
2. **Education** (white): skills chips + two degree cards.
3. **Portfolio** (deep sky): three project cards with lightbox.
4. **Off the clock** (night): the three dog photos from the old portfolio grid, with lightbox.
5. **Footer** (sky + mountains): LinkedIn, Facebook, The Cechmaneks, Back to top; address; "Am I for Hire?"; © + Aerial / HTML5 UP / CC BY 3.0 attribution.

## Content mapping (old -> new)
| Old | New |
|---|---|
| Header image `img/mudhero.png` | Hero portrait |
| Header name "Justin " | Hero h1 "Justin Cechmanek" (as instructed) |
| Header skills "EIT: Mechanical - Formula SAE - Baja SAE Mentor" | Education chips: "EIT: Mechanical", "Formula SAE", "Baja SAE Mentor" |
| (main page tagline, family-written) | Hero: "Machine Learning Engineer" / "Faster, stronger, better humans, through machines." |
| Education "1: MASc" + list | Card "MASc" + same list |
| Education "2: BSc Mech/psych" + list | Card "BSc Mech/psych" + same list |
| Portfolio tile 1 "Engineering-Fabrication" + modal "Alta Ltd 1248812" | Project card: tag "Engineering-Fabrication", title "Alta Ltd 1248812", Start Date "Incorporation 2006", Service "Engineering Consultation Fabrication". Thumb `portfolio1.png`, lightbox `portfolio/1248812.jpg` |
| Portfolio tile 2 "Formula SAE Lead" + modal "Formula SAE" | Project card: tag "Formula SAE Lead", title "Formula SAE", Service "Design Prototyping Testing". Thumb `portfolio2.png`, lightbox `portfolio/Solder.jpg` |
| Portfolio tile 3 "Baja Mentor" + modal "Baja Mentor" | Project card: tag/title "Baja Mentor", Service "Project Management". Thumb and lightbox `portfolio3.png` (the old modal had no image) |
| Portfolio tiles 4-6 captions ("Putting up with Brian's crap", "And his little dog too!", "And that's how it's going to be") | "Off the clock" gallery, same captions. Thumbs `portfolio4-6.png`, lightbox `portfolio/dog1-3.jpg` (the images from the old modals) |
| Footer "Around the Web": Facebook, LinkedIn | Footer links, URLs unchanged |
| Footer "Location" (University of Waterloo address) | Footer address line (same text, on one line, commas instead of `<br>`) |
| Footer "Am I for Hire?" text + zombo.com link | Footer, same text and link |
| "Copyright © Justin Cechmanek 2015" | "© Justin Cechmanek." (format as specified) |

Added neutral labels: "Background", "Projects", "Portfolio" (eyebrow), "Off the clock", "Start Date"/"Service" kept from the old modals,
"Select a photo to view it larger." (UI hint).

## Typo fixes
- "Nonlinear systesm" -> "Nonlinear systems".
- Image path `img/portfolio/solder.jpg` -> `/justin/img/portfolio/Solder.jpg` (the file on disk is `Solder.jpg`; the old lowercase path would 404 on a case-sensitive host).

## Dropped (and why)
- "1:" / "2:" numbering before the degree names (list formatting, replaced by cards).
- Modal placeholder text: "We do...", "In the future we will do...", "Built this...", "Made that..." (x2), "What do", "Much learn" (x3).
- Modals 4-6 titles "Project Title" and Service "Buzword" (template placeholders).
- All "Client reference" rows: "Bill Harvey, ____" (link `#`, unfinished) and "Someone, ____" (placeholder).
- Start Date "Sept 2011???" on the Formula SAE, Baja and dog modals (marked unsure / placeholder).
- **Download section** entirely: "Let's PDF up your mother Resume and CVs here!" and the "Resume" / "Curriculum Vitae" buttons. Both buttons linked to `#` and no resume/CV PDF exists in the repo.
- Social icons with `href="#"`: Google+, Twitter, Dribbble.
- "last updated: Oct. 20 2015" and the year in the copyright (footer format given by the brief).
- Navbar, scroll-to-top button, jQuery/Bootstrap/Freelancer scripts.
- Unused images, not on the old page: `grant.png`, `profile.png` (template avatar), `mudhero.jpg`, `portfolio/baja.jpg`, `portfolio/circle.png`, `portfolio/PortfolioIcon.png`.

## Other
- Added `<link rel="icon" href="data:,">` so the browser doesn't request `/favicon.ico` and log a 404. Paula's page doesn't have this. The family may want a real favicon site-wide.
- The footer has more bottom padding than Paula's (21rem on desktop, 11rem on phone) so the extra footer lines stay above the mountains and can be read.

## Open questions for the family
1. The page says "Machine Learning Engineer" but the body is from 2015 (EIT Mechanical, Formula/Baja SAE). Does Justin want new content (current role, projects)?
2. Is the University of Waterloo office address still wanted? It's from 2015 and probably out of date.
3. Keep "Am I for Hire?" + the zombo.com joke link?
4. Is "Bill Harvey" the real client reference for Alta Ltd 1248812? If so, should it go back in (with or without a link)?
5. Formula SAE / Baja start dates (the old page had "Sept 2011???").
6. Resume / CV: if PDFs are supplied, a Download section can come back.
7. What is the dog's name? It could go in the captions or the alt text.
8. The hero photo (`mudhero.png`) has a "Ryder Photography" watermark. Is a different portrait (e.g. `/img/grant.jpg` from the main page) preferred?
9. The Facebook/LinkedIn URLs are the 2015 ones (`/pub/grant-justin-cechmanek/...`, `grant.cechmanek?fref=ts`). Should they be updated?
