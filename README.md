# Bhavya Jadeja — Personal Portfolio

A lightweight, responsive personal website built with plain HTML, CSS, and JavaScript. It is ready for GitHub Pages and does not require a build tool, framework, database, or paid hosting.

The portfolio now includes the **Enterprise Agent Deployment Simulator**, an interactive synthetic demonstration of a production-oriented retail clothing-returns workflow.

## Files

```text
.
├── index.html                    Main portfolio content
├── styles.css                    Portfolio visual design and responsive layout
├── script.js                     Navigation, reveal effects, and current year
├── 404.html                      Custom GitHub Pages error page
├── site.webmanifest              Basic install/share metadata
├── robots.txt                    Search crawler rules
├── .nojekyll                     Prevents unnecessary Jekyll processing
├── assets/
│   ├── bhavya-jadeja-profile.jpg
│   ├── bhavya-jadeja-profile.webp
│   ├── bhavya-jadeja-social-card.png
│   ├── favicon.svg
│   └── apple-touch-icon.png
└── simulator/
    ├── index.html                Interactive deployment simulator
    ├── simulator.css             Simulator dashboard and workflow styling
    ├── simulator.js              Scenarios and orchestration state machine
    ├── README.md                 Architecture and implementation notes
    └── evals/
        ├── return-test-cases.json
        └── evaluation-rubric.md
```

## Publish on GitHub Pages

1. Create a GitHub repository named `YOUR-USERNAME.github.io`.
2. Upload every file and folder from this package to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and the `/ (root)` folder, then save.
6. The site will appear at `https://YOUR-USERNAME.github.io/` after GitHub finishes publishing it.

## Update an existing live version

To add the simulator to an already-published version of this portfolio, upload or replace:

```text
index.html
styles.css
simulator/
```

Keep the `simulator` folder intact. Its live address will be:

```text
https://YOUR-USERNAME.github.io/simulator/
```

The simulator is linked from the Projects section of the homepage.

## Simulator disclosure

Version 1 is a deterministic browser simulation using synthetic customers, orders, policies, events, and metrics. It does not call a live model and does not process real customer data.

This is intentional: the demonstration remains reliable, has no API cost, exposes no keys, and lets visitors inspect normal, exception, human-review, and failure-recovery paths.

See [`simulator/README.md`](simulator/README.md) for the architecture, production considerations, test cases, and evaluation approach.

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

Most portfolio content is in `index.html`. Search for the existing name, email address, LinkedIn URL, employer, or biography text and replace as needed.

The email address is public in the HTML. Remove or replace it before publishing if you do not want it indexed by search engines.

Simulator content and synthetic scenarios are in `simulator/simulator.js`. The page narrative is in `simulator/index.html`.

## Preview locally

From this folder, run:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/
http://localhost:8000/simulator/
```
