# Bhavya Jadeja — Portfolio

A warm, understated personal portfolio built with plain HTML, CSS, and JavaScript for GitHub Pages.

The site contains two connected proof points:

1. **An anonymised production SaaS transformation case study** covering discovery, three SaaS products, two middleware services, product APIs, UAT, automated data migration, change management, phased rollout, training, and post-go-live support.
2. **The Enterprise Agent Deployment Simulator**, a deterministic retail-returns workflow covering evidence retrieval, policy controls, risk, human review, safe execution, failure recovery, and auditability.

The public case study withholds the client name, program type, product names, dates, and implementation-specific details. Published figures are rounded.

## Design direction

This release deliberately avoids the visual patterns common to generic AI-product sites:

- No neon gradients, glows, decorative grids, or floating glass cards
- No oversized dashboard language on the portfolio homepage
- No external font service or UI framework
- Warm ivory, clay, and forest colours
- Native system typography with a classic editorial serif
- Modest type sizes, simple rules, and generous whitespace
- Business language instead of unnecessary “agentic” terminology
- Colour reserved for meaning, particularly inside the simulator
- Quiet, accessible interaction rather than decorative animation

The homepage reads as a personal professional site. The case study reads as an editorial project record. The simulator reads as a calm operations workspace.

## Site structure

```text
.
├── index.html
├── styles.css
├── script.js
├── 404.html
├── site.webmanifest
├── robots.txt
├── .nojekyll
├── assets/
│   ├── bhavya-jadeja-profile.jpg
│   ├── bhavya-jadeja-profile.webp
│   ├── bhavya-jadeja-social-card.png
│   ├── project-case-study.png
│   ├── project-simulator.png
│   ├── favicon.svg
│   └── apple-touch-icon.png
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

Use the smaller update package and upload or replace these **seven top-level items** in the root of the GitHub Pages repository:

```text
index.html
styles.css
404.html
site.webmanifest
README.md
simulator/
case-studies/
```

Keep both folders intact. Do not upload the ZIP file or the outer extracted folder.

Suggested commit message:

```text
Refine portfolio with a warm human design
```

After GitHub Pages finishes deploying, check:

```text
https://YOUR-USERNAME.github.io/
https://YOUR-USERNAME.github.io/simulator/
https://YOUR-USERNAME.github.io/case-studies/production-saas-transformation/
```

A hard refresh may be required:

```text
Windows: Ctrl + F5
Mac: Command + Shift + R
```

## Publish the complete site from scratch

1. Create a public repository named `YOUR-USERNAME.github.io`.
2. Upload every file and folder from the complete package to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.

## Simulator disclosure

The simulator is deterministic and frontend-only. It uses synthetic customers, orders, policies, events, and metrics. It does not call a live model, process real customer data, expose an API key, or require a backend.

See [`simulator/README.md`](simulator/README.md) for the workflow, architecture rationale, evaluation material, and production implementation considerations.

## Local preview

From the repository root, run:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/
http://localhost:8000/simulator/
http://localhost:8000/case-studies/production-saas-transformation/
```
