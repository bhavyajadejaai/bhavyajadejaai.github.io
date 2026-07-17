# Bhavya Jadeja — AI Deployment Strategist portfolio

A warm, light, text-led portfolio built with plain HTML, CSS, and JavaScript for GitHub Pages.

## Live website

```text
https://bhavyajadejaai.github.io/
```

## Main sections

1. **Deployment Strategy** — a practical article series about moving enterprise AI from workflow discovery into a governed, adopted production service.
2. **Deployment in Practice** — an anonymised production SaaS transformation and the Enterprise Agent Deployment Simulator.
3. **About** — concise enterprise delivery and agent-product experience.
4. **Contact** — direct email and LinkedIn links.

## Search foundations included

- canonical URLs on all indexable pages
- absolute social-sharing metadata
- `sitemap.xml`
- sitemap discovery through `robots.txt`
- structured data for the profile, article series, production case study, and simulator
- SEO-ready article template
- `noindex` protection for the template and 404 page

Complete the account-bound Google Search Console and Bing steps in [`SEO-SETUP.md`](SEO-SETUP.md).

## Site structure

```text
.
├── index.html
├── styles-v5.css
├── styles.css
├── script.js
├── 404.html
├── sitemap.xml
├── robots.txt
├── site.webmanifest
├── SEO-SETUP.md
├── .nojekyll
├── assets/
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
```

## Public routes

```text
https://bhavyajadejaai.github.io/
https://bhavyajadejaai.github.io/deployment-strategy/
https://bhavyajadejaai.github.io/simulator/
https://bhavyajadejaai.github.io/case-studies/production-saas-transformation/
```

## Local preview

From the repository root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.
