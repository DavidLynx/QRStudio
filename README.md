# QR Studio

QR Studio is a portfolio web app for creating real static QR codes. It focuses on transparency: no hidden redirects, no tracking, no analytics and no intermediate links.

## Features

- Real static QR generation
- Custom colors, shapes and logo options
- PNG download
- Local browser history
- Local profile experience for the alpha version
- Bilingual interface in Spanish and English
- Premium SaaS-style UI

## Tech

- Next.js App Router
- TypeScript
- React
- Tailwind CSS
- localStorage
- Static metadata, sitemap, robots and manifest support

## Product Boundaries

QR Studio does not create dynamic QR codes, redirect slugs, scan analytics, payments, ads or cloud synchronization in this portfolio version. Saved creations live only in the current browser.

## Deployment Note

The temporary production URL used for metadata, robots and sitemap is `https://qrstudio.vercel.app`. Update it in `src/app/layout.tsx`, `src/app/robots.ts` and `src/app/sitemap.ts` if the final Vercel domain changes.
