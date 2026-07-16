# Bhavya Jadeja — Personal Portfolio

A lightweight, responsive personal website built with plain HTML, CSS, and JavaScript. It is ready for GitHub Pages and does not require a build tool, framework, database, or paid hosting.

## Files

```text
.
├── index.html               Main website content
├── styles.css               Visual design and responsive layout
├── script.js                Navigation, reveal effects, and current year
├── 404.html                 Custom GitHub Pages error page
├── site.webmanifest         Basic install/share metadata
├── robots.txt               Search crawler rules
├── .nojekyll                Prevents unnecessary Jekyll processing
└── assets/
    ├── bhavya-jadeja-profile.jpg
    ├── bhavya-jadeja-profile.webp
    ├── bhavya-jadeja-social-card.png
    ├── favicon.svg
    └── apple-touch-icon.png
```

## Publish on GitHub Pages

1. Create a GitHub repository named `YOUR-USERNAME.github.io`.
2. Upload every file and folder from this package to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and the `/ (root)` folder, then save.
6. The site will appear at `https://YOUR-USERNAME.github.io/` after GitHub finishes publishing it.

## Add projects later

In `index.html`, search for:

```html
<!-- Replace this panel with project cards when the project list is ready. See README.md. -->
```

Replace the `projects-panel` block with one or more project cards. A useful project entry should include:

- Project or case-study title
- One-sentence problem statement
- Your role
- The approach or system you designed
- A result that can be shared publicly
- Optional external link

Avoid publishing confidential client information, internal system names, private metrics, or material covered by employment agreements.

## Change the colour palette

At the top of `styles.css`, edit these variables:

```css
--bg: #090a10;
--paper: #f4f1e9;
--accent: #9c8cff;
--accent-light: #c6bdff;
--accent-two: #6ee0d4;
```

The current palette uses deep ink, warm ivory, electric indigo, and restrained teal for a modern enterprise-AI feel without copying another company's brand assets.

## Update text and links

Most content is in `index.html`. Search for the existing name, email address, LinkedIn URL, employer, or biography text and replace as needed.

The email address is public in the HTML. Remove or replace it before publishing if you do not want it indexed by search engines.

## Preview locally

From this folder, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in a browser.
