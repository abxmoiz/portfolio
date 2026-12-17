"use client";

import { motion } from "framer-motion";
import { ArrowRight, Cpu, Database, Layers, Monitor } from "lucide-react";
import type { ArchitectureNode } from "@/data/projects";

const LAYER_STYLES: Record<ArchitectureNode["layer"], { badge: string; icon: typeof Monitor }> = {
  client: { badge: "border-blue-400/35 bg-blue-500/15 text-blue-300", icon: Monitor },
  orchestration: { badge: "border-orange-400/35 bg-orange-500/15 text-orange-300", icon: Layers },
  model: { badge: "border-blue-400/35 bg-[#0B101D]/80 text-blue-400", icon: Cpu },
  data: { badge: "border-orange-400/25 bg-[#171A22]/90 text-orange-200", icon: Database },
};

/** Interactive animated system-architecture flow for project case studies. */
export function ArchitectureDiagram({ nodes }: { nodes: ArchitectureNode[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {nodes.map((node, index) => {
        const style = LAYER_STYLES[node.layer];
        const Icon = style.icon;
        return (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            whileHover={{ y: -4 }}
            className="hairline-card relative flex flex-col justify-between rounded-xl bg-[#0B101D]/75 p-4 transition-colors hover:border-orange-400/70"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${style.badge}`}
              >
                <Icon className="h-3 w-3" />
                {node.layer}
              </span>
              {index < nodes.length - 1 && (
                <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-slate-400 lg:block" />
              )}
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-100">{node.label}</h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{node.role}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
