import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAppContent } from '../context/AppContext';
import { Brain, Workflow, Database } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, React.ElementType> = {
  Brain,
  Workflow,
  Database,
};

export function WhatWeDo() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const { data } = useAppContent();
  const whatWeDoData = data?.whatWeDo;

  if (!whatWeDoData?.title) return null;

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

      // Cards animation with stagger
      const cards = cardsRef.current?.querySelectorAll('.service-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0, rotateX: 8 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.12,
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
  }, [whatWeDoData]); // Re-run animation setup if data loads later

  const items = whatWeDoData.items || [];

  return (
    <section
      ref={sectionRef}
      id="what-we-do"
      className="relative py-20 md:py-32"
      style={{ backgroundColor: '#05060B' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            {whatWeDoData.title}
          </h2>
          <p className="text-lg text-[#A7B0C8] max-w-2xl mx-auto">
            {whatWeDoData.subtitle}
          </p>
        </div>

        {/* Cards grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {items.map((item: any, index: number) => {
            const Icon = iconMap[item.icon] || Brain;
            return (
              <div
                key={index}
                className="service-card glass-card glass-card-hover p-8 md:p-10"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-[#00F0FF]/10 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-[#00F0FF]" />
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-4">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-[#A7B0C8] leading-relaxed">
                  {item.description}
                </p>

                {/* Learn more link */}
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 mt-6 text-sm text-[#00F0FF] hover:gap-3 transition-all duration-300"
                >
                  Learn more
                  <span>→</span>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
