# Birthday Tribute Website — Customization Guide

A clean, minimalist editorial birthday website built with standalone HTML, CSS, and JavaScript (no build tools or frameworks required).

## Quick Start

1. **Preview immediately:** Double-click `index.html` to open it in any web browser.
2. **Personalize text & dates:** Open `content.js` in any text editor and update:
   - `brotherName`, `monogram`, `birthdayDate`, `ageOrMilestone`
   - `heroHeadline`, `heroSubtitle`, `heroPhoto`
   - `timeline` chapters (years, locations, stories, photos)
   - `gallery` photos and captions
   - `card` (front cover text, salutation, letter paragraphs, signature)
   - `initialWishes` (pre-loaded notes from family and friends)
3. **Add your own photos:**
   - Place `.jpg`, `.png`, or `.webp` photos inside `assets/photos/`.
   - Update the matching `src` paths inside `content.js` (for example: `"assets/photos/brother-hero.jpg"`).

## Features Included

- **Clean Editorial Aesthetic:** Paper & Ink reading modes (`Paper` / `Ink` toggle in the top bar), refined serif typography, and subtle champagne confetti.
- **Memory Timeline:** Chronological chapters pairing stories with framed photography.
- **Selected Frames Gallery + Lightbox:** Filterable by category with full-screen keyboard navigation (`←`, `→`, `Esc`).
- **Interactive Digital Birthday Card:** Click the embossed wax seal to unfold the heartfelt birthday letter.
- **Wishes Wall:** Guests can write new birthday notes directly on the page (saved in browser `localStorage`), with a one-click JSON export to copy new notes into `content.js`.

## Free Hosting Options

Because this site is pure static HTML/CSS/JS, you can deploy the whole folder for free in under a minute:
- **Netlify Drop:** Drag and drop this folder at [app.netlify.com/drop](https://app.netlify.com/drop).
- **GitHub Pages:** Push this folder to a GitHub repository and enable **Settings → Pages**.
- **Vercel / Cloudflare Pages:** Upload or connect the folder with zero build command needed.
