
# Jose Mendoza · Software Engineer

Bilingual engineering portfolio built with Next.js App Router, React, TypeScript and Tailwind CSS. English starts at `/en` and Spanish at `/es`. The language switch keeps visitors on the equivalent page. The color selector supports system, light and dark and stores the choice locally.

## Local development

```powershell
npm ci
npm run dev -- --port 3137
```

Install dependencies when needed. Open `http://localhost:3137`. Previous `/projects` URLs redirect to their English counterparts. Case studies live under `/{en,es}/projects/{slug}`.

```powershell
npm run lint
npx next typegen
npx tsc --noEmit
npm run build
npm run start -- --port 3137
node scripts/check-portfolio.mjs
```

Run the HTTP check while the preview is serving. Set `PORTFOLIO_URL` to use another port.

## YUPPI publication

The default is **Launch-ready / Próximo lanzamiento**. After Jose confirms the launch, configure `NEXT_PUBLIC_YUPPI_PRODUCTION_CONFIRMED=true` in the deployment environment and rebuild. This activates the production label and launch text. TilcAI’s production label refers to its documented mainnet settlement rail.

To inspect the final copy locally as a **launch preview**, set the flag only in the current shell, start a separate local preview after stopping the default one and run the smoke check with the same setting.

```powershell
$env:PORTFOLIO_LAUNCH_PREVIEW = "true"
$env:NEXT_PUBLIC_YUPPI_PRODUCTION_CONFIRMED = "true"
npm run dev -- --port 3137
```

Clear both flags with `Remove-Item Env:NEXT_PUBLIC_YUPPI_PRODUCTION_CONFIRMED,Env:PORTFOLIO_LAUNCH_PREVIEW` before returning to the default mode. Set `NEXT_PUBLIC_SITE_URL` at build time if the canonical host changes.

Contact is available by email. An approved PDF can be added as a local asset and linked from the contact section when available.

## Asset inventory

| Asset | Provenance |
| --- | --- |
| JM SVG and social preview | Original portfolio artwork |
| YUPPI SVG | [Official project repository](https://github.com/Proyecto-YUPI/YUPI/blob/main/public/yuppi-logo.svg) |
| TilcAI WebP | [Official team repository](https://github.com/TilcAI/tilcai-web/blob/main/public/assets/tilcai-logo.webp) |
| Tu Voto Decide and Wira | Existing portfolio screenshots. Names, account details and a displayed PIN were redacted in the files where they appeared. |
| Architecture diagrams | Original HTML diagrams with conceptual steps and native disclosure controls |
