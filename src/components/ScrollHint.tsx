"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

/** Tells guests there is more below, and goes away once they start scrolling. */
export default function ScrollHint({ targetId }: { targetId: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 60) setScrolled(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {!scrolled && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 1.5, duration: 0.6 } }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          className="fixed inset-x-0 bottom-0 z-[90] flex justify-center pt-16 pb-7 [@media(max-height:720px)]:pt-6 bg-gradient-to-t from-[#2B0610] via-[#2B0610]/70 to-transparent pointer-events-none"
        >
          <motion.button
            type="button"
            onClick={() =>
              document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" })
            }
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
            className="flex flex-col items-center cursor-pointer pointer-events-auto"
          >
            <span className="px-6 py-3 rounded-full bg-gradient-to-b from-[#F6E3B4] to-[#C9A24F] border-2 border-[#FBF1DC] text-[#3D0814] font-title font-bold text-[13px] tracking-[0.1em] uppercase whitespace-nowrap shadow-[0_0_24px_rgba(232,207,154,0.55)]">
              Scroll for more
            </span>
            <ChevronDown size={34} strokeWidth={3} className="text-[#E8CF9A] mt-1 [@media(max-height:720px)]:hidden" aria-hidden="true" />
            <ChevronDown size={34} strokeWidth={3} className="text-[#E8CF9A] opacity-60 -mt-5 [@media(max-height:720px)]:hidden" aria-hidden="true" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
