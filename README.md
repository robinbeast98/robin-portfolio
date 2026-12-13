# Robin Bisht · Product Manager portfolio

A short, editorial portfolio for product-management roles: Army veteran → founder → PM, plus the Ironman story.

**Stack:** React 18 + Vite + TypeScript + Tailwind + Framer Motion. Static site, no backend.

## Pages
- `/` home: hero with a live, cycling "product brief", headline numbers, recent work, playbook teaser, story teaser
- `/work`, `/work/:slug`: case studies written as product reviews (problem → discovery → decision log → outcomes)
- `/how-i-work`: principles, the Discover → Learn loop, skills and toolkit
- `/journey`: timeline and education
- `/story`: soldier to Ironman
- `/projects`, `/projects/:slug`: PRDs, prototypes and MockMate
- `/contact`: direct WhatsApp, email, call, LinkedIn, Instagram and resume

## Features
- **Spotlight search**: `⌘K` / `Ctrl K` / `/`. Searches pages, case studies, journey, skills and actions.
- **Resume preview**: resume links open the PDF in an on-page viewer, with open-in-new-tab and download.
- Light and dark mode, mobile dock, reduced-motion support.

## Edit content
All content lives in **`src/data/profile.ts`**. The site and search both read from it.
- **Ironman:** fill in `ironman.race`, `ironman.date` and `ironman.finishTime`. If the race was a 70.3, change the distances.
- **Resume:** see *Updating the resume* below.

## Run
```bash
npm install
npm run dev
```

## Deploy (Vercel)
Import the repo; the framework is detected as Vite. No environment variables are needed.

## Updating the resume

Replace `public/Robin_Bisht_Resume.pdf`, then regenerate the in-site preview image:

```bash
pdftoppm -r 220 -png public/Robin_Bisht_Resume.pdf /tmp/cv && python3 -c "from PIL import Image; im=Image.open('/tmp/cv-1.png').convert('RGB'); im.thumbnail((1700,99999)); im.save('public/resume/page-1.webp','WEBP',quality=88)"
```
