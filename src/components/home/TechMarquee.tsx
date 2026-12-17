import { MARQUEE_ROW_1, MARQUEE_ROW_2 } from "@/data/profile";
import { TechIcon } from "@/components/ui/TechIcon";

function Row({ items, dir }: { items: { name: string; iconKey: string }[]; dir: "left" | "right" }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee-mask overflow-hidden">
      <div className={`flex w-max gap-3 py-1.5 ${dir === "left" ? "animate-marquee-left" : "animate-marquee-right"} motion-reduce:animate-none`}>
        {loop.map((t, i) => (
          <span
            key={`${t.name}-${i}`}
            aria-hidden={i >= items.length}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-[#0B101D]/80 py-1.5 pl-1.5 pr-4 text-xs font-medium text-slate-200"
          >
            <TechIcon iconKey={t.iconKey} size="sm" />
            {t.name}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Two counter-scrolling rows of the working stack. */
export function TechMarquee() {
  return (
    <div className="space-y-1" aria-label="Technologies I work with">
      <Row items={MARQUEE_ROW_1} dir="left" />
      <Row items={MARQUEE_ROW_2} dir="right" />
    </div>
  );
}
