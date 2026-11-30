
# Jose Mendoza · Software Engineer

Bilingual engineering portfolio built with Next.js App Router, React, TypeScript and Tailwind CSS. English starts at `/en` and Spanish at `/es`. The language switch keeps the equivalent page. The color selector supports system, light and dark.

## Local development

```powershell
npm run dev -- --port 3137
```

Install dependencies with `npm ci` when needed. Open `http://localhost:3137`. Previous `/projects` URLs redirect to their English counterparts. Case studies live under `/{en,es}/projects/{slug}`.

```powershell
npm run lint
npm run build
npx tsc --noEmit
npm run start -- --port 3137
node scripts/check-portfolio.mjs
```

Run the HTTP check while the preview is serving. Set `PORTFOLIO_URL` to use another port. Set `NEXT_PUBLIC_SITE_URL` at build time if the canonical host changes.

## Publication

Publish only after Jose authorizes publication and confirms the real YUPPI launch. The TilcAI case describes its documented mainnet settlement rail.

The YUPPI website link is omitted pending a working HTTPS endpoint. Contact is available by email. Add the CV link when an approved PDF is available.

## Brand provenance

Sources checked on 29 November 2026. Branded files are served locally in their original proportions and colors.

| Product | Source and type | Local asset |
| --- | --- | --- |
| YUPPI | Owner-approved square owl and wordmark PNG pending as a file. The project retains its editorial heading while the approved artwork is unavailable. | Pending |
| TilcAI | [Live website footer wordmark](https://www.tilcai.com/brand/tilcai-logo.webp), white pixel-style artwork. The [repository WebP](https://github.com/TilcAI/tilcai-web/blob/main/public/assets/tilcai-logo%402x.webp) is the jaguar artwork previously used. The [repository white PNG](https://github.com/TilcAI/tilcai-web/blob/main/public/brand/tilcai-logo-white.png) is a different variant. LinkedIn could not be checked. | `public/projects/tilcai/logo.webp` |
| Tu Voto Decide | [Full wordmark from the Spanish website](https://tuvotodecide.com/static/images/logo-full-white.png). The [Play Store icon](https://play.google.com/store/apps/details?id=com.tuvotodecide) is a separate app mark. | `public/projects/tu-voto-decide/logo.png` |
| Wira Wallet | [Full wordmark from the Spanish website](https://www.wirawallet.com/static/images/logo-full-white.png). The [Play Store icon](https://play.google.com/store/apps/details?id=com.wirawallet) is a separate app mark. | `public/projects/wira/logo.png` |
| JM | Original portfolio monogram and social preview. | `public/jm.svg` and `/share.png` |

Project screen captures for Tu Voto Decide and Wira are the sanitized files from the previous release. The Tu Voto Decide gallery uses the available in-app dashboard and mobile views. The architectural diagrams in case studies are conceptual HTML disclosures.
