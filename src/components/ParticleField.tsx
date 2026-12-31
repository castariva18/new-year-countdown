import React, { useMemo } from "react";
import { Particles } from "@tsparticles/react";
import type { ISourceOptions } from "@tsparticles/engine";

interface ParticleFieldProps {
  mode: "incursion" | "finale";
  isFinalCountdown: boolean;
  isPaused: boolean;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  mode,
  isFinalCountdown,
  isPaused,
}) => {

  const options: ISourceOptions = useMemo(() => {
    if (mode === "finale") {
      return {
        fullScreen: { enable: false },
        fpsLimit: 60,
        detectRetina: true,
        particles: {
          number: {
            value: 72,
            density: { enable: true, width: 1400, height: 900 },
          },
          color: {
            value: ["#fffbeb", "#f7d774", "#d4a234", "#ffffff"],
          },
          shape: { type: "circle" },
          opacity: {
            value: { min: 0.12, max: 0.78 },
            animation: {
              enable: !isPaused,
              speed: 0.45,
              sync: false,
            },
          },
          size: {
            value: { min: 0.8, max: 2.8 },
          },
          move: {
            enable: !isPaused,
            speed: { min: 0.12, max: 0.55 },
            direction: "top",
            random: true,
            straight: false,
            outModes: { default: "out" },
          },
        },
        interactivity: {
          events: {
            onHover: { enable: !isPaused, mode: "bubble" },
          },
          modes: {
            bubble: { distance: 120, size: 4, duration: 2, opacity: 0.9 },
          },
        },
      };
    }

    // Multiverse Incursion mode: embers, crimson sparks & Doom-emerald quantum particles
    return {
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      particles: {
        number: {
          value: isFinalCountdown ? 95 : 65,
          density: { enable: true, width: 1400, height: 900 },
        },
        color: {
          value: isFinalCountdown
            ? ["#ef4444", "#fb923c", "#10b981", "#fef08a", "#ffffff"]
            : ["#dc2626", "#f97316", "#10b981", "#34d399", "#fca5a5"],
        },
        shape: { type: "circle" },
        opacity: {
          value: { min: 0.15, max: 0.82 },
          animation: {
            enable: !isPaused,
            speed: isFinalCountdown ? 1.2 : 0.65,
            sync: false,
          },
        },
        size: {
          value: { min: 1, max: isFinalCountdown ? 3.5 : 2.8 },
        },
        links: {
          enable: true,
          distance: 115,
          color: "#10b981",
          opacity: isFinalCountdown ? 0.22 : 0.1,
          width: 0.8,
        },
        move: {
          enable: !isPaused,
          speed: isFinalCountdown
            ? { min: 1.2, max: 3.4 }
            : { min: 0.35, max: 1.35 },
          direction: "none",
          random: true,
          straight: false,
          outModes: { default: "out" },
        },
      },
      interactivity: {
        events: {
          onHover: { enable: !isPaused, mode: "grab" },
        },
        modes: {
          grab: { distance: 130, links: { opacity: 0.35 } },
        },
      },
    };
  }, [mode, isFinalCountdown, isPaused]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      <Particles
        id={`incursion-particles-${mode}`}
        options={options}
        className="h-full w-full"
      />
    </div>
  );
};
