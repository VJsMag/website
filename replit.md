# VJs Mag - Jekyll Static Site

## Overview
VJs Mag is the press and media platform for live visual performances, VJ culture, and audiovisual art. Part of the VJs TV community network. Founded in 2013, it covers industry news, artist profiles, technology reviews, and tutorials.

## Tech Stack
- **Static Site Generator:** Jekyll 4.x (Ruby)
- **Package Manager:** Bundler
- **Templating:** Liquid
- **Styling:** Sass/SCSS
- **Markdown:** Kramdown
- **Plugins:** jekyll-paginate, jekyll-sitemap

## Design System (editorial redesign)
- **Tokens:** `_sass/5-editorial/_editorial.scss` — background #050505, text #e8e8f8, muted #a9aabb, rules #2a2a33, cyan #2ed3ee, magenta #ff4fa3, amber #ffc44d
- **Typography:** Barlow Condensed for display type, labels and navigation (26px/700 section heads); Inter for reading text, uncondensed at 18–19px, 66ch measure
- **Masthead:** black broadcast strip, VJs Mag wordmark, Main nav, Search, Send a tip; Menu button below 900px. Not sticky
- **Story types:** `event_dates` → Event; `retrospective_written` + `archive_date_label` → Retrospective; otherwise tag `news` → News, `spotlight` → Feature, else Guide
- **Dates:** guides, features and news show Published; retrospectives show Historical date (the post `date`) and Written; events show Event dates and Written
- **Video:** no video section or players in the redesigned pages; performance video lives on vjstv.com
- **Focus:** 3px cyan ring; transitions only when the reader has not asked for reduced motion

## Project Structure
- `_config.yml` — Jekyll configuration (12 stories per page at /latest/page/N/)
- `_data/settings.yml` — Site config, social links, contact email, search suggestions
- `_data/navigation.yml` — Masthead and mobile menu links
- `_includes/head.html` — Fonts (Google Fonts), stylesheet
- `_includes/header.html` — Masthead and mobile menu
- `_includes/footer.html` — Footer
- `_includes/vj/` — Story type, dates, list item, card, sorted list, paginated story list, download box
- `_includes/editorial-form.html` — Tip/pitch and contact forms (Formspree)
- `_layouts/` — default, post, page, author
- `_posts/` — Stories (Markdown, YYYY-MM-DD-title.md)
- `_pages/` — Static pages: about, authors, tags (Topics), featured, write, documentation (Publishing reference), submit (tip), contact, search, partners, advertise, privacy, terms
- `stories.json` — Story index read by the lists, Topics and Search
- `_sass/` — normalize, syntax highlighting, gallery, `5-editorial` (everything else)
- `js/vjs.js` — Menu, in-page jumps, story lists, Topics, Search, form validation, folding the Publishing reference
- `images/` — Site images and post assets

## Development
- Run with: `bundle exec jekyll serve --host 0.0.0.0 --port 5000 --livereload`
- Site is served at port 5000
- Built output goes into `_site/`
- Sass @import deprecation warnings are cosmetic/non-blocking

## Deployment
- Type: Static site
- Build command: `bundle exec jekyll build`
- Public directory: `_site`
