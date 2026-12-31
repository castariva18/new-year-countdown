import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  IncursionBackdrop,
  type IncursionSceneMode,
} from "../components/IncursionBackdrop";
import { ParticleField } from "../components/ParticleField";
import { CountdownDisplay } from "../components/CountdownDisplay";
import { WhiteEarthFinale } from "../components/WhiteEarthFinale";
import {
  MusicPlayer,
  type MusicPlayerHandle,
} from "../components/MusicPlayer";
import { IncursionIntroGate } from "../components/IncursionIntroGate";
import {
  computeCountdownSnapshot,
  loadTemporal,
  type CountdownSnapshot,
} from "../utils/temporalCountdown";

type PreviewMode = "live" | "demo10" | "finale";

const SCENE_MODE: IncursionSceneMode = "hybrid";
const PREVIEW_MODE: PreviewMode = "live";
const IS_MOTION_PAUSED = false;

const INITIAL_SNAPSHOT: CountdownSnapshot = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  totalSeconds: 1,
  isComplete: false,
  isFinalCountdown: false,
  proximity: 0.3,
  isoDuration: "PT1S",
  accessibleDuration: "Loading countdown",
  timeZone: "UTC",
};

export default function HomePage() {
  const [hasEntered, setHasEntered] = useState<boolean>(false);
  const [snapshot, setSnapshot] = useState<CountdownSnapshot>(INITIAL_SNAPSHOT);
  const [temporalReady, setTemporalReady] = useState<boolean>(false);
  const musicPlayerRef = useRef<MusicPlayerHandle>(null);

  // Load native Temporal API or temporal-polyfill dynamically once on mount
  useEffect(() => {
    let active = true;
    loadTemporal().then(() => {
      if (active) setTemporalReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Tick countdown using Temporal API
  useEffect(() => {
    if (!temporalReady) return;

    let mounted = true;
    let intervalId: number | undefined;

    loadTemporal().then((TemporalApi) => {
      if (!mounted) return;

      if (PREVIEW_MODE === "finale") {
        setSnapshot(computeCountdownSnapshot(TemporalApi, 0));
        return;
      }

      if (PREVIEW_MODE === "demo10") {
        let remaining = 10;
        setSnapshot(computeCountdownSnapshot(TemporalApi, remaining));
        intervalId = window.setInterval(() => {
          remaining = Math.max(0, remaining - 1);
          setSnapshot(computeCountdownSnapshot(TemporalApi, remaining));
          if (remaining <= 0 && intervalId !== undefined) {
            window.clearInterval(intervalId);
          }
        }, 1000);
        return;
      }

      const tickLive = () => {
        const next = computeCountdownSnapshot(TemporalApi, null);
        setSnapshot(next);
        if (next.isComplete && intervalId !== undefined) {
          window.clearInterval(intervalId);
        }
      };

      tickLive();
      intervalId = window.setInterval(tickLive, 1000);
    });

    return () => {
      mounted = false;
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [temporalReady]);

  const handleEnterIncursion = () => {
    // Trigger audio synchronously within the user click gesture for 100% browser/mobile support
    musicPlayerRef.current?.playFromUserGesture();
    setHasEntered(true);
  };

  const isFinale = snapshot.isComplete;

  return (
    <main
      data-motion-paused={IS_MOTION_PAUSED ? "true" : "false"}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#020305] text-white"
    >
      {/* Fullscreen Cinematic Intro Gate — unlocks audio 100% on click/tap */}
      <AnimatePresence>
        {!hasEntered && <IncursionIntroGate onEnter={handleEnterIncursion} />}
      </AnimatePresence>

      {/* Ambient Atmospheric Particle Field (tsParticles v4) */}
      <ParticleField
        mode={isFinale ? "finale" : "incursion"}
        isFinalCountdown={snapshot.isFinalCountdown}
        isPaused={IS_MOTION_PAUSED}
      />

      {/* Primary Stage Transition: Countdown Incursion -> 2027 White Earth Finale */}
      <AnimatePresence mode="wait">
        {isFinale ? (
          <WhiteEarthFinale
            key="white-earth-finale"
            isPaused={IS_MOTION_PAUSED}
          />
        ) : (
          <motion.div
            key="incursion-countdown-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.06, filter: "brightness(1.8)" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex min-h-screen w-full items-center justify-center"
          >
            <IncursionBackdrop
              sceneMode={SCENE_MODE}
              proximity={snapshot.proximity}
              isFinalCountdown={snapshot.isFinalCountdown}
              isPaused={IS_MOTION_PAUSED}
            />
            <CountdownDisplay snapshot={snapshot} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Audio Soundtrack Player (The End Of The World) */}
      <MusicPlayer
        ref={musicPlayerRef}
        isFinale={isFinale}
        visible={hasEntered}
      />
    </main>
  );
}
