# Accredian Enterprise Partial Clone

A responsive landing page inspired by the Accredian Enterprise website, built with Next.js App Router, React functional components, and Tailwind CSS v4.

## Live Project

- Vercel: add your deployed link here
- GitHub: add your repository link here

## Submission Status

- Landing page: complete
- Navigation and footer: complete
- Responsive layout: complete
- Reusable components: complete
- Smooth section navigation: complete
- API integration: complete with mock App Router APIs
- README requirements: complete, except final live links
- GitHub repository: pending manual push
- Vercel deployment: pending manual deploy

## Setup Instructions

```bash
npm install
npm run dev
npm run lint
npm run build
```

Open `http://localhost:3000` in the browser.

## Approach Taken

- Built the page with the Next.js App Router using `src/app`.
- Structured the UI as reusable sections and components rather than one large monolithic file.
- Used a content-driven approach with shared data arrays in `src/lib/site-data.ts` for nav items, cards, metrics, testimonials, and FAQs.
- Added a mock API integration using App Router route handlers:
  - `GET /api/highlights` returns live metrics used on the page.
  - `POST /api/lead` accepts lead form submissions and validates input.
- Focused on clarity, responsiveness, and a polished visual hierarchy instead of trying to produce a pixel-perfect copy.

## AI Usage Explanation

AI was used as a coding assistant to:

- analyze the existing project scaffold
- implement the page structure and reusable components
- create the mock API routes and lead capture form
- refine the README and project metadata

All code was reviewed and organized to keep the implementation understandable and easy to extend.

## Improvements With More Time

- Connect the lead form to a real database or CRM instead of in-memory mock storage.
- Add automated component and API tests.
- Introduce richer motion, scroll-based storytelling, and more detailed section interactions.
- Add CMS-backed content so business copy can be updated without code changes.
- Optimize assets further and expand accessibility testing across more device sizes.

## Project Structure

```text
src/
  app/
    api/
      highlights/route.ts
      lead/route.ts
    globals.css
    layout.tsx
    page.tsx
  components/
    lead-form.tsx
    live-metrics.tsx
    mobile-nav.tsx
  lib/
    site-data.ts
```

## Deployment

This project is ready to deploy on Vercel:

```bash
npm run build
```

## Final Manual Steps

1. Create a GitHub repository and push this project.
2. Import the repository into Vercel and deploy it.
3. Replace the placeholder Vercel and GitHub links above with your real URLs.
