import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EXPERIENCES } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="border-b border-white/[0.08] pb-8">
        <span className="font-mono text-xs tracking-[0.2em] text-[#D9F99D]">
          02 / EXPERIENCE &amp; JOURNEY
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F5] sm:text-5xl">
          Craft Meets Systems Thinking
        </h2>
      </div>

      <div ref={containerRef} className="relative mt-12 pl-7 sm:pl-12">
        {/* Static track line */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-2 top-2 w-[1px] bg-white/10 sm:left-4"
        />

        {/* Scroll-lit Electric Lime progress line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScaleY }}
          className="absolute bottom-2 left-2 top-2 w-[2px] origin-top bg-[#D9F99D] shadow-[0_0_12px_rgba(217,249,157,0.6)] sm:left-4"
        />

        <div className="space-y-8">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative rounded-2xl border border-white/[0.08] bg-[#121215] p-6 transition-colors hover:border-white/20 sm:p-8"
            >
              {/* Timeline node dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-8 h-3 w-3 rounded-full border-2 border-[#D9F99D] bg-[#09090B] sm:-left-[37px]"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs tracking-[0.18em] text-[#D9F99D]">
                  {exp.period}
                </span>
                <span className="rounded-full border border-white/[0.08] bg-[#09090B] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                  {exp.type} • {exp.location}
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#F4F4F5] sm:text-2xl">
                {exp.role}
              </h3>
              <p className="mt-1 font-mono text-xs tracking-[0.1em] text-[#A78BFA]">
                {exp.organization}
              </p>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {exp.summary}
              </p>

              <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F4F4F5]/85 sm:text-sm"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#D9F99D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
