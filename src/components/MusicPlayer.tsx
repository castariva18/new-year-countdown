import React, { useCallback, useImperativeHandle, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Square, Volume2 } from "lucide-react";

export interface MusicPlayerHandle {
  /** Must be called synchronously inside a user click/tap handler for iOS Safari & Chrome unlock. */
  playFromUserGesture: () => void;
}

interface MusicPlayerProps {
  ref?: React.Ref<MusicPlayerHandle>;
  isFinale: boolean;
  visible?: boolean;
}

const AUDIO_SRC = "/The%20End%20Of%20The%20World.mp3";

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  ref,
  isFinale,
  visible = true,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const startPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    } else {
      setIsPlaying(true);
    }
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      playFromUserGesture: startPlayback,
    }),
    [startPlayback]
  );

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      startPlayback();
    }
  };

  return (
    <>
      {/* Keep audio element mounted immediately so preload="auto" buffers before user clicks Enter */}
      <audio ref={audioRef} loop preload="auto" playsInline>
        <source src={AUDIO_SRC} type="audio/mpeg" />
      </audio>

      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className={`fixed right-4 bottom-14 z-30 flex items-center gap-3 rounded-full border px-2.5 py-2 pr-4 backdrop-blur-xl transition-colors duration-500 sm:right-6 sm:bottom-14 ${
              isFinale
                ? "border-[#f5d061]/35 bg-black/65 shadow-[0_0_24px_rgba(212,162,52,0.2)]"
                : "border-emerald-400/30 bg-black/60 shadow-[0_0_24px_rgba(16,185,129,0.18)]"
            }`}
          >
            <button
              type="button"
              onClick={handleToggle}
              aria-label={
                isPlaying
                  ? "Stop The End Of The World"
                  : "Play The End Of The World"
              }
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                isFinale
                  ? "border-[#f5d061]/50 bg-[#f5d061]/15 text-[#f7d774]"
                  : "border-emerald-400/45 bg-emerald-500/15 text-emerald-300"
              }`}
            >
              {isPlaying ? (
                <Square className="h-3.5 w-3.5 fill-current" />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              )}
            </button>

            <div className="min-w-0 text-left">
              <div className="flex items-center gap-1.5">
                <p className="max-w-[165px] truncate font-sans text-xs font-semibold tracking-wide text-white">
                  The End Of The World
                </p>
                {isPlaying ? (
                  <span
                    aria-hidden="true"
                    className="inline-flex h-3 items-end gap-[2px]"
                  >
                    <span
                      className={`animate-eq-1 h-full w-[2px] origin-bottom rounded-full ${
                        isFinale ? "bg-[#f5d061]" : "bg-emerald-400"
                      }`}
                    />
                    <span
                      className={`animate-eq-2 h-full w-[2px] origin-bottom rounded-full ${
                        isFinale ? "bg-[#f5d061]" : "bg-emerald-400"
                      }`}
                    />
                    <span
                      className={`animate-eq-3 h-full w-[2px] origin-bottom rounded-full ${
                        isFinale ? "bg-[#f5d061]" : "bg-emerald-400"
                      }`}
                    />
                  </span>
                ) : (
                  <Volume2
                    className="h-3 w-3 text-zinc-500"
                    aria-hidden="true"
                  />
                )}
              </div>
              <p className="font-tech text-[10px] tracking-[0.16em] text-zinc-400 uppercase">
                {isPlaying ? "Now Playing" : "Soundtrack"}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
