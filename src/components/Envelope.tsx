"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";

interface EnvelopeProps {
  onOpen: () => void;
  guestName?: string;
}

type Phase = "intro" | "waiting" | "opening";

export default function Envelope({ onOpen, guestName }: EnvelopeProps) {
  const [phase, setPhase] = useState<Phase>("intro");
  const openVideoRef = useRef<HTMLVideoElement>(null);

  const openEnvelope = () => {
    if (phase === "waiting") {
      setPhase("opening");
      if (openVideoRef.current) {
        openVideoRef.current.play().catch((err) => {
          console.error("Video play failed:", err);
          // Fallback just in case video fails to play
          onOpen();
        });
      }
    }
  };

  const handleVideoEnded = () => {
    onOpen();
  };

  return (
    <motion.div
      // We use onPanEnd to detect a swipe without physically moving the container
      onPanEnd={(e, info) => {
        if (info.offset.y < -50) {
          openEnvelope();
        }
      }}
      onClick={openEnvelope}
      className="min-h-screen flex flex-col items-center justify-center bg-[#3D0814] select-none relative overflow-hidden touch-none"
    >
      <div className="w-full h-full absolute inset-0 flex items-center justify-center max-w-[430px] mx-auto">
        
        {/* Intro Video */}
        <video
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${phase === "intro" ? "opacity-100 z-20" : "opacity-0 z-0"}`}
          src="/bg-intro.mp4"
          autoPlay
          playsInline
          muted
          onEnded={() => setPhase("waiting")}
        />

        {/* Envelope Open Video */}
        <video
          ref={openVideoRef}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${phase !== "intro" ? "opacity-100 z-10" : "opacity-0 z-0"}`}
          src="/bg-open.mp4"
          playsInline
          muted
          onEnded={handleVideoEnded}
          preload="auto"
        />



        {/* Swipe up prompt overlay */}
        <AnimatePresence>
          {phase === "waiting" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute inset-x-0 bottom-0 z-30 flex justify-center pt-32 pb-24 bg-gradient-to-t from-[#2B0610] via-[#2B0610]/75 to-transparent"
            >
              {/* The click bubbles to the container, so tapping anywhere works too */}
              <motion.button
                type="button"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="flex flex-col items-center cursor-pointer"
              >
                <ChevronUp
                  size={44}
                  strokeWidth={3}
                  className="text-[#E8CF9A] -mb-7 opacity-60"
                  aria-hidden="true"
                />
                <ChevronUp
                  size={44}
                  strokeWidth={3}
                  className="text-[#E8CF9A] mb-1"
                  aria-hidden="true"
                />
                <span className="px-9 py-4 rounded-full bg-gradient-to-b from-[#F6E3B4] to-[#C9A24F] border-2 border-[#FBF1DC] text-[#3D0814] font-title font-bold text-[16px] tracking-[0.12em] uppercase shadow-[0_0_30px_rgba(232,207,154,0.6)]">
                  Swipe up to open
                </span>
                <span className="font-body text-[17px] font-semibold mt-3 text-[#FBF1DC]">
                  or tap anywhere
                </span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}