"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import { PLACES } from "@/data/journey";
import mapData from "@/data/map-paths.json";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const VIEWS = {
  journey: [80, 70, 960, 520],
  europe: [95, 85, 280, 190],
} as const;
type View = keyof typeof VIEWS;

const points = mapData.points as unknown as Record<string, [number, number]>;
const VISITED = new Set(PLACES.map((p) => p.mapName));
const [hx, hy] = points.pakistan;
const [gx, gy] = points.germany;
const ARC = `M${hx} ${hy} Q ${(hx + gx) / 2} ${Math.min(hy, gy) - 170} ${gx} ${gy}`;

/** Clickable map of the journey with a photo panel for each country. */
export function JourneyMap() {
  const [selected, setSelected] = useState("germany");
  const [view, setView] = useState<View>("journey");
  const [box, setBox] = useState<number[]>([...VIEWS.journey]);
  const [photo, setPhoto] = useState(0);
  const boxRef = useRef(box);
  const svgRef = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ w: 800, h: 500 });
  const reduce = useReducedMotion();
  const place = PLACES.find((p) => p.id === selected) ?? PLACES[0];
  const current = place.photos[photo];

  useEffect(() => {
    const from = boxRef.current;
    const to = VIEWS[view];
    const apply = (t: number) => {
      boxRef.current = from.map((v, i) => v + (to[i] - v) * t);
      setBox(boxRef.current);
    };
    if (reduce) {
      apply(1);
      return;
    }
    const controls = animate(0, 1, { duration: 0.9, ease: [0.22, 1, 0.36, 1], onUpdate: apply });
    return () => controls.stop();
  }, [view, reduce]);

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) =>
      setSize({ w: entry.contentRect.width, h: entry.contentRect.height })
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const select = (id: string) => {
    setSelected(id);
    setPhoto(0);
    setView(id === "pakistan" ? "journey" : "europe");
  };

  /* keeps pins and labels the same on-screen size while zooming */
  const k = Math.max(box[2] / size.w, box[3] / size.h);

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <SpotlightCard className="p-3 sm:p-4 lg:col-span-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono-code text-[10px] uppercase tracking-widest text-slate-400">
            {PLACES.length} countries · tap one
          </p>
          <div className="flex gap-1 rounded-full border border-white/15 bg-[#0B101D]/80 p-1">
            {(["journey", "europe"] as View[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                aria-pressed={view === v}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                  view === v ? "bg-gradient-to-r from-orange-400 to-amber-300 text-slate-950" : "text-slate-300 hover:text-white"
                }`}
              >
                {v === "journey" ? "The journey" : "Europe"}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#061022]">
          <svg
            viewBox={box.join(" ")}
            preserveAspectRatio="xMidYMid meet"
            ref={svgRef}
            className="aspect-[4/3] w-full sm:aspect-[16/10]"
            role="group"
            aria-label="Map of countries visited"
          >
            {mapData.countries.map((c, i) => {
              const hit = VISITED.has(c.name);
              const active = c.name === place.mapName;
              const id = PLACES.find((p) => p.mapName === c.name)?.id;
              return (
                <path
                  key={`${c.name}-${i}`}
                  d={c.d}
                  onClick={id ? () => select(id) : undefined}
                  fill={active ? "#F97316" : hit ? "#2F5FB8" : "#14213F"}
                  stroke="#0A1430"
                  strokeWidth={0.8 * k}
                  className={id ? "cursor-pointer transition-[fill] hover:brightness-125" : ""}
                />
              );
            })}

            <motion.path
              d={ARC}
              fill="none"
              stroke="#FBBF24"
              strokeWidth={2.2 * k}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.3, ease: "easeInOut" }}
              pointerEvents="none"
            />

            {PLACES.map((p) => {
              const [x, y] = points[p.id];
              const active = p.id === selected;
              const home = p.id === "pakistan" || p.id === "germany";
              const label = p.id === "pakistan" ? "Islamabad" : p.id === "germany" ? "Bonn" : p.country;
              return (
                <g key={p.id} transform={`translate(${x} ${y}) scale(${k})`} onClick={() => select(p.id)} className="cursor-pointer">
                  <circle r="14" fill="transparent" />
                  {active && <circle r="11" fill="none" stroke="#FBBF24" strokeWidth="1.5" className="animate-ping" style={{ transformBox: "fill-box", transformOrigin: "center" }} />}
                  <circle r={active ? 6 : 4.5} fill={active ? "#FFF7ED" : "#FBBF24"} stroke="#0A1430" strokeWidth="1.5" />
                  {(active || (home && view === "journey")) && (
                    <text
                      y="-13"
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="700"
                      fill="#fff"
                      stroke="#061022"
                      strokeWidth="4"
                      paintOrder="stroke"
                    >
                      {label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {PLACES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => select(p.id)}
              aria-pressed={p.id === selected}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                p.id === selected
                  ? "border-orange-400 bg-orange-500/20 text-orange-100"
                  : "border-white/10 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white"
              }`}
            >
              {p.country}
            </button>
          ))}
        </div>
      </SpotlightCard>

      <SpotlightCard className="p-4 sm:p-5 lg:col-span-4">
        <motion.div key={place.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <p className="font-mono-code text-[10px] uppercase tracking-widest text-orange-300">{place.role}</p>
          <h3 className="mt-1 text-2xl font-bold text-white">{place.country}</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">{place.line}</p>

          {current ? (
            <figure className="mt-4">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/10">
                <Image key={current.src} src={current.src} alt={current.alt} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-slate-400">{current.caption}</figcaption>
            </figure>
          ) : (
            <div className="mt-4 flex aspect-[3/4] w-full items-center justify-center rounded-xl border border-dashed border-white/15 text-xs text-slate-500">
              Photo coming soon
            </div>
          )}

          {place.photos.length > 1 && (
            <div className="mt-3 flex gap-2">
              {place.photos.map((ph, i) => (
                <button
                  key={ph.src}
                  type="button"
                  onClick={() => setPhoto(i)}
                  aria-label={`Show photo: ${ph.caption}`}
                  aria-pressed={i === photo}
                  className={`relative h-14 w-14 overflow-hidden rounded-lg border-2 transition ${
                    i === photo ? "border-orange-400" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={ph.src} alt="" fill sizes="56px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      </SpotlightCard>
    </div>
  );
}
