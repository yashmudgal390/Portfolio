import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import { getOptimizedVideoUrl, getVideoPosterUrl } from '../utils/media';

const ACCENT_BADGE_MAP: Record<AccentTone, string> = {
  lime: 'border-[#D9F99D]/30 bg-[#D9F99D]/10 text-[#D9F99D]',
  violet: 'border-[#A78BFA]/30 bg-[#A78BFA]/10 text-[#A78BFA]',
  coral: 'border-[#FB7185]/30 bg-[#FB7185]/10 text-[#FB7185]',
};

const ACCENT_BORDER_MAP: Record<AccentTone, string> = {
  lime: 'hover:border-[#D9F99D]/45',
  violet: 'hover:border-[#A78BFA]/45',
  coral: 'hover:border-[#FB7185]/45',
};

interface VideoCardProps {
  project: ProjectItem;
  pausedByModal: boolean;
  onOpen: (id: string) => void;
}

/**
 * Lightweight poster-first video card.
 * - Initial page load downloads ONLY the tiny Cloudinary `.jpg` poster (`w_480`).
 * - `<video preload="none">` is mounted and streamed ONLY while hovering on desktop.
 * - On pointer leave (or modal open), the video is immediately paused and unmounted
 *   so zero background decoding consumes RAM or bandwidth.
 */
const VideoCard: React.FC<VideoCardProps> = memo(
  ({ project, pausedByModal, onOpen }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [posterFailed, setPosterFailed] = useState(false);
    const videoRef = useRef<HTMLVideoElement | null>(null);

    const isVertical = project.aspectRatio === '9:16';
    const isFourThree = project.aspectRatio === '4:3';

    const previewUrl = useMemo(
      () => getOptimizedVideoUrl(project.previewVideoUrl, 'preview'),
      [project.previewVideoUrl]
    );
    const posterUrl = useMemo(
      () => getVideoPosterUrl(project.previewVideoUrl, 480),
      [project.previewVideoUrl]
    );

    const showHoverVideo = isHovered && !pausedByModal && Boolean(previewUrl);

    // Explicitly release decoder buffer when hover video unmounts
    useEffect(() => {
      const video = videoRef.current;
      return () => {
        if (video) {
          video.pause();
          video.removeAttribute('src');
          video.load();
        }
      };
    }, [showHoverVideo]);

    const handleOpen = useCallback(() => {
      setIsHovered(false);
      onOpen(project.id);
    }, [onOpen, project.id]);

    return (
      <motion.article
        layout="position"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={handleOpen}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        data-cursor="VIEW"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpen();
          }
        }}
        className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121215] p-4 transition-colors duration-200 ${
          ACCENT_BORDER_MAP[project.accent]
        } ${isVertical ? 'lg:row-span-2' : ''}`}
      >
        {/* Media Frame preserving authentic Aspect Ratio */}
        <div>
          <div
            className={`relative w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B] ${
              isVertical
                ? 'aspect-[9/16]'
                : isFourThree
                  ? 'aspect-[4/3]'
                  : 'aspect-video'
            }`}
            style={{ background: project.posterGradient }}
          >
            {/* Lightweight static poster thumbnail */}
            {posterUrl && !posterFailed ? (
              <img
                src={posterUrl}
                alt={project.title}
                loading="lazy"
                decoding="async"
                onError={() => setPosterFailed(true)}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] transform-gpu"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-mono text-xs tracking-[0.2em] text-[#A1A1AA]">
                  {project.index} // {project.aspectRatio}
                </span>
              </div>
            )}

            {/* Stream preview video ONLY while actively hovered */}
            {showHoverVideo && (
              <video
                ref={videoRef}
                src={previewUrl}
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}

            {/* Lightweight opaque badges — zero backdrop-blur over video */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-[#09090B]/75 to-transparent p-3">
              <span className="rounded-full border border-white/10 bg-[#09090B]/85 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.16em] text-[#F4F4F5]">
                {project.index}
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#09090B]/85 text-[#D9F99D] transition-transform duration-200 group-hover:scale-110">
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
  }
);

VideoCard.displayName = 'VideoCard';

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

  const handleOpenById = useCallback(
    (id: string) => {
      const idx = filteredProjects.findIndex((p) => p.id === id);
      if (idx !== -1) setSelectedIndex(idx);
    },
    [filteredProjects]
  );

  const handleClose = useCallback(() => setSelectedIndex(null), []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredProjects.length
    );
  }, [filteredProjects.length]);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredProjects.length) % filteredProjects.length
    );
  }, [filteredProjects.length]);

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
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <VideoCard
              key={project.id}
              project={project}
              pausedByModal={isAnyModalOpen}
              onOpen={handleOpenById}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Case Study Lightbox Modal (portaled to document.body) */}
      <ProjectModal
        project={selectedProject}
        onClose={handleClose}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </section>
  );
};
