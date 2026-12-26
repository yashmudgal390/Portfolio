import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Preloader } from './components/Preloader';
import { FilmGrain } from './components/FilmGrain';
import { MagneticCursor } from './components/MagneticCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { FrameGallery } from './components/FrameGallery';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { EditingStack } from './components/EditingStack';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { setLenisInstance } from './utils/scrollLock';

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [heroModalOpen, setHeroModalOpen] = useState(false);

  // Smooth scrolling via Lenis after boot sequence finishes
  useEffect(() => {
    if (!preloaderDone) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    setLenisInstance(lenis);

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      setLenisInstance(null);
      lenis.destroy();
    };
  }, [preloaderDone]);

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#F4F4F5]">
      {!preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}

      <FilmGrain />
      <MagneticCursor />
      <Navbar />

      <main>
        <Hero ready={preloaderDone} onModalChange={setHeroModalOpen} />
        <SelectedWork externalModalOpen={heroModalOpen} />
        <FrameGallery />
        <ExperienceTimeline />
        <EditingStack />
        <AboutSection />
      </main>

      <ContactFooter />
    </div>
  );
}

export default App;
