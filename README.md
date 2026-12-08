# BLIP-Live-Jev project page

Static project website for **BLIP-Live-Jev: Learning Jev-Style Response Decision Controller for Proactive Streaming Video Assistance**.

The visual direction follows the editorial structure of the BLIP-Live Salesforce Research page—compact research navigation, a large statement-led hero, evidence-first results, and full-width paper figures—while using the BLIP-Live-Jev paper's own color system and content.

## Preview locally

No build step or package installation is required.

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Repository structure

```text
.
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── blip-live-jev-overview.mp4
    ├── blip-live-jev-overview-poster.jpg
    ├── blip-live-jev-overview.vtt
    ├── method.webp
    ├── salesforce-logo.png
    └── teaser.webp
```

## Content notes

- Paper, code, and model resources are intentionally marked **coming soon** until public destinations are available. Replace those spans in `index.html` with anchors when URLs are ready.
- Quantitative claims and author names are taken from the paper source in `pace-clm/paper/main.tex` and its result tables.
- The efficiency plots are native, accessible SVG figures rendered directly in `index.html` from the paper's latency and token-efficiency values.
- The overview video is stored locally in `assets/` and includes an English WebVTT caption track.
- The website explicitly describes evaluation as raw learned argmax decisions without score offsets, margins, thresholds, calibration, or cooldowns.

## Deploy with GitHub Pages

For a `username.github.io` repository, push the site to the repository's default branch. In **Settings → Pages**, choose **Deploy from a branch**, select the default branch and `/ (root)`, then save.

## Accessibility and maintenance

- Semantic landmarks, a skip link, keyboard-accessible controls, descriptive image alt text, and reduced-motion support are included.
- The page has responsive desktop, tablet, and mobile layouts.
- Keep result numbers synchronized with the paper whenever experiment tables change.

## Credits

Salesforce AI Research. Paper figures and Salesforce logo are sourced from the accompanying BLIP-Live-Jev manuscript repository.
