# Kline Music — Website Redesign Concept

A responsive, multi-page front-end redesign concept for Kline Music, a family-owned music store located at 2200 Sutterville Road, Sacramento, California.

This is an independent website redesign concept and is not the official Kline Music website.

## 1. Live Project

- **Live Website:** https://saharrezahi34-lab.github.io/kline-music/
- **GitHub Repository:** https://github.com/saharrezahi34-lab/kline-music
- **Primary Branch:** `main`

## 2. Website Pages

| Page | File | Description |
|---|---|---|
| Home | `index.html` | Store introduction, services, business hours and review section |
| Lessons | `lessons.html` | Lesson categories, instrument helper and lesson request flow |
| Rentals | `rentals.html` | Rental rates, instrument search and rental calculator |
| Repairs | `repairs.html` | Repair information and repair request form |
| Shop in Store | `shop.html` | Instrument and accessory categories |
| About | `about.html` | Store background and story |
| FAQ | `faq.html` | Frequently asked questions |
| Visit & Contact | `visit.html` | Store address, map, hours and contact information |
| Not Found | `404.html` | Custom 404 error page |

## 3. Technologies

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- JSON
- Git and GitHub Pages
- Google Fonts
- Google Maps Embed
- Lighthouse
- W3C Nu HTML Checker
- W3C CSS Validator

The project is a static front-end website. It does not require a JavaScript framework, build system, database, payment gateway or backend service.

## 4. Project Structure and Data Files

The project separates structured content from presentation and interaction logic.

The following data files are included:

- `data/hours.json` — Weekly store hours and information used by the hours display.
- `data/lessons.json` — Lesson categories and instrument information.
- `data/faq.json` — Frequently asked questions and answers.
- `data/rentals.json` — Instrument rental rates used by the rental table, search and calculator.

JavaScript uses these data files to display the relevant information. Fallback behavior should be verified if a data request fails.

## 5. Website Features

The redesign is intended to provide the following features:

- Responsive desktop, tablet and mobile layouts.
- Responsive navigation with keyboard support.
- Home page with a dedicated hero section and store introduction.
- Instrument and accessory categories.
- Lesson category filtering.
- Instrument suggestion helper.
- Lesson request form with a multi-step flow and review screen.
- Instrument rental rate table.
- Rental search and calculator.
- Repair request form with file validation and image previews.
- FAQ accordion.
- Store hours and open/closed status.
- Google Maps embed.
- Search-engine metadata and structured business information.
- Local image assets and descriptive alternative text.

Feature descriptions are subject to final browser testing.

## 6. Instructor Review — Nine Reported Correction Categories

The following items correspond to the nine categories in the instructor's written review.

They are documented here as project requirements and correction targets. Their final completion status must be confirmed through source-code inspection and live testing.

1. **README and project evidence:** Complete project documentation, remove unfinished notes and provide an accurate evidence index.
2. **Sitemap and robots.txt:** Replace placeholder URLs with the actual GitHub Pages domain and repository path.
3. **Photography:** Use optimized local stock photographs, including photographs for the Shop in Store cards, with appropriate image credits and alternative text.
4. **Lesson request flow:** Provide three navigable steps and a separate summary screen before confirmation.
5. **Instrument suggestion helper:** Include working rental-price links for flute, clarinet and trumpet.
6. **Home page:** Use one primary H1 heading, include the required review section and provide the correct favicon and social-sharing metadata.
7. **SEO:** Provide page descriptions of at least 140 characters, canonical URLs, an absolute HTTPS social-sharing image URL and complete structured business data with geographic coordinates.
8. **Data organization:** Store business hours, lessons, FAQs and rental information in separate JSON files.
9. **After screenshots:** Include four current screenshots showing Home and Rentals on desktop and mobile.

The original fifteen-item project brief must also be checked separately before claiming that all fifteen requirements have been completed.

## 7. Performance and Validation Evidence

### Lighthouse Report

The supplied Lighthouse report was captured on December 16, 2026.

