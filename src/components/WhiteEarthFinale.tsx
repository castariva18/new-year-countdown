import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { LottieLight, type LottieHandle } from "lottie-react";
import { goldenHaloLottie } from "../assets/lottie/goldenHalo";

interface WhiteEarthFinaleProps {
  isPaused: boolean;
}

export const WhiteEarthFinale: React.FC<WhiteEarthFinaleProps> = ({
  isPaused,
}) => {
  const lottieRef = useRef<LottieHandle>(null);

  useEffect(() => {
    const inst = lottieRef.current;
    if (!inst) return;
    if (isPaused) {
      inst.pause();
    } else {
      inst.setSpeed(0.55);
      inst.play();
    }
  }, [isPaused]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Welcome to 2027 — Another Doomsday"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#020305] px-4 py-16 text-center"
    >
      {/* Single majestic white-gold singularity bloom upon arrival (smooth, non-strobing) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.92 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 2.1, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed inset-0 z-40"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #ffffff 0%, #fef3c7 38%, rgba(2,3,5,0.95) 85%)",
        }}
      />

      {/* Celestial deep-space white & gold ambient corona */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background: `
            radial-gradient(circle at 50% 50%, rgba(255, 250, 235, 0.16) 0%, rgba(212, 162, 52, 0.08) 36%, rgba(2, 3, 5, 0.98) 72%)
          `,
        }}
      />

      {/* Rotating Lottie Golden Celestial Halo behind the White Earth */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.82 }}
        animate={{ opacity: 0.78, scale: 1 }}
        transition={{ duration: 1.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-0 z-[2] flex items-center justify-center"
      >
        <div className="h-[min(86vmin,760px)] w-[min(86vmin,760px)]">
          <LottieLight
            lottieRef={lottieRef}
            src={goldenHaloLottie}
            loop
            autoplay={!isPaused}
            speed={0.55}
            className="h-full w-full"
          />
        </div>
      </motion.div>

      {/* Radiant Pure White Earth Centerpiece */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.76 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed inset-0 z-[3] flex items-center justify-center"
      >
        <div className="animate-gentle-float relative h-[min(78vmin,670px)] w-[min(78vmin,670px)]">
          {/* Soft white & celestial gold atmospheric bloom */}
          <div
            className="absolute inset-[13%] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.42) 0%, rgba(247,215,116,0.22) 55%, transparent 78%)",
            }}
          />
          <img
            src="/assets/white-earth-2027.jpg"
            alt="Luminous White Earth after the 2027 Incursion"
            className="h-full w-full rounded-full object-contain mix-blend-screen"
            style={{
              filter:
                "brightness(1.06) contrast(1.05) drop-shadow(0 0 42px rgba(255,255,255,0.38))",
            }}
          />
        </div>
      </motion.div>

      {/* Soft dark radial scrim behind typography so the metallic gold stands out razor-sharp over the bright White Earth */}
      <div
        className="relative z-20 flex flex-col items-center justify-center px-6 py-8 sm:px-12 sm:py-10"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(2,3,5,0.68) 0%, rgba(2,3,5,0.36) 55%, transparent 82%)",
        }}
      >
        {/* Subtle Gold Ornament Top Rule */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 h-[1px] w-28 bg-gradient-to-r from-transparent via-[#f5d061] to-transparent sm:w-44"
        />

        {/* Primary Gold Headline: WELCOME TO 2027 */}
        <motion.h1
          initial={{ opacity: 0, y: 24, letterSpacing: "0.34em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.18em" }}
          transition={{ duration: 1.35, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-gold-metallic font-display text-4xl font-black tracking-[0.18em] uppercase sm:text-6xl md:text-7xl lg:text-8xl"
        >
          WELCOME TO 2027
        </motion.h1>

        {/* Secondary Smaller Gold Subtitle: ANOTHER DOOMSDAY */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.25, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-gold-sub mt-3.5 font-display text-sm font-semibold tracking-[0.42em] uppercase sm:mt-4 sm:text-lg md:text-xl lg:text-2xl"
        >
          ANOTHER DOOMSDAY
        </motion.p>

        {/* Subtle Gold Ornament Bottom Rule */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#d4a234]/85 to-transparent sm:w-32"
        />
      </div>
    </motion.section>
  );
};
