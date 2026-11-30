import type { Locale } from "./data/portfolio";
import { HeroStarInteraction } from "./hero-star-interaction";

const silhouette = "M260 43 293 151 417 189 300 222 260 327 226 228 103 189 224 157Z";

export function HeroArtwork({ locale }: { locale: Locale }) {
  return (
    <HeroStarInteraction locale={locale}>
      <svg className="hero-star-guides" viewBox="0 0 520 380" aria-hidden="true" focusable="false" fill="none">
        <g stroke="var(--star-guide)" strokeWidth="1">
          <circle cx="260" cy="187" r="113" strokeDasharray="1 5" opacity=".38" />
          <path d="M122 209a140 140 0 0 1 102-157m68 271a140 140 0 0 0 107-145" opacity=".55" />
          <path d="M84 209h38l15 15m262-46 20-20h19M224 52l-9-20h-18m95 291 9 20h18" opacity=".55" />
          <circle cx="84" cy="209" r="2.5" />
          <circle cx="438" cy="158" r="2.5" />
          <path d="M271 41h12m-6-6v12M225 328h12m-6-6v12" opacity=".48" />
        </g>
      </svg>
      <svg className="hero-artwork" viewBox="0 0 520 380" aria-hidden="true" focusable="false" fill="none">
        <defs>
          <linearGradient id="star-light" x1="150" y1="57" x2="355" y2="293" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--star-light)" />
            <stop offset=".48" stopColor="var(--star-blue)" />
            <stop offset="1" stopColor="var(--star-indigo)" />
          </linearGradient>
          <linearGradient id="star-teal" x1="196" y1="151" x2="358" y2="269" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--star-blue)" />
            <stop offset="1" stopColor="var(--star-teal)" />
          </linearGradient>
          <linearGradient id="star-depth" x1="176" y1="129" x2="317" y2="308" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--star-indigo)" />
            <stop offset="1" stopColor="var(--star-depth)" />
          </linearGradient>
          <linearGradient id="star-reflection" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="var(--star-glint)" />
            <stop offset=".65" stopColor="var(--star-glint)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g transform="rotate(-14 260 187)">
          <path d={silhouette} transform="translate(10 13)" fill="url(#star-depth)" stroke="var(--star-edge)" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="m260 43 10 13m147 133 10 13M260 327l10 13M103 189l10 13" stroke="var(--star-edge)" strokeWidth="1.2" />

          <path d={silhouette} fill="url(#star-light)" />
          <path d="M260 43 293 151 255 181Z" fill="var(--star-indigo)" />
          <path d="M293 151 417 189 255 181Z" fill="url(#star-light)" />
          <path d="M417 189 300 222 255 181Z" fill="var(--star-blue)" />
          <path d="M300 222 260 327 255 181Z" fill="var(--star-depth)" />
          <path d="M260 327 226 228 255 181Z" fill="url(#star-teal)" />
          <path d="M226 228 103 189 255 181Z" fill="var(--star-indigo)" />
          <path d="M103 189 224 157 255 181Z" fill="url(#star-teal)" />
          <path className="hero-star-reflection" d={silhouette} fill="url(#star-reflection)" />
          <path className="hero-star-ridges" d="M260 43 255 181 103 189M417 189l-162-8 5 146" stroke="var(--star-glint)" strokeWidth="1.35" />
          <path d={silhouette} stroke="var(--star-edge)" strokeWidth="1.25" strokeLinejoin="round" />
          <path d="m255 171 10 10-10 10-10-10Z" fill="var(--star-light)" stroke="var(--star-glint)" strokeWidth="1.1" />
          <circle cx="255" cy="181" r="2" fill="var(--star-depth)" />
        </g>
      </svg>
    </HeroStarInteraction>
  );
}
