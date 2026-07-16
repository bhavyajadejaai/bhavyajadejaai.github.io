# Bhavya Jadeja — AI Deployment Strategist portfolio

A warm, light, text-led portfolio built with plain HTML, CSS, and JavaScript for GitHub Pages.

## Positioning

The homepage uses the agreed tagline:

> Agent Development, Deployment Strategy and Agent Management for Enterprise Clients

The site is positioned specifically toward **AI Deployment Strategist** roles.

## Main sections

1. **Deployment Strategy** — an article series about moving enterprise AI from use-case discovery into a governed, adopted production service.
2. **Deployment in Practice** — an anonymised production SaaS transformation and the Enterprise Agent Deployment Simulator.
3. **About** — concise enterprise delivery and agent-product experience.
4. **Contact** — direct email and LinkedIn links for deployment opportunities.

## Site structure

```text
.
├── index.html
├── styles-v5.css
├── styles.css                 # retained for backward compatibility
├── script.js
├── 404.html
├── site.webmanifest
├── robots.txt
├── .nojekyll
├── assets/
│   ├── bhavya-jadeja-profile.jpg
│   ├── bhavya-jadeja-profile.webp
│   ├── bhavya-jadeja-social-card.png
│   ├── favicon.svg
│   └── apple-touch-icon.png
├── deployment-strategy/
│   ├── index.html
│   ├── strategy.css
│   ├── article.css
│   ├── README.md
│   └── article-template/
│       └── index.html
├── case-studies/
│   └── production-saas-transformation/
│       ├── index.html
│       └── case-study.css
└── simulator/
    ├── index.html
    ├── simulator.css
    ├── simulator.js
    ├── README.md
    └── evals/
        ├── return-test-cases.json
        └── evaluation-rubric.md
```

## Update the existing live site

Upload or replace these top-level items in the root of the GitHub Pages repository:

```text
index.html
styles-v5.css
README.md
site.webmanifest
404.html
assets/
deployment-strategy/
case-studies/
simulator/
```

The `assets` folder is included because the social-sharing image has been redesigned to match the warm light site.

Suggested commit message:

```text
Refine homepage and add Deployment Strategy series
```

The homepage references a new stylesheet filename, `styles-v5.css`, so browsers should not retain the previous dark stylesheet. After deployment, still perform a hard refresh once:

```text
Windows: Ctrl + F5
Mac: Command + Shift + R
```

Check these routes:

```text
https://YOUR-USERNAME.github.io/
https://YOUR-USERNAME.github.io/deployment-strategy/
https://YOUR-USERNAME.github.io/simulator/
https://YOUR-USERNAME.github.io/case-studies/production-saas-transformation/
```

## Publish a Deployment Strategy article

See [`deployment-strategy/README.md`](deployment-strategy/README.md).

The workflow is:

1. Duplicate `deployment-strategy/article-template/`.
2. Rename the copied folder with the article URL slug.
3. Replace the template markers in its `index.html`.
4. Add the article to the series page and homepage list.
5. Commit the files to GitHub.

## Local preview

From the repository root, run:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/
http://localhost:8000/deployment-strategy/
http://localhost:8000/simulator/
http://localhost:8000/case-studies/production-saas-transformation/
```
