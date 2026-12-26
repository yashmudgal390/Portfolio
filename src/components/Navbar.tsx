import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Reel', href: '#reel' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#09090B]/80 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Left: Wordmark + Pulsing Availability Dot */}
          <a
            href="#reel"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#reel');
            }}
            className="group flex items-center gap-3 focus-visible:outline-none"
          >
            <span className="font-display text-sm font-bold tracking-[0.14em] text-[#F4F4F5] sm:text-base">
              {SITE_CONFIG.name}
            </span>
            <span className="hidden items-center gap-2 rounded-full border border-white/[0.08] bg-[#121215] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA] md:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A3E635] animate-pulse-dot" />
              {SITE_CONFIG.availability}
            </span>
          </a>

          {/* Center: Anchor Links */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA] transition-colors hover:text-[#D9F99D]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Mobile Toggle */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-[#121215] text-[#F4F4F5]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 z-40 border-b border-white/[0.08] bg-[#09090B]/95 px-6 py-6 backdrop-blur-xl lg:hidden"
          >
            <div className="mb-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#A1A1AA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A3E635] animate-pulse-dot" />
              {SITE_CONFIG.availability}
            </div>
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="font-display text-2xl font-bold tracking-tight text-[#F4F4F5] transition-colors hover:text-[#D9F99D]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
