import React from 'react';
import { motion } from 'framer-motion';
import ProfileCard from './ProfileCard';

const profileModules = import.meta.glob<string>(
  '../assets/images/profile/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}',
  { eager: true, import: 'default' }
);
const uploadedPortrait = Object.values(profileModules)[0];

export const AboutSection: React.FC = () => {
  const handleContactScroll = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="border-b border-white/[0.08] pb-8">
        <span className="font-mono text-xs tracking-[0.2em] text-[#D9F99D]">
          04 / ABOUT &amp; PHILOSOPHY
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F5] sm:text-5xl">
          Precision &amp; Visual Rhythm
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left: Interactive Holographic Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5"
        >
          <ProfileCard
            name="Yash Mudgal"
            title="Video Editor & Motion Designer"
            handle="yashmudgal390"
            status="Available for Projects"
            statusColor="#A3E635"
            contactText="Contact"
            avatarUrl={
              uploadedPortrait ||
              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&q=80&auto=format&fit=crop'
            }
            holo={0.8}
            glare={0.5}
            tiltStrength={12}
            parallax={8}
            radius={16}
            enableTilt
            intro
            showUserInfo
            enableMobileTilt={false}
            theme="dark"
            backdropColor="#121215"
            onContactClick={handleContactScroll}
          />
        </motion.div>

        {/* Right: Bio & Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-5 lg:col-span-7"
        >
          <p className="font-display text-2xl font-bold leading-snug tracking-tight text-[#F4F4F5] sm:text-3xl">
            I treat every timeline like a piece of engineered rhythm—where every
            cut, velocity curve, and sound transient earns its frame.
          </p>

          <p className="text-base leading-relaxed text-[#A1A1AA]">
            Based in New Delhi and working remotely with creators and brands
            worldwide, I combine hands-on post-production in{' '}
            <span className="text-[#F4F4F5]">Premiere Pro</span>,{' '}
            <span className="text-[#F4F4F5]">After Effects 2026</span>, and{' '}
            <span className="text-[#F4F4F5]">DaVinci Resolve</span> with a
            background in AI &amp; Data Science (VIPS-TC) and full-stack web
            engineering.
          </p>

          <p className="text-base leading-relaxed text-[#A1A1AA]">
            Whether it is a retention-driven 9:16 flow edit with custom Aescripts
            Flow speed-ramps or an intimate 4:3 mobile short film graded for
            tactile atmosphere, the goal stays the same: hold attention from
            frame one to the final fade.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {[
              '4:3 Narrative Framing',
              '9:16 Retention Hooks',
              'Custom Flow Curves',
              'Product Storytelling',
            ].map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-white/[0.08] bg-[#121215] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.1em] text-[#F4F4F5]"
              >
                {pill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
