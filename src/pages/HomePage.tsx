import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Clock,
  Globe2,
  Layers,
  Pause,
  Play,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  IncursionBackdrop,
  type IncursionSceneMode,
} from "../components/IncursionBackdrop";
import { ParticleField } from "../components/ParticleField";
import { CountdownDisplay } from "../components/CountdownDisplay";
import { WhiteEarthFinale } from "../components/WhiteEarthFinale";
import { MusicPlayer } from "../components/MusicPlayer";
import {
  computeCountdownSnapshot,
  loadTemporal,
  type CountdownSnapshot,
} from "../utils/temporalCountdown";

type PreviewMode = "live" | "demo10" | "finale";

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
  const [sceneMode, setSceneMode] = useState<IncursionSceneMode>("hybrid");
  const [previewMode, setPreviewMode] = useState<PreviewMode>("live");
  const [demoRunId, setDemoRunId] = useState<number>(0);
  const [isMotionPaused, setIsMotionPaused] = useState<boolean>(false);
  const [snapshot, setSnapshot] = useState<CountdownSnapshot>(INITIAL_SNAPSHOT);
  const [temporalReady, setTemporalReady] = useState<boolean>(false);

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

      if (previewMode === "finale") {
        setSnapshot(computeCountdownSnapshot(TemporalApi, 0));
        return;
      }

      if (previewMode === "demo10") {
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
  }, [temporalReady, previewMode, demoRunId]);

  const handleSelectPreview = (mode: PreviewMode) => {
    if (mode === "demo10") {
      setDemoRunId((id) => id + 1);
    }
    setPreviewMode(mode);
  };

  const isFinale = snapshot.isComplete;

  return (
    <main
      data-motion-paused={isMotionPaused ? "true" : "false"}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#020305] text-white"
    >
      {/* Top-right / Top tactical HUD controls (Scene switcher, Preview simulation, Pause Motion) */}


      {/* Ambient Atmospheric Particle Field (tsParticles v4) */}
      <ParticleField
        mode={isFinale ? "finale" : "incursion"}
        isFinalCountdown={snapshot.isFinalCountdown}
        isPaused={isMotionPaused}
      />

      {/* Primary Stage Transition: Countdown Incursion -> 2027 White Earth Finale */}
      <AnimatePresence mode="wait">
        {isFinale ? (
          <WhiteEarthFinale key="white-earth-finale" isPaused={isMotionPaused} />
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
              sceneMode={sceneMode}
              proximity={snapshot.proximity}
              isFinalCountdown={snapshot.isFinalCountdown}
              isPaused={isMotionPaused}
            />
            <CountdownDisplay snapshot={snapshot} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Audio Soundtrack Player (Deadmau5 - Strobe) */}
      <MusicPlayer isFinale={isFinale} />
    </main>
  );
}
