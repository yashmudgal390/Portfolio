import type Lenis from 'lenis';

let activeLenis: Lenis | null = null;
let lockCount = 0;

export function setLenisInstance(lenis: Lenis | null): void {
  activeLenis = lenis;
}

export function lockPageScroll(): void {
  if (typeof document === 'undefined') return;
  lockCount += 1;
  if (lockCount === 1) {
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    activeLenis?.stop();
  }
}

export function unlockPageScroll(): void {
  if (typeof document === 'undefined') return;
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    activeLenis?.start();
  }
}