| Category / Metric | Mobile | Desktop |
|---|---:|---:|
| Performance | 100 | 100 |
| Accessibility | 95 | 95 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| First Contentful Paint | 1.5 s | 0.4 s |
| Largest Contentful Paint | 1.5 s | 0.4 s |
| Total Blocking Time | 0 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0.001 |
| Speed Index | 1.5 s | 0.5 s |

Original Lighthouse screenshots:

- `Screenshot/Lighthouse/Mobile.jpeg`
- `Screenshot/Lighthouse/Desktop.jpeg`

These are historical results from the stated capture date. They do not guarantee the same scores for later versions of the website.

### W3C HTML Validation

The supplied Nu HTML Checker screenshot is:

- `Screenshot/W3C/1.jpeg`

The recorded result for the live Home page on December 16, 2026 reported no errors or warnings.

A current validation should be performed after the final code changes.

### W3C CSS Validation

The CSS validation result must be added after validating the published stylesheet with the W3C CSS Validator.

No unverified CSS validation result is claimed in this document.

## 8. Screenshots and Recording

Project evidence is organized in the `Screenshot/` directory.

| Folder | Contents |
|---|---|
| `Screenshot/Befor/` | Before redesign screenshots |
| `Screenshot/After/` | After redesign screenshots |
| `Screenshot/Lighthouse/` | Mobile and desktop Lighthouse reports |
| `Screenshot/W3C/` | HTML and CSS validation evidence |
| `Screenshot/Recording/` | Website demonstration recording |

The available archive previously contained four Before screenshots, one After screenshot and one demonstration recording.

The required four final After screenshots should include:

1. Home — Desktop
2. Home — Mobile
3. Rentals — Desktop
4. Rentals — Mobile

Only screenshots actually included in the final project archive should be listed as completed evidence.

## 9. Photography and Credits

Website photographs should be stored locally in:

`assets/images/`

Optimized WebP images are preferred to reduce image file sizes and improve loading performance.

Photo sources, photographer names and applicable license information should be documented in:

`CREDITS.md`

All local image paths should be checked to ensure that no image is missing or broken.

## 10. Local Development

To run the website locally:

1. Clone or download the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Open PowerShell in the project root.
4. Start a local static server:

```powershell
python -m http.server 8000
```

5. Open the following address in your browser:

`http://localhost:8000`

The project does not require Node.js, npm installation, a backend or a database.

## 11. Forms and Functionality Limitations

This project is an independent front-end concept.

Forms operate as browser-side demonstrations. Form submissions are not transmitted to Kline Music and do not create actual appointments or repair orders.

Rental rates, lesson availability, business hours and appointment arrangements should be confirmed directly with the store.

The concept does not provide online checkout, payment processing, customer accounts, database storage or backend form delivery.

## 12. Credits and Quality Assurance

- `CREDITS.md` — Photograph sources, photographer attribution and licensing information.
- `QA_REPORT.md` — Project testing results, identified issues and verification notes.

The final QA report should distinguish between:

- Issues fixed and verified.
- Changes implemented but not fully tested.
- Issues that remain unresolved.
- Tests that require a fresh live website check.

## 13. Final Quality Checklist

Before final submission, verify the following:

- [ ] All nine instructor correction categories are implemented and tested.
- [ ] All fifteen original brief requirements are checked against the original brief.
- [ ] No placeholder URLs remain.
- [ ] All required photographs load correctly.
- [ ] All image credits are documented.
- [ ] The lesson request flow works through all three steps and its summary screen.
- [ ] Instrument helper rental links work correctly.
- [ ] All four JSON data files load successfully.
- [ ] SEO metadata and structured data are valid.
- [ ] All four final After screenshots are included.
- [ ] Lighthouse reports are captured from the final published version.
- [ ] W3C HTML validation is completed.
- [ ] W3C CSS validation is completed.
- [ ] Desktop and mobile layouts are checked.
- [ ] No JavaScript console errors or broken internal links remain.

---

**Concept design prepared by Pooya Ai. Not the official Kline Music website.**