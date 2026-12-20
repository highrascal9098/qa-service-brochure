# qa-service-brochure

[![CI](https://github.com/highrascal9098/qa-service-brochure/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/highrascal9098/qa-service-brochure/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A print-ready, dark-mode service brochure for **Unnamed**, a two-person QA
automation contract team.

**[Download the brochure (PDF)](brochure.pdf)** · [Live site](https://highrascal9098.github.io/sriniketh-nithya-qa/)

![Brochure page 1](preview-1.png)
![Brochure page 2](preview-2.png)
![Brochure page 3](preview-3.png)

## What's inside

- **Page 1** — positioning, the six core services, team and contact details.
- **Page 2** — the four-step engagement, what you keep, open-source proof,
  the team split, and a contact call to action.
- **Page 3** — agentic test delivery: an AI agent that turns a ticket into
  tests and opens a pull request, working inside an existing framework or
  after we scaffold one. Includes the ticket-to-PR loop, guardrails, what we
  install, and next agent workflows.

Three A4 pages, 210 × 297 mm. No client logos, invented metrics, or
testimonials — the same claims as the website, in a format you can send.

## Build

Requires Node 20+ and network access for Google Fonts.

```bash
npm install
npx playwright install chromium
npm run build
```

Outputs:

- `brochure.pdf` — the print-ready A4 PDF
- `preview-1.png`, `preview-2.png`, `preview-3.png` — page previews used in this README

## Edit

1. Change copy and layout in `brochure.html`.
2. Replace `hello@example.com` if the contact address changes.
3. Update “Booking Jan 2027” in the masthead, contact copy, and footer.
4. Rebuild and commit `brochure.pdf` plus both preview images.

## Notes

- Fonts: Instrument Serif, IBM Plex Sans, and IBM Plex Mono, served by Google Fonts.
- The design intentionally mirrors the website: near-black paper, cream type,
  one orange accent, and mono labels.
- No tracking, no external scripts, no images of the team.
- MIT licensed.
