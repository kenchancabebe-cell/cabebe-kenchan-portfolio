# JSON-Driven Personal Portfolio Website

**Author:** Ken Chan Cabebe (BSIT2-AIBJ1), Caraga State University
**Course:** IT 110 - Web Systems and Technologies (Final Project)

## Description
A personal portfolio website whose content (profile, skills, projects, education, contact and social links) is stored in `data/portfolio.json`. JavaScript fetches the JSON file and builds the page in the DOM, so adding a project, skill, education record or social link only needs a change to the JSON file.

## Technologies
HTML5, CSS3 (Flexbox, Grid, media query), vanilla JavaScript (`fetch`, DOM), static JSON, GitHub Pages. No frameworks or libraries.

## Features
- Content loaded with `fetch()`, checked with `response.ok`, parsed with `response.json()`, wrapped in `try/catch`
- Loading message while data loads and a visible error message if loading fails
- Dynamically rendered: skills, projects, education, interests and social links
- Interactions: project filter by technology, mobile menu, dark/light mode, back-to-top button, active navigation highlight
- Semantic HTML (header, nav, main, section, article, footer), visible keyboard focus, skip link
- Responsive layout with no horizontal scrolling

## Links
- Repository: https://github.com/kenchancabebe-cell/cabebe-kenchan-portfolio
- Live site: https://kenchancabebe-cell.github.io/cabebe-kenchan-portfolio/

## JSON modification test
Open `data/portfolio.json`, add a new object to the `projects` array (with `title`, `description`, `image`, `imageAlt`, `technologies`, `link`), save, and refresh. The new card and its filter button appear without editing `index.html` or `js/script.js`.

## Screenshots
Desktop: `screenshots/desktop.png`  
Mobile: `screenshots/mobile.png`

## Credits
Project images are simple illustrations generated for this site. All content is my own.
