import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Lock scroll while boot sequence plays
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const durationMs = 1900;
    const startTime = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const raw = Math.min(elapsed / durationMs, 1);
      // Smooth easeOutQuart progression
      const eased = 1 - Math.pow(1 - raw, 4);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (raw < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(() => {
            document.body.style.overflow = originalOverflow;
            onComplete();
          }, 700);
        }, 160);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      document.body.style.overflow = originalOverflow;
    };
  }, [onComplete]);

  // Map 0..100% -> 00:00:00:00 .. 00:00:01:24 (at 24fps)
  const totalFrames = Math.round((progress / 100) * 48); // 2s @ 24fps -> 01:24
  const seconds = Math.floor(totalFrames / 24);
  const frames = totalFrames % 24;
  const timecode = `00:00:${String(seconds).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;

  const statusLabel =
    progress < 42
      ? 'LOADING TIMELINE…'
      : progress < 88
        ? 'SYNCING KEYFRAMES…'
        : 'READY TO PLAY';

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#09090B] px-6 py-8 sm:px-12 sm:py-10"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-[#A1A1AA]">
            <span>YASH MUDGAL // STUDIO</span>
            <span className="tabular-nums text-[#D9F99D]">24 FPS • 4K</span>
          </div>

          {/* Centerpiece */}
          <div className="mx-auto w-full max-w-xl">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="font-mono text-xs tracking-[0.22em] text-[#A1A1AA]">
                {statusLabel}
              </span>
              <span className="font-mono text-xs tabular-nums tracking-[0.18em] text-[#F4F4F5]">
                {timecode}
              </span>
            </div>

            {/* Thin Electric Lime timeline progress bar */}
            <div className="relative h-[2px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-[#D9F99D] shadow-[0_0_16px_rgba(217,249,157,0.65)] transition-none"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-5 flex items-end justify-between">
              <div className="font-display text-6xl font-bold tracking-tighter text-[#F4F4F5] tabular-nums sm:text-8xl">
                {String(progress).padStart(2, '0')}
                <span className="text-[#D9F99D]">%</span>
              </div>
              <div className="hidden font-mono text-[11px] tracking-[0.18em] text-[#A1A1AA] sm:block">
                NEW DELHI / REMOTE
              </div>
            </div>
          </div>

          {/* Bottom metadata */}
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-[#A1A1AA]">
            <span>SEQ_01 // SHOWREEL_MASTER</span>
            <span>© 2026</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
