"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/ui/BrandLogo";

/** Plays the Midnight Blue Studio SVG-draw intro reveal on load/refresh and when replayed from the Navbar logo. */
export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [playCount, setPlayCount] = useState(0);

  useEffect(() => {
    const handleReplay = () => {
      setPlayCount((c) => c + 1);
      setVisible(true);
    };
    window.addEventListener("ha-replay-intro", handleReplay);
    return () => window.removeEventListener("ha-replay-intro", handleReplay);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setVisible(false), 1800);
    return () => clearTimeout(timer);
  }, [visible, playCount]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`preloader-${playCount}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, #0F2B66 0%, #050A18 100%)",
          }}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.06, opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="relative flex items-center justify-center rounded-3xl border border-white/15 bg-[#171A22]/90 p-8 shadow-[0_24px_70px_rgba(37,99,235,0.34)] backdrop-blur-xl">
              <BrandLogo key={`logo-${playCount}`} size={112} animate />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.45 }}
              className="mt-6 text-center"
            >
              <p className="text-sm font-bold tracking-[0.24em] text-white uppercase">
                Abdul Moiz
              </p>
              <p className="mt-1 font-mono-code text-[11px] tracking-widest text-blue-400">
                SOFTWARE ENGINEER &amp; QA AUTOMATION
              </p>
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 h-[3px] w-44 origin-left rounded-full bg-gradient-to-r from-blue-500 via-sky-300 to-orange-400"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
