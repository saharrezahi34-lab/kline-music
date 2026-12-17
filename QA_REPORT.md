# Kline Music — QA Report

**Revision review date:** December 17, 2026

## Automated code and data checks

| Check | Result | Details |
|---|---|---|
| JavaScript syntax | PASS | `node --check assets/js/app.js` completed without syntax errors. |
| JSON parsing | PASS | `hours.json`, `lessons.json`, `faq.json` and `rentals.json` parse successfully. |
| Sitemap XML | PASS | `sitemap.xml` parses as valid XML. |
| Page rendering smoke test | PASS | All nine HTML pages rendered their dynamic content in the controlled Chromium smoke test. |
| H1 structure | PASS | Each rendered page contained exactly one H1. |
| JavaScript runtime errors | PASS | No page errors were recorded across the nine-page smoke test. |
| Store hours data | PASS | Seven weekly rows rendered on Home and Visit pages. |
| Lesson data | PASS | Ten lesson cards rendered from `data/lessons.json`. |
| Instrument helper | PASS | Three rental links rendered for flute, clarinet and trumpet. |
| Lesson request | PASS | Three steps, step navigation, nine-field summary and confirmation state were exercised. |
| Rental data | PASS | Thirty-eight rental rows rendered from `data/rentals.json`. |
| FAQ data | PASS | Eight FAQ entries rendered from `data/faq.json`. |
| Shop cards | PASS | Ten photo-led category cards rendered. |

The controlled browser smoke test mocked the local stock-image files, font stylesheet and map embed. It verifies page structure and JavaScript behavior, not the successful delivery of the downloaded photo files or a visual review of the published website.

## Existing live-site verification evidence

The project archive contained these reports captured on December 16, 2026:

- Mobile Lighthouse: Performance 100, Accessibility 95, Best Practices 100, SEO 100; FCP 1.5 s, LCP 1.5 s, TBT 0 ms, CLS 0, Speed Index 1.5 s.
- Desktop Lighthouse: Performance 100, Accessibility 95, Best Practices 100, SEO 100; FCP 0.4 s, LCP 0.4 s, TBT 0 ms, CLS 0.001, Speed Index 0.5 s.
- W3C Nu HTML Checker screenshot: no errors or warnings reported for the live Home page at the time of that check.

These are the supplied earlier live-site reports. They are not new Lighthouse or W3C runs of this revised source package.

## Evidence still requiring a real browser capture

The supplied archive contained one earlier after screenshot. Four new Home and Rentals desktop/mobile screenshots were not fabricated. Their exact filenames and viewport dimensions are specified in `Screenshot/After/README.md`.

## Stock photo localization

The page templates reference local WebP files under `assets/images/stock/`. Run `scripts/prepare-final-evidence.ps1` from the project root on a computer with internet access, Python 3 and Google Chrome. It downloads the credited Pexels files and captures the four after screenshots. The published pages then use local image files; Pexels is not required as an ongoing external image host.
