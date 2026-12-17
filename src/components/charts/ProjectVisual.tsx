import type { ReactNode } from "react";

/** Illustrative (not real product) artwork per project, drawn as inline SVG. */
const FRAME = "#0B101D";
const BLUE = "#3B82F6";
const SKY = "#60A5FA";
const ORANGE = "#F97316";
const AMBER = "#FBBF24";
const GREEN = "#34D399";

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg
      viewBox="0 0 400 200"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="vbg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0E1A3A" />
          <stop offset="1" stopColor={FRAME} />
        </linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#vbg)" />
      {children}
    </svg>
  );
}

const DOTS = [
  [48, 40], [92, 70], [130, 36], [170, 88], [212, 54], [250, 110], [292, 62], [338, 96], [70, 128],
  [118, 150], [160, 126], [214, 160], [262, 148], [312, 138], [360, 166], [34, 90], [188, 30], [346, 44],
];

function MapVisual() {
  return (
    <Frame label="Illustration of a map with reachability areas">
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={`h${i}`} x1="0" x2="400" y1={i * 25} y2={i * 25} stroke="#1E2B4D" strokeWidth="1" />
      ))}
      {Array.from({ length: 17 }).map((_, i) => (
        <line key={`v${i}`} y1="0" y2="200" x1={i * 25} x2={i * 25} stroke="#1E2B4D" strokeWidth="1" />
      ))}
      <path d="M0 150 C80 120 140 170 220 130 S340 110 400 140" stroke="#1D4ED8" strokeWidth="6" fill="none" opacity=".35" />
      <circle cx="210" cy="100" r="86" fill={BLUE} opacity=".08" stroke={SKY} strokeOpacity=".5" strokeDasharray="4 4" />
      <circle cx="210" cy="100" r="58" fill={BLUE} opacity=".14" stroke={SKY} strokeOpacity=".7" />
      <circle cx="210" cy="100" r="30" fill={ORANGE} opacity=".2" stroke={ORANGE} />
      {DOTS.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.6" fill={i % 4 === 0 ? AMBER : SKY} opacity=".9" />
      ))}
      <path d="M210 112 c-9-12-14-18-14-25 a14 14 0 1 1 28 0 c0 7-5 13-14 25z" fill={ORANGE} />
      <circle cx="210" cy="87" r="5" fill="#fff" />
    </Frame>
  );
}

