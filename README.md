# Apex Tattoo Collective

Co-branded **COTGI** tattoo shop demo platform — portfolio-first booking with consultations, deposits, reference uploads, and private station rentals. Shareable `/demo/<slug>` URLs for local outreach.

## Live demos

| Shop | Path |
|------|------|
| Apex Tattoo Collective (reference) | `/demo/apex` |

Hub: `/`

## Pitch highlights

1. **Masonry portfolio gallery** — lightbox with artist + starting rate  
2. **Consultation / deposit booking** — session type, artist, project details + mock file upload, deposit checkout  
3. **Tier 4/5 station rentals** — private suites for independent / guest artists  

## Dev

```bash
npm install
npm run dev
```

Set `NEXT_PUBLIC_SITE_URL=https://apex-tattoo-collective.vercel.app` for absolute OG URLs.

## Prospecting registry

| Vertical id | Base URL | Path | Catalog |
|-------------|----------|------|---------|
| `tattoo` | `https://apex-tattoo-collective.vercel.app` | `/demo/{slug}` | `/api/demo-catalog` |
