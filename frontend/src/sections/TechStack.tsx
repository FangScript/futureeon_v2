import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAppContent } from '../context/AppContext';
import { Cloud, Shield, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const { data } = useAppContent();
  const techStackData = data?.techStack;

  if (!techStackData?.title) return null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Logos marquee animation
      gsap.fromTo(
        logosRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: logosRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      const cards = cardsRef.current?.querySelectorAll('.capability-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [techStackData]);

  const technologies = techStackData.technologies || [];
  const capabilities = techStackData.capabilities || [];

  return (
    <section
      ref={sectionRef}
      id="tech-stack"
      className="relative py-20 md:py-32"
      style={{ backgroundColor: '#05060B' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            {techStackData.title}
          </h2>
          <p className="text-lg text-[#A7B0C8]">{techStackData.subtitle}</p>
        </div>

        {/* Tech logos marquee */}
        <div
          ref={logosRef}
          className="relative overflow-hidden py-8 mb-12 md:mb-16"
        >
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#05060B] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#05060B] to-transparent z-10" />

          {/* Scrolling logos */}
          <div className="marquee-container">
            <div className="marquee-content flex items-center gap-12 md:gap-16">
              {[...technologies, ...technologies].map(
                (tech: string, index: number) => (
                  <span
                    key={index}
                    className="tech-logo text-lg md:text-xl whitespace-nowrap"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Capability cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {capabilities.map((cap: any, index: number) => {
            const icons = [Cloud, Shield, Zap];
            const Icon = icons[index] || Cloud;
            return (
              <div
                key={index}
                className="capability-card glass-card p-6 md:p-8 text-center"
              >
                <div className="w-10 h-10 rounded-lg bg-[#00F0FF]/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-5 h-5 text-[#00F0FF]" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {cap.title}
                </h3>
                <p className="text-sm text-[#A7B0C8]">{cap.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
