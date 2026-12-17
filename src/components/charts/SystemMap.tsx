import { SpotlightCard } from "@/components/ui/SpotlightCard";

const mono = "ui-monospace, monospace";
const sans = "ui-sans-serif, system-ui";

function Box({
  x, y, w, h, title, sub, color,
}: { x: number; y: number; w: number; h: number; title: string; sub: string; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="10" fill="#101C3C" stroke={color} strokeOpacity=".7" />
      <rect width="4" height={h - 16} x="0" y="8" rx="2" fill={color} />
      <text x="16" y={h / 2 - 3} fontSize="12" fontWeight="700" fill="#F8FAFC" fontFamily={sans}>{title}</text>
      <text x="16" y={h / 2 + 13} fontSize="9.5" fill="#94A3B8" fontFamily={mono}>{sub}</text>
    </g>
  );
}

function Arrow({ d, color = "#475A8C" }: { d: string; color?: string }) {
  return <path d={d} stroke={color} strokeWidth="1.6" fill="none" markerEnd="url(#arr)" strokeDasharray="5 4" />;
}

/** Generic, non-confidential view of the platform's stack and data flow. */
export function SystemMap() {
  return (
    <SpotlightCard className="p-4 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono-code text-[10px] uppercase tracking-widest text-slate-400">Platform architecture · simplified</p>
        <span className="rounded-full border border-orange-400/30 bg-orange-500/10 px-2.5 py-0.5 font-mono-code text-[10px] text-orange-200">
          multi-tenant · one schema per customer
        </span>
      </div>
      <svg viewBox="0 0 920 360" role="img" aria-label="Architecture: React app, Spring Boot services, PostgreSQL with PostGIS, Python importers, Kubernetes" className="h-auto w-full">
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10z" fill="#60A5FA" />
          </marker>
        </defs>

        {/* deployment band */}
        <rect x="6" y="6" width="908" height="348" rx="16" fill="none" stroke="#25345E" strokeDasharray="3 5" />
        <text x="22" y="26" fontSize="9.5" fill="#7C8DB5" fontFamily={mono} letterSpacing="1.5">KUBERNETES · HELM · DOCKER · BITBUCKET PIPELINES · GOOGLE CLOUD</text>

        <Box x={24} y={140} w={190} h={64} title="React SPA" sub="TypeScript · Vite · Redux" color="#60A5FA" />
        <text x="30" y="228" fontSize="9.5" fill="#7C8DB5" fontFamily={mono}>Mapbox GL · deck.gl · Recharts</text>

        <Box x={290} y={52} w={200} h={64} title="Core API" sub="Spring Boot · REST · JWT" color="#F97316" />
        <Box x={290} y={148} w={200} h={64} title="Tile service" sub="Spring Boot · MVT" color="#F97316" />
        <Box x={290} y={244} w={200} h={64} title="Dashboard API" sub="Spring Boot · statistics" color="#F97316" />

        <Box x={580} y={120} w={140} h={120} title="PostgreSQL" sub="+ PostGIS" color="#34D399" />
        <text x="590" y="214" fontSize="9" fill="#7C8DB5" fontFamily={mono}>Flyway migrations</text>
        <text x="590" y="228" fontSize="9" fill="#7C8DB5" fontFamily={mono}>materialized views</text>

        <Box x={770} y={140} w={130} h={64} title="Importers" sub="Python · pandas" color="#FBBF24" />

        <Arrow d="M214 172 C 250 172, 250 84, 288 84" color="#60A5FA" />
        <Arrow d="M214 172 L 288 180" color="#60A5FA" />
        <Arrow d="M214 172 C 250 172, 250 276, 288 276" color="#60A5FA" />
        <Arrow d="M490 84 C 540 84, 540 150, 578 150" color="#F97316" />
        <Arrow d="M490 180 L 578 180" color="#F97316" />
        <Arrow d="M490 276 C 540 276, 540 210, 578 210" color="#F97316" />
        <Arrow d="M768 172 L 722 172" color="#FBBF24" />
      </svg>
      <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
        Browser clients call per-customer services; Spring Boot services read PostgreSQL / PostGIS; Python workers import operational data (CSV, e-mail). Details are intentionally generic.
      </p>
    </SpotlightCard>
  );
}
