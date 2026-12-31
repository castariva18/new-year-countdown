import React from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";

interface IncursionIntroGateProps {
  onEnter: () => void;
}

export const IncursionIntroGate: React.FC<IncursionIntroGateProps> = ({
  onEnter,
}) => {
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Enter Incursion Experience"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.08,
        filter: "blur(12px)",
      }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#020305]/92 px-6 text-center backdrop-blur-xl"
    >
      {/* Subtle Doom-emerald & crimson ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 25% 75%, rgba(16, 185, 129, 0.16), transparent 55%),
            radial-gradient(circle at 75% 25%, rgba(220, 38, 38, 0.18), transparent 55%)
          `,
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex max-w-xl flex-col items-center"
      >
        {/* Alert pill */}
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/35 bg-black/60 px-4 py-1.5 backdrop-blur-md">
          <span className="font-tech text-[10px] font-semibold tracking-[0.28em] text-emerald-300 uppercase sm:text-xs">
            2027 INCURSION
          </span>
        </div>

        {/* Title */}
        <h1 className="font-display text-3xl font-black tracking-[0.2em] text-white sm:text-5xl md:text-6xl">
          <span className="bg-gradient-to-b from-white via-zinc-100 to-emerald-200/90 bg-clip-text text-transparent">
            DOOMSDAY
          </span>
        </h1>

        {/* Divider */}
        <div className="my-5 h-[1px] w-32 bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent" />

        <p className="max-w-md font-sans text-xs leading-relaxed tracking-[0.18em] text-zinc-300 uppercase sm:text-sm">
          Worlds are about to collide.
          <br />
          <span className="text-zinc-400">
            Turn on audio for the full experience.
          </span>
        </p>

        {/* Primary CTA Button — synchronously triggers audio.play() */}
        <motion.button
          type="button"
          onClick={onEnter}
          autoFocus
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="group relative mt-9 inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-emerald-400/60 bg-emerald-500/15 px-8 py-4 font-tech text-xs font-bold tracking-[0.3em] text-white uppercase shadow-[0_0_35px_rgba(16,185,129,0.28),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-md transition-colors duration-300 hover:border-emerald-300 hover:bg-emerald-500/25 hover:shadow-[0_0_48px_rgba(16,185,129,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 sm:px-10 sm:py-4 sm:text-sm"
        >
          <Volume2
            className="h-4 w-4 text-emerald-300 transition-transform duration-300 group-hover:scale-110"
            aria-hidden="true"
          />
          <span>ENTER INCURSION</span>
        </motion.button>


      </motion.div>
    </motion.div>
  );
};
