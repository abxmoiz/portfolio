"use client";

import { motion } from "framer-motion";

/** Rich Royal-Blue studio lighting gradient across center and sides. */
export function AmbientShader() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 115% 75% at 50% 10%, #174094 0%, #0E2559 48%, #07122E 100%)",
      }}
    >
      {/* Left-side soft blue studio glow */}
      <motion.div
        animate={{ y: ["-6%", "8%", "-6%"], opacity: [0.35, 0.5, 0.35] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[15%] -left-32 h-[520px] w-[520px] rounded-full blur-[130px]"
        style={{
          background: "radial-gradient(circle, rgba(59,130,246,0.42) 0%, transparent 72%)",
        }}
      />

      {/* Right-side soft sky & warm-amber rim glow */}
      <motion.div
        animate={{ y: ["8%", "-6%", "8%"], opacity: [0.3, 0.45, 0.3] }}
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[25%] -right-32 h-[520px] w-[520px] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(96,165,250,0.34) 0%, rgba(249,115,22,0.14) 55%, transparent 75%)",
        }}
      />
    </div>
  );
}
