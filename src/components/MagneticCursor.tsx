import React, { memo, useEffect, useRef } from 'react';

/**
 * Zero-re-render magnetic cursor.
 * All position, scale, and pill label updates happen directly on DOM refs
 * inside requestAnimationFrame — zero React setState calls on mousemove.
 */
export const MagneticCursor: React.FC = memo(() => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return;

    const outer = outerRef.current;
    const pill = pillRef.current;
    const label = labelRef.current;
    if (!outer || !pill || !label) return;

    document.body.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;
    let currentMode: 'dot' | 'hover' | 'pill' = 'dot';
    let currentText = '';
    let rafId = 0;

    const applyMode = (mode: 'dot' | 'hover' | 'pill', text: string) => {
      if (mode === currentMode && text === currentText) return;
      currentMode = mode;
      currentText = text;

      if (mode === 'pill') {
        pill.style.width = '76px';
        pill.style.height = '32px';
        pill.style.backgroundColor = '#D9F99D';
        pill.style.borderColor = '#D9F99D';
        label.textContent = text;
        label.style.opacity = '1';
      } else if (mode === 'hover') {
        pill.style.width = '36px';
        pill.style.height = '36px';
        pill.style.backgroundColor = 'rgba(217, 249, 157, 0.16)';
        pill.style.borderColor = 'rgba(217, 249, 157, 0.65)';
        label.textContent = '';
        label.style.opacity = '0';
      } else {
        pill.style.width = '14px';
        pill.style.height = '14px';
        pill.style.backgroundColor = '#D9F99D';
        pill.style.borderColor = 'rgba(217, 249, 157, 0.9)';
        label.textContent = '';
        label.style.opacity = '0';
      }
    };

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.24;
      currentY += dy * 0.24;

      outer.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) translate(-50%, -50%)`;

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId = requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        outer.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) translate(-50%, -50%)`;
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        outer.style.opacity = '1';
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        // Hide custom cursor over native video controls or open modal dialogs
        if (target.closest('[role="dialog"]')) {
          outer.style.opacity = '0';
          return;
        }
        outer.style.opacity = '1';

        const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
        if (cursorTarget) {
          applyMode('pill', cursorTarget.getAttribute('data-cursor') || '');
        } else if (
          target.closest('a, button, input, select, textarea, [role="button"]')
        ) {
          applyMode('hover', '');
        } else {
          applyMode('dot', '');
        }
      }

      startLoop();
    };

    const handleMouseLeave = () => {
      visible = false;
      outer.style.opacity = '0';
    };

    const handleMouseEnter = () => {
      visible = true;
      outer.style.opacity = '1';
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  return (
    <div
      ref={outerRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[10000] will-change-transform transform-gpu"
      style={{ opacity: 0, transition: 'opacity 150ms ease' }}
    >
      <div
        ref={pillRef}
        style={{
          width: '14px',
          height: '14px',
          backgroundColor: '#D9F99D',
          borderColor: 'rgba(217, 249, 157, 0.9)',
          transition:
            'width 180ms cubic-bezier(0.22, 1, 0.36, 1), height 180ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms ease, border-color 180ms ease',
        }}
        className="flex items-center justify-center rounded-full border"
      >
        <span
          ref={labelRef}
          style={{ opacity: 0, transition: 'opacity 120ms ease' }}
          className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#09090B]"
        />
      </div>
    </div>
  );
});

MagneticCursor.displayName = 'MagneticCursor';
