import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { CountdownSnapshot } from "../utils/temporalCountdown";

interface CountdownDisplayProps {
  snapshot: CountdownSnapshot;
}

const pad2 = (n: number) => String(Math.max(0, n)).padStart(2, "0");

interface UnitCardProps {
  value: string;
  label: string;
  accent: "emerald" | "crimson";
  isFinalCountdown: boolean;
}

const TimeUnitCard: React.FC<UnitCardProps> = ({
  value,
  label,
  accent,
  isFinalCountdown,
}) => {
  const isCrimson = accent === "crimson" || isFinalCountdown;

  return (
    <motion.div
      layout
      className={`group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border px-3 py-3.5 backdrop-blur-xl transition-colors duration-500 sm:px-6 sm:py-5 md:min-w-[138px] md:px-7 md:py-6 ${isCrimson
        ? "border-red-500/45 bg-black/55 shadow-[0_0_35px_rgba(220,38,38,0.26),inset_0_1px_0_rgba(255,255,255,0.12)]"
        : "border-emerald-400/30 bg-black/50 shadow-[0_0_30px_rgba(16,185,129,0.16),inset_0_1px_0_rgba(255,255,255,0.1)]"
        }`}
    >
      {/* Top tactical hairline highlight */}
      <div
        className={`absolute inset-x-4 top-0 h-[1.5px] ${isCrimson
          ? "bg-gradient-to-r from-transparent via-red-400/80 to-transparent"
          : "bg-gradient-to-r from-transparent via-emerald-400/75 to-transparent"
          }`}
      />

      {/* Animated rolling digit */}
      <div className="relative flex h-12 items-center justify-center overflow-hidden sm:h-16 md:h-20">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 24, opacity: 0, filter: "blur(4px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: -24, opacity: 0, filter: "blur(4px)" }}
            transition={{
              type: "spring",
              stiffness: 340,
              damping: 28,
              mass: 0.7,
            }}
            className={`font-tech text-4xl font-bold tracking-wider tabular-nums sm:text-5xl md:text-6xl ${isCrimson
              ? "text-red-100 drop-shadow-[0_0_16px_rgba(248,113,113,0.75)]"
              : "text-white drop-shadow-[0_0_14px_rgba(52,211,153,0.5)]"
              }`}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>

      <span className="mt-1.5 font-tech text-[10px] font-semibold tracking-[0.28em] text-zinc-400 uppercase sm:text-xs">
        {label}
      </span>
    </motion.div>
  );
};

export const CountdownDisplay: React.FC<CountdownDisplayProps> = ({
  snapshot,
}) => {
  const { days, hours, minutes, seconds, isFinalCountdown, isoDuration, accessibleDuration } =
    snapshot;

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, filter: "blur(10px)" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex flex-col items-center px-4 text-center"
    >
      {/* Multiverse Incursion Telemetry Badge */}
      <div
        className={`mb-5 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 backdrop-blur-md transition-colors duration-500 ${isFinalCountdown
          ? "border-red-500/60 bg-red-950/50 text-red-200 shadow-[0_0_24px_rgba(220,38,38,0.45)]"
          : "border-emerald-500/35 bg-black/50 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
          }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${isFinalCountdown
            ? "bg-red-400 shadow-[0_0_10px_#f87171]"
            : "bg-emerald-400 shadow-[0_0_10px_#34d399]"
            }`}
        />
        <span className="font-tech text-[10px] font-semibold tracking-[0.26em] uppercase sm:text-xs">
          {isFinalCountdown
            ? "CRITICAL WARNING // INCURSION IMMINENT"
            : "EARTH-616 × EARTH-838 // INCURSION EVENT"}
        </span>
      </div>

      {/* Main Cinematic Heading */}
      <h1 className="font-display text-3xl font-bold tracking-[0.18em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] sm:text-5xl md:text-6xl">
        <span className="bg-gradient-to-b from-white via-zinc-100 to-emerald-200/90 bg-clip-text text-transparent">
          New Year Countdown
        </span>
      </h1>



      {/* Countdown Clock Grid */}
      <time
        dateTime={isoDuration}
        aria-label={`Time remaining until 2027: ${accessibleDuration}`}
        className="mt-8 grid grid-cols-4 items-center gap-2.5 sm:mt-10 sm:gap-4 md:gap-5"
      >
        <TimeUnitCard
          value={pad2(days)}
          label="Days"
          accent="emerald"
          isFinalCountdown={isFinalCountdown}
        />
        <TimeUnitCard
          value={pad2(hours)}
          label="Hours"
          accent="emerald"
          isFinalCountdown={isFinalCountdown}
        />
        <TimeUnitCard
          value={pad2(minutes)}
          label="Minutes"
          accent="emerald"
          isFinalCountdown={isFinalCountdown}
        />
        <TimeUnitCard
          value={pad2(seconds)}
          label="Seconds"
          accent="crimson"
          isFinalCountdown={isFinalCountdown}
        />
      </time>

      {/* Convergence Stability Bar */}
      <div className="mt-7 w-full max-w-md sm:mt-8">
        <div className="mb-1.5 flex items-center justify-between font-tech text-[10px] tracking-[0.22em] text-zinc-400 uppercase">
          <span>Dimensional Barrier</span>
          <span className={isFinalCountdown ? "text-red-400" : "text-emerald-300"}>
            {Math.round(snapshot.proximity * 100)}% Convergence
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10 backdrop-blur-sm">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: isFinalCountdown
                ? "linear-gradient(90deg, #10b981 0%, #f59e0b 45%, #ef4444 100%)"
                : "linear-gradient(90deg, #10b981 0%, #34d399 45%, #dc2626 100%)",
            }}
            animate={{ width: `${Math.max(8, snapshot.proximity * 100)}%` }}
            transition={{ duration: 0.85, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
};
