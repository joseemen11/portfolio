
type Point = readonly [number, number];

function project([u, v]: Point): Point {
  return [260 + (u - v) * 190, 72 + (u + v) * 84];
}

function trace(points: readonly Point[]) {
  return points.map((point, index) => `${index ? "L" : "M"}${project(point).join(" ")}`).join(" ");
}

function tile(u: number, v: number, width: number, depth: number) {
  return trace([[u, v], [u + width, v], [u + width, v + depth], [u, v + depth]]) + "Z";
}

const plane = tile(0, 0, 1, 1);
const grid = [1, 2, 3, 4, 5, 6, 7].map((line) => {
  const offset = line / 8;
  return `${trace([[offset, 0], [offset, 1]])} ${trace([[0, offset], [1, offset]])}`;
}).join(" ");

const indigoTrace = trace([[0, .75], [.25, .75], [.25, .375], [.625, .375], [.625, .125], [.875, .125]]);
const tealTrace = trace([[.125, 1], [.125, .875], [.5, .875], [.5, .625], [.875, .625], [.875, .5], [1, .5]]);
const nodes = [
  { at: [0, .75], tone: "indigo" },
  { at: [.25, .375], tone: "indigo" },
  { at: [.625, .125], tone: "indigo" },
  { at: [.875, .125], tone: "indigo" },
  { at: [.125, .875], tone: "teal" },
  { at: [.5, .625], tone: "teal" },
  { at: [1, .5], tone: "teal" },
] as const;

export function HeroArtwork() {
  return (
    <svg className="hero-artwork" viewBox="0 0 520 380" aria-hidden="true" focusable="false" fill="none">
      <defs>
        <pattern id="hero-art-points" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="var(--art-grid)" />
        </pattern>
        <radialGradient id="hero-art-fade">
          <stop offset=".49" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="hero-art-edge">
          <rect width="520" height="380" fill="url(#hero-art-fade)" />
        </mask>
        <radialGradient id="hero-art-indigo">
          <stop stopColor="var(--art-indigo)" stopOpacity=".25" />
          <stop offset="1" stopColor="var(--art-indigo)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hero-art-teal">
          <stop stopColor="var(--art-teal)" stopOpacity=".23" />
          <stop offset="1" stopColor="var(--art-teal)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-art-plane" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="var(--art-plane)" />
          <stop offset="1" stopColor="var(--art-plane-end)" />
        </linearGradient>
      </defs>

      <g mask="url(#hero-art-edge)">
        <ellipse cx="230" cy="152" rx="222" ry="150" fill="url(#hero-art-indigo)" />
        <ellipse cx="335" cy="252" rx="170" ry="125" fill="url(#hero-art-teal)" />
        <rect x="9" y="12" width="502" height="351" fill="url(#hero-art-points)" opacity=".32" />
        <path d="M48 137V113h24m376 0h24v24M48 271v24h24m376 0h24v-24"
          stroke="var(--art-line)" strokeWidth="1" opacity=".62" />
      </g>

      <path d={plane} transform="translate(0 94)" fill="var(--art-plane)" fillOpacity=".5"
        stroke="var(--art-line)" strokeWidth="1.15" />
      <path d={grid} transform="translate(0 94)" stroke="var(--art-grid)" strokeWidth=".8" opacity=".48" />
      <path d="M70 156v94m380-94v94m-190-10v94" stroke="var(--art-line)" strokeWidth="1"
        strokeDasharray="3 5" />
      <path d={plane} transform="translate(0 47)" fill="var(--art-plane-end)" fillOpacity=".74"
        stroke="var(--art-line)" strokeWidth="1.15" />
      <path d="M70 203 260 287l190-84" stroke="var(--art-teal)" strokeWidth="1.4" opacity=".55" />

      <path d={plane} fill="url(#hero-art-plane)" stroke="var(--art-outline)" strokeWidth="1.35" />
      <path d={grid} stroke="var(--art-grid)" strokeWidth=".9" />
      <path d={tile(.125, .125, .5, .5)} stroke="var(--art-outline)" strokeWidth=".8" opacity=".48" />
      <path d={tile(.25, .375, .25, .125)} fill="var(--art-indigo)" opacity=".13" />
      <path d={tile(.625, .125, .25, .25)} fill="var(--art-indigo)" opacity=".12" />
      <path d={tile(.5, .625, .25, .25)} fill="var(--art-teal)" opacity=".16" />
      <path d={tile(.75, .5, .125, .125)} fill="var(--art-teal)" opacity=".16" />

      <g strokeLinecap="round" strokeLinejoin="round">
        <path d={indigoTrace} stroke="var(--art-indigo)" strokeWidth="2" />
        <path d={tealTrace} stroke="var(--art-teal)" strokeWidth="2" />
      </g>

      {nodes.map(({ at, tone }) => {
        const [cx, cy] = project(at);
        const color = tone === "teal" ? "var(--art-teal)" : "var(--art-indigo)";
        return (
          <g key={at.join("-")}>
            <circle cx={cx} cy={cy} r="8" fill={color} fillOpacity=".18" />
            <circle cx={cx} cy={cy} r="3.25" fill={color} stroke="var(--art-node)" strokeWidth="1" />
          </g>
        );
      })}
    </svg>
  );
}
