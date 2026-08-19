# Medical Escort Landing Page

A responsive bilingual landing page for a private international medical-escort service.

## Features

- Hebrew (RTL) and English (LTR) versions
- Responsive desktop, tablet, and mobile layouts
- Accessibility controls and accessibility statements
- Privacy and terms pages in both languages
- Optimized transparent logo and medical-equipment imagery

## Local preview

From the project directory, run:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Main files

- `index.html` — Hebrew landing page
- `en.html` — English landing page
- `styles.css` — site styling and responsive layouts
- `script.js` — navigation, accessibility, and form interactions
- `a11y-init.js` — early accessibility-preference initialization
- `assets/` — production logo and equipment imagery

## Deployment

The site is static and can be deployed directly to Netlify, GitHub Pages, or another static host without a build step.

The consultation form currently provides a front-end demonstration and requires a secure production endpoint before accepting submissions.
