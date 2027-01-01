import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Film, Sliders, Palette, Volume2 } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { getOptimizedVideoUrl, getVideoPosterUrl } from '../utils/media';
import { lockPageScroll, unlockPageScroll } from '../utils/scrollLock';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onNext,
  onPrev,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'breakdown'>('breakdown');
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  // Immediately release Chrome video decoder buffer & RAM on close or switch
  useEffect(() => {
    const video = modalVideoRef.current;
    return () => {
      if (video) {
        video.pause();
        video.removeAttribute('src');
        video.load();
      }
    };
  }, [project?.id]);

  // Strict body & Lenis scroll lock while modal is open
  useEffect(() => {
    if (!project) return;
    lockPageScroll();
    return () => {
      unlockPageScroll();
    };
  }, [project]);

  // Keyboard controls: Escape, ArrowRight, ArrowLeft
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, onNext, onPrev]);

  if (typeof document === 'undefined') return null;

  const modalVideoUrl = project ? getOptimizedVideoUrl(project.fullVideoUrl, 'modal') : '';
  const posterUrl = project ? getVideoPosterUrl(project.fullVideoUrl, 640) : '';

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Case study: ${project.title}`}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-8 overscroll-contain"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121215] shadow-2xl will-change-transform transform-gpu overscroll-contain"
          >
            {/* Header Bar (pinned at top, never clips) */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#121215] px-5 py-3.5 sm:px-7">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-[#D9F99D] shrink-0">
                  {project.index}
                </span>
                <span className="text-white/20 shrink-0">/</span>
                <span className="truncate font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  {project.category}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous project"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A1AA] transition-colors hover:border-[#D9F99D] hover:text-[#D9F99D]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next project"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A1AA] transition-colors hover:border-[#D9F99D] hover:text-[#D9F99D]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="ml-2 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A1AA] transition-colors hover:border-[#D9F99D] hover:text-[#D9F99D]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body Grid */}
            <div className="flex-1 overflow-y-auto overscroll-contain grid lg:grid-cols-12">
              {/* Video Player Area */}
              <div className="flex items-center justify-center border-b border-white/[0.08] bg-black p-4 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-6">
                {modalVideoUrl ? (
                  /\.mp4(\?|$)/i.test(project.fullVideoUrl || '') ? (
                    <video
                      ref={modalVideoRef}
                      key={project.id}
                      src={modalVideoUrl}
                      poster={posterUrl || undefined}
                      controls
                      autoPlay
                      muted={false}
                      playsInline
                      preload="auto"
                      className="max-h-[75vh] w-full rounded-xl bg-black object-contain will-change-transform transform-gpu"
                    />
                  ) : (
                    <iframe
                      src={modalVideoUrl}
                      title={project.title}
                      className="aspect-video max-h-[75vh] w-full rounded-xl"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                    />
                  )
                ) : (
                  <div
                    className="flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-white/[0.08] p-6 text-center"
                    style={{ background: project.posterGradient }}
                  >
                    <span className="mb-3 rounded-full border border-white/15 bg-[#09090B]/70 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#D9F99D]">
                      {project.aspectRatio} • {project.resolution} • {project.fps}
                    </span>
                    <p className="font-display text-xl font-bold text-[#F4F4F5] sm:text-2xl">
                      {project.title}
                    </p>
                  </div>
                )}
              </div>

              {/* Metadata & Edit Breakdown */}
              <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F4F5]">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.tagline}
                  </p>

                  {/* Spec Grid */}
                  <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/[0.08] bg-[#09090B]/60 p-3.5">
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA]">
                        ROLE
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-[#F4F4F5]">
                        {project.role}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA]">
                        FORMAT / YEAR
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-[#F4F4F5]">
                        {project.runtime} • {project.year}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA]">
                        ASPECT RATIO
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-[#D9F99D]">
                        {project.aspectRatio} ({project.resolution})
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA]">
                        SOFTWARE
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-[#F4F4F5]">
                        {project.software.join(', ')}
                      </div>
                    </div>
                  </div>

                  {/* Tabs: Edit Breakdown / Deliverables */}
                  <div className="mt-5 flex gap-2 border-b border-white/[0.08] pb-3">
                    <button
                      type="button"
                      onClick={() => setActiveTab('breakdown')}
                      className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                        activeTab === 'breakdown'
                          ? 'bg-[#D9F99D] font-semibold text-[#09090B]'
                          : 'bg-white/5 text-[#A1A1AA] hover:text-[#F4F4F5]'
                      }`}
                    >
                      Edit Breakdown
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('overview')}
                      className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                        activeTab === 'overview'
                          ? 'bg-[#D9F99D] font-semibold text-[#09090B]'
                          : 'bg-white/5 text-[#A1A1AA] hover:text-[#F4F4F5]'
                      }`}
                    >
                      Deliverables
                    </button>
                  </div>

                  {activeTab === 'breakdown' ? (
                    <div className="mt-4 space-y-3 text-xs leading-relaxed">
                      <div className="flex gap-2.5">
                        <Film className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9F99D]" />
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4F4F5]">
                            Pacing:{' '}
                          </span>
                          <span className="text-[#A1A1AA]">{project.breakdown.pacing}</span>
                        </div>
                      </div>
                      <div className="flex gap-2.5">
                        <Sliders className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A78BFA]" />
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4F4F5]">
                            Transitions:{' '}
                          </span>
                          <span className="text-[#A1A1AA]">{project.breakdown.transitions}</span>
                        </div>
                      </div>
                      <div className="flex gap-2.5">
                        <Palette className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FB7185]" />
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4F4F5]">
                            Color:{' '}
                          </span>
                          <span className="text-[#A1A1AA]">{project.breakdown.color}</span>
                        </div>
                      </div>
                      <div className="flex gap-2.5">
                        <Volume2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9F99D]" />
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4F4F5]">
                            Audio:{' '}
                          </span>
                          <span className="text-[#A1A1AA]">{project.breakdown.audio}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.deliverables.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-white/[0.08] bg-[#09090B] px-3 py-2 font-mono text-xs text-[#F4F4F5]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer hint */}
                <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-[10px] tracking-[0.16em] text-[#A1A1AA]">
                  <span>← / → TO NAVIGATE</span>
                  <span>ESC TO CLOSE</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
