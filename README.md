# Davido Linguistic Clinic

Public personal clinic website for Davido Linguistic Clinic. The site has no member registration, member accounts, or member-only booking flow. Consultation requests are handled directly through WhatsApp or phone.

## Contact

- WhatsApp: https://wa.me/254712729894
- Phone: +254 712 729 894

## GitHub Pages

The repository includes `.github/workflows/pages.yml`. Enable **Settings → Pages → Source: GitHub Actions** in the repository. Every push to `main` builds and deploys the static site to:

`https://leetech254.github.io/davido-clinic/`

The workflow uses `GITHUB_PAGES=true` and `NEXT_PUBLIC_BASE_PATH=/davido-clinic` so assets and links work from the project subpath.

## Vercel

Import the same repository into Vercel. The normal `npm run build` path remains available for Vercel and does not use the GitHub Pages project prefix. The existing `vercel.json` identifies the project as a Next.js application.

## Local checks

```bash
npm install
npm test -- --runInBand
npm run build
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/davido-clinic npm run build
```
