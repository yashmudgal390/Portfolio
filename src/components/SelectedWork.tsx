import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  ProjectCategory,
  ProjectItem,
  AccentTone,
} from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import {
  getOptimizedVideoUrl,
  getVideoPosterUrl,
  preloadVideoUrl,
} from '../utils/media';

const ACCENT_BADGE_MAP: Record<AccentTone, string> = {
  lime: 'border-[#D9F99D]/30 bg-[#D9F99D]/10 text-[#D9F99D]',
  violet: 'border-[#A78BFA]/30 bg-[#A78BFA]/10 text-[#A78BFA]',
  coral: 'border-[#FB7185]/30 bg-[#FB7185]/10 text-[#FB7185]',
};

const ACCENT_GLOW_MAP: Record<AccentTone, string> = {
  lime: 'group-hover:border-[#D9F99D]/40 group-hover:shadow-[0_0_40px_rgba(217,249,157,0.08)]',
  violet: 'group-hover:border-[#A78BFA]/40 group-hover:shadow-[0_0_40px_rgba(167,139,250,0.09)]',
  coral: 'group-hover:border-[#FB7185]/40 group-hover:shadow-[0_0_40px_rgba(251,113,133,0.09)]',
};

interface VideoCardProps {
  project: ProjectItem;
  pausedByModal: boolean;
  onOpen: () => void;
}

const VideoCard: React.FC<VideoCardProps> = ({
  project,
  pausedByModal,
  onOpen,
}) => {
  const cardRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(false);

  const isVertical = project.aspectRatio === '9:16';
  const isFourThree = project.aspectRatio === '4:3';

  const previewUrl = useMemo(
    () => getOptimizedVideoUrl(project.previewVideoUrl, false),
    [project.previewVideoUrl]
  );
  const posterUrl = useMemo(
    () => getVideoPosterUrl(project.previewVideoUrl),
    [project.previewVideoUrl]
  );
  const modalUrl = useMemo(
    () => getOptimizedVideoUrl(project.fullVideoUrl, true),
    [project.fullVideoUrl]
  );

  // Only decode/play preview video when visible in viewport
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '120px 0px', threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Synchronize video playback with viewport visibility & modal state
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (inView && !pausedByModal) {
      video.play().catch(() => {
        // Autoplay may be blocked by browser policy; poster stays visible
      });
    } else {
      video.pause();
    }
  }, [inView, pausedByModal]);

  const handleWarmup = () => {
    preloadVideoUrl(modalUrl);
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onClick={onOpen}
      onPointerEnter={handleWarmup}
      onFocus={handleWarmup}
      data-cursor="VIEW"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121215] p-4 transition-all duration-300 will-change-transform transform-gpu ${
        ACCENT_GLOW_MAP[project.accent]
      } ${isVertical ? 'lg:row-span-2' : ''}`}
    >
      {/* Media Frame preserving authentic Aspect Ratio */}
      <div>
        <div
          className={`relative w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B] will-change-transform transform-gpu ${
            isVertical
              ? 'aspect-[9/16]'
              : isFourThree
                ? 'aspect-[4/3]'
                : 'aspect-video'
          }`}
          style={{ background: project.posterGradient }}
        >
          <video
            ref={videoRef}
            src={previewUrl}
            poster={posterUrl || undefined}
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] will-change-transform transform-gpu"
          />
          {/* Lightweight badges with NO backdrop-blur over video to avoid GPU stutter */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-[#09090B]/75 to-transparent p-3">
            <span className="rounded-full border border-white/10 bg-[#09090B]/85 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.16em] text-[#F4F4F5]">
              {project.index}
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#09090B]/85 text-[#D9F99D] transition-transform duration-300 group-hover:scale-110">
              <Play className="h-3 w-3 translate-x-[0.5px]" />
            </span>
          </div>
        </div>

        {/* Card Metadata */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] ${
              ACCENT_BADGE_MAP[project.accent]
            }`}
          >
            {project.category}
          </span>
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA]">
            {project.aspectRatio}
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#F4F4F5] transition-colors group-hover:text-[#D9F99D]">
          {project.title}
        </h3>

        <p className="mt-1.5 font-mono text-[11px] text-[#A1A1AA]">
          {project.formatLabel}
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
          {project.tagline}
        </p>
      </div>

      {/* Card Footer */}
      <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-3.5 font-mono text-[11px] tracking-[0.14em] text-[#F4F4F5]">
        <span>VIEW BREAKDOWN</span>
        <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#D9F99D]" />
      </div>
    </motion.article>
  );
};

interface SelectedWorkProps {
  externalModalOpen?: boolean;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({
  externalModalOpen = false,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const selectedProject: ProjectItem | null =
    selectedIndex !== null ? filteredProjects[selectedIndex] ?? null : null;

  const isAnyModalOpen = Boolean(selectedProject) || externalModalOpen;

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % filteredProjects.length);
  };

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length
    );
  };

  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
        <div>
          <span className="font-mono text-xs tracking-[0.2em] text-[#D9F99D]">
            01 / SELECTED REELS &amp; EDITS
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F5] sm:text-5xl">
            Curated Cuts &amp; Motion
          </h2>
        </div>

        {/* Interactive Filter Tabs with Framer Motion layoutId */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={`relative rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.12em] transition-colors ${
                  isActive ? 'text-[#09090B]' : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#D9F99D]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Asymmetric Bento Grid */}
      <motion.div
        layout
        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <VideoCard
              key={project.id}
              project={project}
              pausedByModal={isAnyModalOpen}
              onOpen={() => setSelectedIndex(idx)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Case Study Lightbox Modal (portaled to document.body) */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedIndex(null)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </section>
  );
};
