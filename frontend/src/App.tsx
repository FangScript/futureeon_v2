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
import { siteConfig } from './config';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    if (siteConfig.title) {
      document.title = siteConfig.title;
    }
    if (siteConfig.language) {
      document.documentElement.lang = siteConfig.language;
    }

    // Refresh ScrollTrigger after initial render
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="relative min-h-screen text-white overflow-x-hidden" style={{ backgroundColor: '#05060B' }}>
      {/* Dot grid overlay */}
      <div className="dot-grid" />
      
      {/* Vignette overlay */}
      <div className="vignette" />
      
      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Custom cursor */}
      <CustomCursor />

      {/* Particle field */}
      <ParticleField />

      {/* Navigation */}
      <Navigation />

      {/* Main content */}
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
