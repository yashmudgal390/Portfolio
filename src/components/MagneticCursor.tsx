import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const MagneticCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 380, mass: 0.45 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        setCursorLabel(cursorTarget.getAttribute('data-cursor'));
        setIsHoveringInteractive(false);
        return;
      }

      setCursorLabel(null);
      const interactive = target.closest('a, button, input, select, textarea, [role="button"]');
      setIsHoveringInteractive(Boolean(interactive));
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  if (!enabled || !isVisible) return null;

  const isPill = Boolean(cursorLabel);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[10000] -translate-x-1/2 -translate-y-1/2"
      style={{ x, y }}
    >
      <motion.div
        animate={{
          width: isPill ? 76 : isHoveringInteractive ? 36 : 14,
          height: isPill ? 32 : isHoveringInteractive ? 36 : 14,
          backgroundColor: isPill
            ? '#D9F99D'
            : isHoveringInteractive
              ? 'rgba(217, 249, 157, 0.16)'
              : '#D9F99D',
          borderColor: isPill
            ? '#D9F99D'
            : isHoveringInteractive
              ? 'rgba(217, 249, 157, 0.65)'
              : 'rgba(217, 249, 157, 0.9)',
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className="flex items-center justify-center rounded-full border shadow-[0_0_24px_rgba(217,249,157,0.22)]"
      >
        {isPill && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#09090B]"
          >
            {cursorLabel}
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
};
