# Sakshi Sahu — AI/ML Portfolio

A responsive, one-page portfolio for an AI/ML developer. The site highlights
RAG, forecasting, computer vision, data engineering, experience, skills,
resume details, and contact information.

## Quick start

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local address shown by Vite, normally `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The deployable site is generated in `dist/`. The build also creates a small
server entry for the private preview host. The original static files remain in
`dist/` and can still be uploaded to any static host.

## GitHub Pages deployment

The repository includes `.github/workflows/deploy-pages.yml`. After pushing the
project to the `main` branch:

1. Open the GitHub repository's **Settings**.
2. Select **Pages** under **Code and automation**.
3. Set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for the deployment workflow to finish.

For a repository named `sakshi-ai-portfolio`, the expected address is
`https://sakshissahu.github.io/sakshi-ai-portfolio/`.

## Configuration

1. Copy `.env.example` to `.env`.
2. Replace `VITE_CONTACT_EMAIL` with your public contact email.
3. Set `VITE_SITE_URL` to the final public URL before deployment.

The app fails clearly at startup if `VITE_CONTACT_EMAIL` is missing.

## Project structure

```text
sakshi-ai-portfolio/
├── docs/
│   └── CUSTOMIZATION.md
├── src/
│   ├── main.js
│   └── styles.css
├── scripts/
│   └── build-hosting.mjs
├── .env
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## Design decisions

- **Static Vite site:** fast, simple, and inexpensive to host. The trade-off is
  that content is edited in files instead of a CMS.
- **No external UI library:** keeps the bundle small and the design distinct.
  The trade-off is that new components need to follow the existing CSS system.
- **CSS-native visuals:** avoids stock imagery and external asset dependencies.
  The trade-off is less photographic storytelling.
- **Print-ready resume:** the Resume button opens the browser print dialog so
  the profile can be saved as PDF. A dedicated PDF can be added later.

## Privacy before publishing

The starter uses a placeholder email and a placeholder LinkedIn link. Review
all project descriptions, company information, metrics, and contact details
before making the site public.
