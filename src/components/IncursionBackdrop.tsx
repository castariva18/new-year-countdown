import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { LottieLight, type LottieHandle } from "lottie-react";
import { incursionPortalLottie } from "../assets/lottie/incursionPortal";

export type IncursionSceneMode = "hybrid" | "earths" | "cities";

interface IncursionBackdropProps {
  sceneMode: IncursionSceneMode;
  /** 0 (far) to 1 (imminent collision at 00:00:00) */
  proximity: number;
  isFinalCountdown: boolean;
  isPaused: boolean;
}

export const IncursionBackdrop: React.FC<IncursionBackdropProps> = ({
  sceneMode,
  proximity,
  isFinalCountdown,
  isPaused,
}) => {
  const lottieRef = useRef<LottieHandle>(null);

  useEffect(() => {
    const inst = lottieRef.current;
    if (!inst) return;
    if (isPaused) {
      inst.pause();
    } else {
      inst.setSpeed(isFinalCountdown ? 1.85 : 0.75);
      inst.play();
    }
  }, [isPaused, isFinalCountdown]);

  const showEarths = sceneMode === "hybrid" || sceneMode === "earths";
  const showCities = sceneMode === "hybrid" || sceneMode === "cities";

  // Smooth convergence kinematics driven by proximity (0 -> 1)
  const earthTravelPercent = proximity * (sceneMode === "earths" ? 26 : 16);
  const cityShiftVh = proximity * (sceneMode === "cities" ? 13 : 6.5);
  const riftIntensity = 0.45 + proximity * 0.55;

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden bg-[#020305]"
      aria-hidden="true"
    >
      {/* Deep multiverse nebula glow: Doom Emerald (left/bottom) vs Incursion Crimson (right/top) */}
      <div
        className="animate-aurora-drift absolute inset-0 transition-opacity duration-1000"
        style={{
          background: `
            radial-gradient(ellipse 65% 50% at 18% 80%, rgba(16, 185, 129, ${0.14 + proximity * 0.14}), transparent 68%),
            radial-gradient(ellipse 65% 50% at 84% 20%, rgba(220, 38, 38, ${0.18 + proximity * 0.2}), transparent 68%),
            radial-gradient(ellipse 90% 35% at 50% 50%, rgba(185, 28, 28, ${0.08 + proximity * 0.16}), transparent 65%)
          `,
        }}
      />

      {/* Subtle deep-space starfield grain */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage: `
            radial-gradient(1px 1px at 14% 22%, rgba(255,255,255,0.75), transparent),
            radial-gradient(1px 1px at 78% 15%, rgba(255,255,255,0.6), transparent),
            radial-gradient(1.5px 1.5px at 42% 31%, rgba(167,243,208,0.7), transparent),
            radial-gradient(1px 1px at 66% 74%, rgba(254,202,202,0.65), transparent),
            radial-gradient(1.5px 1.5px at 26% 64%, rgba(255,255,255,0.55), transparent),
            radial-gradient(1px 1px at 88% 58%, rgba(255,255,255,0.65), transparent),
            radial-gradient(1px 1px at 51% 86%, rgba(255,255,255,0.5), transparent)
          `,
        }}
      />

      {/* ================================================================= */}
      {/* MIRRORED COLLIDING CITYSCAPES (Top upside-down + Bottom upright)  */}
      {/* ================================================================= */}
      {showCities && (
        <>
          {/* Upper Inverted Universe Skyline (Descending from above) */}
          <motion.div
            className="absolute inset-x-0 top-0 z-[2] flex justify-center overflow-hidden"
            animate={{
              y: `${cityShiftVh}vh`,
              scale: 1 + proximity * 0.05,
            }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              height: sceneMode === "cities" ? "52vh" : "34vh",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 100%)",
            }}
          >
            <img
              src="/assets/cityscape-incursion.jpg"
              alt=""
              className="h-full w-full object-cover object-bottom mix-blend-screen opacity-90"
              style={{
                transform: "scaleY(-1) scaleX(-1)",
                filter:
                  "hue-rotate(-8deg) contrast(1.12) saturate(1.2) brightness(0.95)",
              }}
            />
          </motion.div>

          {/* Lower Earth-616 Skyline (Rising from below) */}
          <motion.div
            className="absolute inset-x-0 bottom-0 z-[2] flex justify-center overflow-hidden"
            animate={{
              y: `${-cityShiftVh}vh`,
              scale: 1 + proximity * 0.05,
            }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              height: sceneMode === "cities" ? "52vh" : "34vh",
              maskImage:
                "linear-gradient(to top, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 100%)",
              WebkitMaskImage:
                "linear-gradient(to top, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 100%)",
            }}
          >
            <img
              src="/assets/cityscape-incursion.jpg"
              alt=""
              className="h-full w-full object-cover object-bottom mix-blend-screen opacity-90"
              style={{
                filter: "contrast(1.1) saturate(1.15) brightness(0.92)",
              }}
            />
          </motion.div>
        </>
      )}

      {/* ================================================================= */}
      {/* COLLIDING TWIN EARTHS (Earth-616 vs Incursion Earth)              */}
      {/* ================================================================= */}
      {showEarths && (
        <div className="absolute inset-0 z-[3] overflow-hidden">
          {/* Earth-616 (Bottom-Left approaching Center) */}
          <motion.div
            className="absolute"
            style={{
              width:
                sceneMode === "earths"
                  ? "clamp(290px, 52vmin, 660px)"
                  : "clamp(220px, 40vmin, 500px)",
              height:
                sceneMode === "earths"
                  ? "clamp(290px, 52vmin, 660px)"
                  : "clamp(220px, 40vmin, 500px)",
              left: sceneMode === "earths" ? "-4vw" : "-6vw",
              bottom: sceneMode === "earths" ? "-6vh" : "4vh",
            }}
            animate={{
              x: `${earthTravelPercent}vw`,
              y: `${-earthTravelPercent * 0.55}vh`,
              scale: 1 + proximity * 0.14,
            }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative h-full w-full animate-gentle-float">
              {/* Emerald-cyan atmospheric halo */}
              <div
                className="absolute inset-[14%] rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(16,185,129,0.28) 0%, rgba(56,189,248,0.16) 50%, transparent 75%)",
                }}
              />
              <img
                src="/assets/earth-616.jpg"
                alt=""
                className="animate-orbit-cw h-full w-full rounded-full object-contain mix-blend-screen"
                style={{
                  filter: "contrast(1.08) saturate(1.12)",
                }}
              />
            </div>
          </motion.div>

          {/* Alternate Incursion Earth (Top-Right approaching Center) */}
          <motion.div
            className="absolute"
            style={{
              width:
                sceneMode === "earths"
                  ? "clamp(290px, 52vmin, 660px)"
                  : "clamp(220px, 40vmin, 500px)",
              height:
                sceneMode === "earths"
                  ? "clamp(290px, 52vmin, 660px)"
                  : "clamp(220px, 40vmin, 500px)",
              right: sceneMode === "earths" ? "-4vw" : "-6vw",
              top: sceneMode === "earths" ? "-6vh" : "4vh",
            }}
            animate={{
              x: `${-earthTravelPercent}vw`,
              y: `${earthTravelPercent * 0.55}vh`,
              scale: 1 + proximity * 0.14,
            }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative h-full w-full animate-gentle-float">
              {/* Apocalyptic crimson-emerald incursion halo */}
              <div
                className="absolute inset-[12%] rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(239,68,68,0.38) 0%, rgba(16,185,129,0.18) 55%, transparent 75%)",
                }}
              />
              <img
                src="/assets/earth-incursion.jpg"
                alt=""
                className="animate-orbit-ccw h-full w-full rounded-full object-contain mix-blend-screen"
                style={{
                  filter: isFinalCountdown
                    ? "contrast(1.18) saturate(1.3) brightness(1.08)"
                    : "contrast(1.12) saturate(1.18)",
                }}
              />
            </div>
          </motion.div>
        </div>
      )}

      {/* ================================================================= */}
      {/* MULTIVERSE INCURSION RIFT & LOTTIE QUANTUM SINGULARITY            */}
      {/* ================================================================= */}
      {/* Horizontal / Diagonal plasma horizon tear between colliding realities */}
      <div className="absolute inset-0 z-[4] flex items-center justify-center">
        <div
          className="animate-rift-breathe h-[2px] w-[115vw] transition-all duration-700"
          style={{
            transform:
              sceneMode === "earths" ? "rotate(-26deg)" : "rotate(0deg)",
            background:
              "linear-gradient(90deg, transparent 0%, rgba(16,185,129,0.75) 22%, rgba(255,255,255,0.95) 50%, rgba(239,68,68,0.85) 78%, transparent 100%)",
            boxShadow: `0 0 ${24 + proximity * 45}px rgba(239, 68, 68, ${riftIntensity}), 0 0 ${40 + proximity * 60}px rgba(16, 185, 129, ${riftIntensity * 0.8})`,
            opacity: isFinalCountdown ? 0.95 : 0.55 + proximity * 0.3,
          }}
        />
      </div>

      {/* Central Lottie Quantum Incursion Rings */}
      <motion.div
        className="absolute inset-0 z-[4] flex items-center justify-center"
        animate={{
          scale: isFinalCountdown ? 1.15 : 0.96 + proximity * 0.14,
          opacity: isFinalCountdown ? 0.88 : 0.52 + proximity * 0.25,
        }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <div className="h-[min(78vmin,640px)] w-[min(78vmin,640px)]">
          <LottieLight
            lottieRef={lottieRef}
            src={incursionPortalLottie}
            loop
            autoplay={!isPaused}
            speed={isFinalCountdown ? 1.85 : 0.75}
            className="h-full w-full"
          />
        </div>
      </motion.div>

      {/* Subtle radial vignette to frame content and preserve crisp text legibility */}
      <div
        className="absolute inset-0 z-[5]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(2,3,5,0.22) 0%, rgba(2,3,5,0.52) 65%, rgba(2,3,5,0.84) 100%)",
        }}
      />
    </div>
  );
};
