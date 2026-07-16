# Bhavya Jadeja — Portfolio, Case Study, and Agent Simulator

A responsive GitHub Pages portfolio built with plain HTML, CSS, and JavaScript. It requires no framework, build process, database, or paid hosting.

This release adds two connected proof points:

1. **An anonymised production SaaS transformation case study** showing solution design and delivery across three SaaS platforms, two middleware services, product APIs, UAT, automated data migration, change management, phased rollout, training, and post-go-live support.
2. **The Enterprise Agent Deployment Simulator**, a deterministic retail-returns workflow demonstrating evidence retrieval, policy controls, risk review, independent verification, conditional human approval, safe execution, and auditability.

The client name, program type, product names, dates, and implementation-specific details in the SaaS case study are intentionally withheld. Published figures are rounded.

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

## Update an existing live portfolio

Use the smaller update package and upload or replace these **five top-level items** in the root of your GitHub Pages repository:

```text
index.html
styles.css
README.md
simulator/
case-studies/
```

Keep both folders intact. Do not upload the ZIP file or the outer update-package folder.

Commit message:

```text
Add production case study and clean simulator UI
```

After GitHub Pages finishes deploying, the public routes will be:

```text
https://YOUR-USERNAME.github.io/
https://YOUR-USERNAME.github.io/simulator/
https://YOUR-USERNAME.github.io/case-studies/production-saas-transformation/
```

A hard refresh may be required after deployment:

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

## Design direction

The simulator and case study use a restrained enterprise-product system:

- Warm neutral canvas
- Near-black text
- One muted blue accent
- Green, amber, and red only for operational states
- Thin borders, limited shadow, and compact radii
- Operational labels rather than decorative “AI” terminology
- Deliberate distinction between model reasoning, deterministic services, controls, and human decisions

The dark portfolio remains editorial, while the linked work opens into a calmer light interface intended to resemble a real operations product rather than a concept dashboard.

## Simulator disclosure

The current simulator is deterministic and frontend-only. It uses synthetic customers, orders, policies, events, and metrics. It does not call a live model, process real customer data, expose an API key, or require a backend.

This is intentional: it keeps the demonstration reliable and lets visitors inspect normal, exception, human-review, and failure-recovery paths. See [`simulator/README.md`](simulator/README.md) for architecture and evaluation details.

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
