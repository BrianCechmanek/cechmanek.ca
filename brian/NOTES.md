# Brian's page: Aerial rebuild notes

Page: `brian/index.html` + `brian/style.css` (adapted from `paula/style.css`; the hero, mountains,
palette, type, lightbox, reveal and footer are the same). No jQuery or Bootstrap. The vanilla JS covers the
portfolio filter, the `<dialog>` lightbox and the IntersectionObserver reveal.
Images come from `/brian/img/...` (nothing was copied or resized). The old project page stays at `/brian/zpm/`.

## Sections

| # | New section (id, background) | Old section | Notes |
|---|---|---|---|
| Hero | `#top`, sky + mountains | `header.intro` + navbar | Old `Brian-profile.png` used as the round portrait. "Glad to have you here." / "I'm Brian Cechmanek" / "Data Scientist & Social Enterprise Innovator". Nav pills match the old navbar (About, Skills, Portfolio, Resume, Contact). Includes "← The Cechmaneks". |
| About Me | `#about`, white | `#about` | Text is word-for-word. The line "I love good data, and I *hate* bad statistics." is shown as a larger motto line. |
| Skills | `#skills`, mist | `#skills` (easy-pie charts) | The animated pie charts are now static cards: a big number, the exact label and a thin bar. A "%" sign follows each number. The old charts used `data-percent` but only showed the bare number. |
| Portfolio | `#portfolio`, deep sky | `#portfolio` (isotope + prettyPhoto) | Same 8 items in the same order, with the same filters (All / Data Science / Code / Social good) and categories. Each card shows the old hover title and subtitle. The old prettyPhoto `title` is now the card description and the lightbox caption. Clicking an image opens `*-large.png` in the lightbox. Prev/next only moves through the items the current filter shows. |
| Experience (eyebrow "Resume") | `#resume`, white | `#resume` timeline, part 1 | Vertical timeline with the same 7 entries in the same order and with the same links. |
| Education (eyebrow "Resume") | `#education`, mist | `#resume` "Education" timeline | 3 cards. |
| Currently working on / Past Projects | `#reading`, night | `#achievements` | Two numbered lists. The old small sub-lines "Or reading" and "Or readings/coding" sit under each heading. The ZPM item links to `/brian/zpm/`. |
| Contact | `#contact`, white | `#contact` | Location, email, phone and social links (Twitter, GitHub, Instagram, LinkedIn) are the same as before. The email is now a `mailto:` link and the phone a `tel:` link. The visible text has not changed. |
| Footer | sky + mountains | `#footer` | LinkedIn, GitHub, The Cechmaneks (`../`) and Back to top. Credit line: "© Brian Cechmanek. Design based on Aerial by HTML5 UP, licensed under CC BY 3.0", with links to html5up.net/aerial, html5up.net and the CC BY 3.0 licence. |

## Presentation-only changes (no wording changed)
- Dates now run oldest to newest with an en dash, for example "Jan 2019 – Present". The old page was inconsistent: most entries showed "end - start" ("Prsent - Jan 2019", "Jan 2019 - May 2018", "Jan 2018 - Apr 2017", "Jan 2017 - Sept 2016"), while others showed "start - end" (Cybera, SFN, Alta and all of Education). Every month and year is unchanged.
- In the reading lists, each `<br>` between a book title and its author/edition line became a bold title with a smaller line below it.
- In the University of Calgary MSc entry, the `<br>` before "Key methods: ..." became a new paragraph.
- Footer credits have a light text shadow and a translucent pill behind them, so they stay readable over the mountains. Paula's footer credits are hard to read for the same reason and could use the same fix.
- An empty favicon (`<link rel="icon" href="data:,">`) stops a `/favicon.ico` 404 console error, because the site has no favicon yet.

## Typo fixes
1. "Prsent" → "Present" (ExVivo dates)
2. "Building Scalable data systems" → "Building scalable data systems" (ExVivo)
3. "R-Shiney" → "R-Shiny" (Interactive Dashboards description)
4. "Dava Visualizations" → "Data Visualizations" (Data Analytics description)
5. "Data Anatlyics and Consulting" → "Data Analytics and Consulting" (portfolio title)
6. "andalytics" → "analytics" (image alt text "Data Mining, analytics and Consulting")
7. "et c" → "etc." (3 places: plots description, Web Apps alt text, Waterloo MMath description)
8. "Haste et al." → "Hastie et al." (The Elements of Statistical Learning is by Hastie, Tibshirani and Friedman)
9. "Bachelour of Health Sciences" → "Bachelor of Health Sciences"
10. "worlds-largest" → "world's largest" (SFN Biosystems)
11. "photobioreactor (PRB)" → "photobioreactor (PBR)", the standard abbreviation (please confirm)
12. "honour's thesis" → "Honour's thesis" (capitalised because it starts a sentence)
13. "Data  Analyst" → "Data Analyst" (double space, Cohesic)
14. Trailing spaces in the UCAN image alt text removed

## Dropped
- A commented-out "achievements" counter block ("3 Makeathons Organized", "4700 Projects Hosted", "30 Awards Won", "8 Years of Experience"). It never showed on the live page and looks like template dummy content.
- Commented-out Facebook and Dribbble social icons, which only had `href="#"` placeholders.
- The "Learn More" hero button. The nav pills do the same job.
- A stray "/" character after the Cybera heading, which was a markup error.
- "Copyright © 2017 Brian Cechmanek" became "© Brian Cechmanek.", as the brief asked.
- All jQuery, Bootstrap, easypiechart, isotope, prettyPhoto, counterup, waypoints and SmoothScroll scripts.
- Unused images in `brian/img/` (`Brian-big.jpg`, `dashboard.png`, `portfolio1.png`, ...), which the old page never referenced.

## Open questions for the family
- The content is mostly from 2017–2019 (ExVivo "Present", Waterloo MMath "Jan 2018 – Present", "Currently working on" reading list). Brian may want to update it.
- Is the phone number +1 403 998 3628 still OK to publish? It was kept exactly as the original had it.
- Is the Twitter link (twitter.com/BrianCechmanek) still wanted? It was kept as-is.
- The second portfolio card's title is "Co-founder & COO" (subtitle "Engineering and Consulting Services"). It describes Alta Ltd., but the old page never names the company on the card. Should it?
- The Alta card has no filter category on the old page either, so it only appears under "All".
- The fix "PRB" → "PBR" (photobioreactor) needs confirming.
- "functional MRI data base" was left as written ("database"?).
