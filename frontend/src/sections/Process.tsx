import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAppContent } from '../context/AppContext';

gsap.registerPlugin(ScrollTrigger);

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const { data } = useAppContent();
  const processData = data?.process;

  if (!processData?.title) return null;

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
      const cards = cardsRef.current?.querySelectorAll('.process-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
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

        // Step number count-up animation
        cards.forEach((card) => {
          const numberEl = card.querySelector('.step-number');
          if (numberEl) {
            const finalNumber = parseInt(numberEl.getAttribute('data-value') || '0');

            ScrollTrigger.create({
              trigger: card,
              start: 'top 80%',
              onEnter: () => {
                gsap.fromTo(
                  { value: 0 },
                  { value: finalNumber },
                  {
                    duration: 1.5,
                    ease: 'power2.out',
                    onUpdate: function () {
                      const val = Math.round(this.targets()[0].value);
                      if (numberEl) {
                        numberEl.textContent = val.toString().padStart(2, '0');
                      }
                    },
                  }
                );
              },
              once: true,
            });
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [processData]);

  const steps = processData.steps || [];

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative py-20 md:py-32"
      style={{ backgroundColor: '#05060B' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            {processData.title}
          </h2>
        </div>

        {/* Cards grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {steps.map((step: any, index: number) => (
            <div
              key={index}
              className="process-card glass-card p-8 md:p-10 relative"
            >
              {/* Step number */}
              <div className="mb-6">
                <span
                  className="step-number text-5xl md:text-6xl font-bold text-gradient-cyan font-mono"
                  data-value={parseInt(step.number)}
                >
                  {step.number}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-4">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-[#A7B0C8] leading-relaxed">
                {step.description}
              </p>

              {/* Connector line (hidden on last item and mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-[#00F0FF]/50 to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
