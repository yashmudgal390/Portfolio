import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Maximize2, X, Volume2, VolumeX } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import Heatwave from './Heatwave';
import { getOptimizedVideoUrl, getVideoPosterUrl } from '../utils/media';
import { lockPageScroll, unlockPageScroll } from '../utils/scrollLock';

interface HeroProps {
  ready: boolean;
  onModalChange?: (open: boolean) => void;
}

const WAVEFORM_BARS = [
  0.35, 0.72, 0.48, 0.9, 0.62, 0.85, 0.4, 0.95, 0.68, 0.52, 0.88, 0.42, 0.76,
  0.6, 0.92, 0.5, 0.78, 0.38, 0.84, 0.64,
];

export const Hero: React.FC<HeroProps> = ({ ready, onModalChange }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [theaterOpen, setTheaterOpen] = useState(false);
  const [theaterMuted, setTheaterMuted] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const heroPreviewUrl = useMemo(
    () => getOptimizedVideoUrl(SITE_CONFIG.showreel.previewMp4, 'hero'),
    []
  );
  const heroPosterUrl = useMemo(
    () => getVideoPosterUrl(SITE_CONFIG.showreel.previewMp4, 720),
    []
  );
  const fullReelOptimizedUrl = useMemo(
    () => getOptimizedVideoUrl(SITE_CONFIG.showreel.fullReelUrl, 'modal'),
    []
  );
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  // Release modal video decoder buffer immediately when closed
  useEffect(() => {
    if (theaterOpen) return;
    const modalVideo = modalVideoRef.current;
    if (modalVideo) {
      modalVideo.pause();
      modalVideo.removeAttribute('src');
      modalVideo.load();
    }
  }, [theaterOpen]);

  // Subtle live timecode counter for the preview card
  useEffect(() => {
    if (!isPlaying || theaterOpen) return;
    const interval = setInterval(() => {
      setElapsedSec((prev) => (prev + 1) % 60);
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, theaterOpen]);

  // Strict scroll lock + pause background preview when theater modal is open
  useEffect(() => {
    onModalChange?.(theaterOpen);
    if (!theaterOpen) {
      if (isPlaying && videoRef.current) {
        videoRef.current.play().catch(() => {});
      }
      return;
    }

    lockPageScroll();
    videoRef.current?.pause();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTheaterOpen(false);
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.removeEventListener('keydown', handleKey);
      unlockPageScroll();
    };
  }, [theaterOpen, isPlaying, onModalChange]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !isPlaying;
    setIsPlaying(next);
    if (videoRef.current) {
      if (next) videoRef.current.play().catch(() => {});
      else videoRef.current.pause();
    }
  };

  const formatTime = (sec: number) =>
    `00:${String(sec).padStart(2, '0')}:12`;

  return (
    <section
      id="reel"
      className="relative overflow-hidden"
    >
      {/* Ambient WebGL2 Heatwave Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px]"
      >
        <Heatwave
          colors={['#141224', '#3b2e6e', '#65a30d', '#a78bfa', '#d9f99d']}
          backgroundColor="transparent"
          source="top"
          spread={1.35}
          speed={0.65}
          fade={0.75}
          opacity={0.34}
          grain={0.18}
          dpr={1}
          mouseInteraction
          clickWave
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
      {/* Top Metadata Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-6 flex flex-wrap items-center justify-between gap-4"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A1A1AA] sm:text-xs">
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#D9F99D] align-middle" />
          {SITE_CONFIG.eyebrow}
        </p>
        <span className="font-mono text-[11px] tracking-[0.2em] text-[#A1A1AA]">
          00 / SHOWREEL
        </span>
      </motion.div>

      {/* Staggered Editorial Headline */}
      <h1 className="max-w-5xl font-display text-[clamp(2.45rem,6.4vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-[#F4F4F5]">
        {SITE_CONFIG.headlineLines.map((line, idx) => (
          <span key={line} className="block overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: '105%', opacity: 0 }}
              animate={ready ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
              transition={{
                duration: 0.78,
                delay: 0.1 + idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {idx === 2 ? (
                <>
                  that holds{' '}
                  <span className="text-[#D9F99D]">attention.</span>
                </>
              ) : (
                line
              )}
            </motion.span>
          </span>
        ))}
      </h1>

      {/* 16:9 Interactive Showreel Player Card */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => setTheaterOpen(true)}
        data-cursor="PLAY"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setTheaterOpen(true);
          }
        }}
        aria-label="Watch full showreel in theater mode"
        className="group relative mt-10 aspect-video w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121215]"
      >
        {/* Background Video or Studio Motion Canvas */}
        {heroPreviewUrl ? (
          <video
            ref={videoRef}
            src={heroPreviewUrl}
            poster={heroPosterUrl || undefined}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.02] transform-gpu"
          />
        ) : (
          <div className="relative h-full w-full overflow-hidden bg-[#0e0e12]">
            {/* Ambient animated studio gradients */}
            <motion.div
              animate={
                isPlaying
                  ? {
                      scale: [1, 1.08, 1],
                      rotate: [0, 3, 0],
                    }
                  : {}
              }
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 opacity-80"
              style={{
                background:
                  'radial-gradient(circle at 22% 30%, rgba(217,249,157,0.18), transparent 45%), radial-gradient(circle at 78% 72%, rgba(167,139,250,0.16), transparent 48%), radial-gradient(circle at 50% 50%, rgba(251,113,133,0.08), transparent 60%)',
              }}
            />

            {/* Subtle timeline grid & viewfinder reticle */}
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
                backgroundSize: '64px 64px',
              }}
            />

            {/* Centerpiece Reel Title & Kinetic Rings */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <div className="mb-4 flex items-center gap-2 rounded-full border border-white/10 bg-[#09090B]/70 px-3.5 py-1.5 backdrop-blur-md">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isPlaying ? 'bg-[#D9F99D] animate-pulse' : 'bg-[#A1A1AA]'
                  }`}
                />
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#F4F4F5]">
                  {isPlaying ? 'PREVIEW PLAYING' : 'PREVIEW PAUSED'}
                </span>
              </div>
              <p className="font-display text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-4xl md:text-5xl">
                {SITE_CONFIG.showreel.title}
              </p>
              <p className="mt-2 max-w-md font-mono text-[11px] tracking-[0.12em] text-[#A1A1AA]">
                PREMIERE PRO • AFTER EFFECTS 2026 • DAVINCI RESOLVE
              </p>
            </div>
          </div>
        )}

        {/* Top Overlay Badges (no backdrop-blur over video) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-6">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#09090B]/85 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#F4F4F5]">
            <span className="text-[#D9F99D]">REC</span>
            <span className="tabular-nums">{formatTime(elapsedSec)}</span>
          </div>

          <div className="rounded-full border border-white/10 bg-[#09090B]/85 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#D9F99D]">
            {SITE_CONFIG.showreel.specBadge}
          </div>
        </div>

        {/* Bottom Control Bar */}
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-4 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/70 to-transparent p-4 pt-12 sm:p-6">
          <div className="flex items-center gap-4">
            {/* Play/Pause Toggle */}
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause showreel preview' : 'Play showreel preview'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#121215]/90 text-[#F4F4F5] transition-colors hover:border-[#D9F99D] hover:text-[#D9F99D]"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-[1px]" />}
            </button>

            {/* Simulated Audio Waveform Bar */}
            <div
              aria-hidden="true"
              className="hidden h-8 items-center gap-[3px] sm:flex"
            >
              {WAVEFORM_BARS.map((height, i) => (
                <motion.span
                  key={i}
                  animate={
                    isPlaying
                      ? {
                          scaleY: [height, Math.min(1, height + 0.3), height * 0.6, height],
                        }
                      : { scaleY: 0.25 }
                  }
                  transition={{
                    duration: 0.8 + (i % 5) * 0.15,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="h-6 w-[2.5px] origin-center rounded-full bg-[#D9F99D]/80"
                />
              ))}
            </div>
          </div>

          {/* Watch Full Reel CTA */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setTheaterOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#D9F99D] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#09090B] transition-transform duration-200 hover:scale-[1.03] hover:bg-[#A3E635]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            WATCH FULL REEL ({SITE_CONFIG.showreel.duration})
          </button>
        </div>
      </motion.div>

      {/* Quick Stats Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {SITE_CONFIG.stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-white/[0.08] bg-[#121215]/80 px-4 py-3.5"
          >
            <div className="font-mono text-sm font-semibold tracking-tight text-[#F4F4F5] sm:text-base">
              {stat.value}
            </div>
            <div className="mt-1 font-mono text-[10px] tracking-[0.16em] text-[#A1A1AA]">
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Full-Screen Theater Lightbox Modal (portaled to document.body) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {theaterOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-8 overscroll-contain"
                onClick={() => setTheaterOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label="Full Showreel Theater"
              >
                <motion.div
                  initial={{ scale: 0.96, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121215] shadow-2xl will-change-transform transform-gpu overscroll-contain"
                >
                  {/* Modal Top Bar */}
                  <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#121215] px-5 py-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#D9F99D]" />
                      <span className="truncate font-mono text-xs tracking-[0.16em] text-[#F4F4F5]">
                        {SITE_CONFIG.showreel.title} — {SITE_CONFIG.showreel.duration}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setTheaterMuted((m) => !m)}
                        aria-label={theaterMuted ? 'Unmute' : 'Mute'}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A1AA] hover:text-[#F4F4F5]"
                      >
                        {theaterMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setTheaterOpen(false)}
                        aria-label="Close showreel theater"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A1AA] hover:border-[#D9F99D] hover:text-[#D9F99D]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Video Area */}
                  <div className="flex flex-1 items-center justify-center bg-black p-2 sm:p-4 overflow-hidden">
                    {fullReelOptimizedUrl ? (
                      /\.mp4(\?|$)/i.test(SITE_CONFIG.showreel.fullReelUrl) ? (
                        <video
                          ref={modalVideoRef}
                          src={fullReelOptimizedUrl}
                          poster={heroPosterUrl || undefined}
                          controls
                          autoPlay
                          playsInline
                          muted={theaterMuted}
                          preload="auto"
                          className="max-h-[75vh] w-full rounded-xl bg-black object-contain will-change-transform transform-gpu"
                        />
                      ) : (
                        <iframe
                          src={fullReelOptimizedUrl}
                          title="Yash Mudgal Full Showreel"
                          className="aspect-video max-h-[75vh] w-full rounded-xl"
                          allow="autoplay; fullscreen; picture-in-picture"
                          allowFullScreen
                        />
                      )
                    ) : (
                      <div className="flex aspect-video w-full flex-col items-center justify-center p-8 text-center">
                        <div className="mb-3 rounded-full border border-[#D9F99D]/30 bg-[#D9F99D]/10 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#D9F99D]">
                          SHOWREEL PLACEHOLDER
                        </div>
                        <h3 className="font-display text-2xl font-bold text-[#F4F4F5] sm:text-3xl">
                          Ready for your 4K Showreel
                        </h3>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
      </div>
    </section>
  );
};