function DashboardVisual() {
  const bars = [22, 38, 60, 84, 112, 96, 70, 46, 28, 16];
  return (
    <Frame label="Illustration of KPI cards and a histogram">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${24 + i * 124} 18)`}>
          <rect width="112" height="46" rx="8" fill="#101C3C" stroke="#25345E" />
          <rect x="10" y="10" width="44" height="5" rx="2.5" fill="#475A8C" />
          <rect x="10" y="24" width={[70, 54, 62][i]} height="11" rx="3" fill={i === 1 ? ORANGE : SKY} />
        </g>
      ))}
      <g transform="translate(24 80)">
        <rect width="352" height="104" rx="10" fill="#101C3C" stroke="#25345E" />
        {bars.map((h, i) => (
          <rect
            key={i}
            x={16 + i * 33}
            y={92 - h * 0.75}
            width="24"
            height={h * 0.75}
            rx="3"
            fill={i === 4 ? ORANGE : BLUE}
            opacity={i === 4 ? 1 : 0.75}
          />
        ))}
        <line x1="180" x2="180" y1="8" y2="92" stroke={AMBER} strokeDasharray="4 3" />
        <text x="186" y="18" fontSize="9" fill={AMBER} fontFamily="ui-monospace, monospace">median</text>
      </g>
    </Frame>
  );
}

function TestsVisual() {
  const rows = ["Login flow", "Table sorting", "CSV export", "Map interaction", "Wizard steps", "Language switch"];
  return (
    <Frame label="Illustration of automated test results">
      <g transform="translate(24 18)">
        <rect width="352" height="164" rx="10" fill="#101C3C" stroke="#25345E" />
        <rect x="14" y="12" width="64" height="16" rx="8" fill="#0F3D2E" stroke={GREEN} />
        <text x="46" y="24" textAnchor="middle" fontSize="9" fill={GREEN} fontFamily="ui-monospace, monospace">40+ passed</text>
        <text x="338" y="24" textAnchor="end" fontSize="9" fill="#7C8DB5" fontFamily="ui-monospace, monospace">Playwright · Selenium</text>
        {rows.map((r, i) => (
          <g key={r} transform={`translate(14 ${42 + i * 19})`}>
            <circle cx="6" cy="6" r="6" fill="#0F3D2E" stroke={GREEN} />
            <path d="M3 6.2 5.3 8.4 9.2 4" stroke={GREEN} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="20" y="9" fontSize="10" fill="#CBD5E1" fontFamily="ui-sans-serif, system-ui">{r}</text>
            <rect x="230" y="2" width={[90, 70, 100, 60, 80, 50][i]} height="7" rx="3.5" fill={BLUE} opacity=".55" />
          </g>
        ))}
      </g>
    </Frame>
  );
}

function BinVisual() {
  return (
    <Frame label="Illustration of a three-compartment smart bin connected to a phone">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${34 + i * 64} 58)`}>
          <rect width="54" height="112" rx="8" fill="#101C3C" stroke={[SKY, AMBER, GREEN][i]} strokeWidth="1.5" />
          <rect x="6" y={112 - [60, 40, 78][i] - 6} width="42" height={[60, 40, 78][i]} rx="4" fill={[SKY, AMBER, GREEN][i]} opacity=".35" />
          <text x="27" y="100" textAnchor="middle" fontSize="8" fill="#CBD5E1" fontFamily="ui-monospace, monospace">
            {["Metal", "Other", "Organic"][i]}
          </text>
        </g>
      ))}
      <path d="M26 58 L218 58 L196 30 L48 30z" fill="#16264D" stroke="#25345E" />
      <g transform="translate(250 66)">
        <rect width="52" height="38" rx="6" fill="#101C3C" stroke={ORANGE} />
        <text x="26" y="23" textAnchor="middle" fontSize="11" fill={ORANGE} fontFamily="ui-monospace, monospace">ESP32</text>
      </g>
      <path d="M302 85 q18 -22 40 0" stroke={SKY} strokeWidth="2" fill="none" />
      <path d="M310 91 q10 -12 24 0" stroke={SKY} strokeWidth="2" fill="none" />
      <g transform="translate(340 40)">
        <rect width="38" height="76" rx="8" fill="#101C3C" stroke={SKY} strokeWidth="1.5" />
        <rect x="6" y="12" width="26" height="8" rx="2" fill={ORANGE} opacity=".8" />
        <rect x="6" y="26" width="26" height="6" rx="2" fill="#25345E" />
        <rect x="6" y="36" width="26" height="6" rx="2" fill="#25345E" />
        <rect x="6" y="46" width="18" height="6" rx="2" fill="#25345E" />
      </g>
      <text x="200" y="190" textAnchor="middle" fontSize="9" fill="#7C8DB5" fontFamily="ui-monospace, monospace">MQTT · Firebase</text>
    </Frame>
  );
}

export function ProjectVisual({ slug, className = "" }: { slug: string; className?: string }) {
  const art =
    slug === "geospatial-analytics-platform" ? <MapVisual />
    : slug === "data-tables-and-kpi-dashboards" ? <DashboardVisual />
    : slug === "e2e-test-automation-suite" ? <TestsVisual />
    : slug === "smart-bin" ? <BinVisual />
    : null;
  if (!art) return null;
  return (
    <div className={`relative overflow-hidden rounded-xl border border-white/10 ${className}`}>
      {art}
      <span className="absolute bottom-1.5 right-2 rounded bg-black/50 px-1.5 py-0.5 font-mono-code text-[9px] text-slate-400">
        Illustration
      </span>
    </div>
  );
}
