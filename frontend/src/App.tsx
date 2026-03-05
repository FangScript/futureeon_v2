import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navigation } from './components/Navigation';
import { CustomCursor } from './components/CustomCursor';
import { ParticleField } from './components/ParticleField';
import { Hero } from './sections/Hero';
import { WhatWeDo } from './sections/WhatWeDo';
import { Philosophy } from './sections/Philosophy';
import { Works } from './sections/Works';
import { TechStack } from './sections/TechStack';
import { Services } from './sections/Services';
import { AILab } from './sections/AILab';
import { Process } from './sections/Process';
import { Metrics } from './sections/Metrics';
import { Testimonials } from './sections/Testimonials';
import { FAQ } from './sections/FAQ';
import { Blog } from './sections/Blog';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { useAppContent } from './context/AppContext';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const { data, isLoading } = useAppContent();

  useEffect(() => {
    if (data?.siteSettings?.title) {
      document.title = data.siteSettings.title;
    }
    if (data?.siteSettings?.language) {
      document.documentElement.lang = data.siteSettings.language;
    }

    if (!isLoading) {
      // Refresh ScrollTrigger after content paints
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 500);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [data, isLoading]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-[#00F0FF]" style={{ backgroundColor: '#05060B' }}>
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-[#00F0FF] border-t-transparent rounded-full animate-spin" />
          <p className="micro-label">Initializing Core Systems...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen text-white overflow-x-hidden" style={{ backgroundColor: '#05060B' }}>
      <div className="dot-grid" />
      <div className="vignette" />
      <div className="noise-overlay" />
      <CustomCursor />
      <ParticleField />
      <Navigation />
      <main className="relative z-10">
        <Hero />
        <WhatWeDo />
        <Philosophy />
        <Works />
        <TechStack />
        <Services />
        <AILab />
        <Process />
        <Metrics />
        <Testimonials />
        <FAQ />
        <Blog />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

export default App;
