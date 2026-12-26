import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Copy,
  Check,
  ArrowUpRight,
  ArrowUp,
  Mail,
  Phone,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

export const ContactFooter: React.FC = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime('IST');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2400);
  };

  const copyToClipboard = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label} copied to clipboard`);
    } catch {
      showToast(`${label}: ${value}`);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-white/[0.08] bg-[#09090B] pt-20 sm:pt-28"
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 right-6 z-[85] flex items-center gap-2 rounded-full border border-[#D9F99D]/40 bg-[#121215] px-4 py-2.5 font-mono text-xs text-[#D9F99D] shadow-xl backdrop-blur-md"
          >
            <Check className="h-3.5 w-3.5" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <span className="font-mono text-xs tracking-[0.2em] text-[#D9F99D]">
          05 / BOOK A CUT
        </span>

        {/* Oversized CTA Headline */}
        <h2 className="mt-4 max-w-5xl font-display text-[clamp(2.2rem,5.4vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#F4F4F5]">
          Have raw footage?{' '}
          <span className="text-[#D9F99D]">
            Let’s turn it into something unforgettable.
          </span>
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Direct Contact Actions */}
          <div className="flex flex-col justify-between gap-4">
            <button
              type="button"
              onClick={() =>
                copyToClipboard(SITE_CONFIG.contact.email, 'Email')
              }
              className="group flex w-full flex-1 items-center justify-between rounded-xl border border-white/[0.08] bg-[#121215] p-5 text-left transition-colors hover:border-[#D9F99D]/50"
            >
              <div className="flex items-center gap-3.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D9F99D]" />
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] text-[#A1A1AA]">
                    COPY EMAIL
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-[#F4F4F5]">
                    {SITE_CONFIG.contact.email}
                  </div>
                </div>
              </div>
              <Copy className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-colors group-hover:text-[#D9F99D]" />
            </button>

            <button
              type="button"
              onClick={() =>
                copyToClipboard(SITE_CONFIG.contact.phone, 'Phone')
              }
              className="group flex w-full flex-1 items-center justify-between rounded-xl border border-white/[0.08] bg-[#121215] p-5 text-left transition-colors hover:border-[#D9F99D]/50"
            >
              <div className="flex items-center gap-3.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D9F99D]" />
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] text-[#A1A1AA]">
                    COPY PHONE
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-medium text-[#F4F4F5]">
                    {SITE_CONFIG.contact.phone}
                  </div>
                </div>
              </div>
              <Copy className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-colors group-hover:text-[#D9F99D]" />
            </button>
          </div>

          {/* Social Links */}
          <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#121215] p-6">
            <div className="mb-4 font-mono text-[10px] tracking-[0.18em] text-[#A1A1AA]">
              SOCIALS &amp; PROFILES
            </div>
            <div className="space-y-3">
              <a
                href={SITE_CONFIG.contact.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between border-b border-white/[0.06] pb-3 text-sm text-[#F4F4F5] transition-colors hover:text-[#D9F99D]"
              >
                <span>GitHub ({SITE_CONFIG.contact.githubHandle})</span>
                <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#D9F99D]" />
              </a>
              <a
                href={SITE_CONFIG.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between border-b border-white/[0.06] pb-3 text-sm text-[#F4F4F5] transition-colors hover:text-[#D9F99D]"
              >
                <span>LinkedIn ({SITE_CONFIG.contact.linkedinHandle})</span>
                <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#D9F99D]" />
              </a>
              <a
                href={SITE_CONFIG.contact.twitter}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between text-sm text-[#F4F4F5] transition-colors hover:text-[#D9F99D]"
              >
                <span>X / Twitter ({SITE_CONFIG.contact.twitterHandle})</span>
                <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] group-hover:text-[#D9F99D]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer Bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] py-8 font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA] sm:flex-row">
          <span>© 2026 Yash Mudgal</span>

          <span className="tabular-nums text-[#F4F4F5]">
            {istTime ? `${istTime} IST` : 'IST'} / NEW DELHI
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#F4F4F5] transition-colors hover:text-[#D9F99D]"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
