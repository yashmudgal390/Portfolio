import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { TOOLS_STACK, PROCESS_STEPS, AccentTone } from '../data/portfolioData';

const TOOL_ACCENT: Record<AccentTone, string> = {
  lime: 'text-[#D9F99D] border-[#D9F99D]/25',
  violet: 'text-[#A78BFA] border-[#A78BFA]/25',
  coral: 'text-[#FB7185] border-[#FB7185]/25',
};

export const EditingStack: React.FC = () => {
  return (
    <section id="stack" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="border-b border-white/[0.08] pb-8">
        <span className="font-mono text-xs tracking-[0.2em] text-[#D9F99D]">
          03 / SOFTWARE &amp; WORKFLOW
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F5] sm:text-5xl">
          Tools Behind the Timeline
        </h2>
      </div>

      {/* Tool Cards Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {TOOLS_STACK.map((tool, idx) => (
          <motion.div
            key={tool.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              duration: 0.45,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121215] p-6 transition-colors hover:border-white/20"
          >
            <div>
              <span
                className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.16em] ${
                  TOOL_ACCENT[tool.accent]
                }`}
              >
                {tool.category}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#F4F4F5]">
                {tool.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                {tool.role}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
              {tool.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-[#F4F4F5]/85"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* 3-Step Process Strip */}
      <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121215] p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]">
            POST-PRODUCTION PIPELINE
          </span>
          <span className="font-mono text-[11px] tracking-[0.16em] text-[#D9F99D]">
            RAW → MASTER
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((item, idx) => (
            <div key={item.step} className="relative flex flex-col">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#D9F99D]">
                  {item.step}.
                </span>
                {idx < PROCESS_STEPS.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 text-white/25 md:block" />
                )}
              </div>
              <h4 className="mt-2 font-display text-lg font-bold text-[#F4F4F5]">
                {item.title}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
