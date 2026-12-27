import React from 'react';
import FlexCarousel, { FlexCarouselItem } from './FlexCarousel';

const frameModules = import.meta.glob<string>(
  '../assets/images/frames/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}',
  { eager: true, import: 'default' }
);

const uploadedFrames: FlexCarouselItem[] = Object.entries(frameModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src], idx) => {
    const rawName =
      path
        .split('/')
        .pop()
        ?.replace(/(\.[^.]+)+$/, '') ?? '';
    const isGeneric =
      /^\d+$/.test(rawName) ||
      /^snapgram/i.test(rawName) ||
      /^download(\s*\(\d+\))?$/i.test(rawName) ||
      /^IMG[-_]\d+[-_]WA\d+/i.test(rawName);
    const title = isGeneric || !rawName
      ? `Frame ${String(idx + 1).padStart(2, '0')}`
      : rawName
          .replace(/[-_]+/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
          .replace(/\b\w/g, (c) => c.toUpperCase());
    return { src, alt: title, title };
  });

export const FrameGallery: React.FC = () => {
  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <span className="font-mono text-xs tracking-[0.2em] text-[#D9F99D]">
            STILLS &amp; MOTION FRAMES
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-4xl">
            Through My Lens
          </h2>
        </div>
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA]">
          DRAG • SCROLL • CLICK TO FOCUS
        </span>
      </div>

      <div
        data-cursor="DRAG"
        className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121215]/70"
        style={{ width: '100%', height: '560px', position: 'relative' }}
      >
        <FlexCarousel
          items={uploadedFrames.length ? uploadedFrames : undefined}
          preset="liquid"
          intro="rise"
          cardHeight={0.5}
          gap={12}
          squeeze={0.2}
          focusOnClick
          captions
          fit="natural"
          radius={0}
          lensWidth={0.74}
          lensHeight={1.18}
          tilt={62}
          roundness={1}
          bend={0.34}
          reach={0.38}
          curl="twist"
          dispersion={0.45}
          liquid={0}
          followCursor={false}
          autoplay={false}
          interval={4}
          captureWheel
        />
      </div>
    </section>
  );
};
