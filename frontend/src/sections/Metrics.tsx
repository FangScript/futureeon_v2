import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAppContent } from '../context/AppContext';

gsap.registerPlugin(ScrollTrigger);

export function Metrics() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const { data } = useAppContent();
  const metricsData = data?.metrics;

  if (!metricsData?.title) return null;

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

      // Cards animation
      const cards = cardsRef.current?.querySelectorAll('.metric-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { scale: 0.98, opacity: 0 },
          {
            scale: 1,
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

        // Metric value animation
        cards.forEach((card) => {
          const valueEl = card.querySelector('.metric-value');
          if (valueEl) {
            const finalText = valueEl.getAttribute('data-value') || '';
            const numericPart = finalText.match(/[0-9.]+/)?.[0] || '';
            const suffix = finalText.replace(numericPart, '');
            const finalNumber = parseFloat(numericPart);

            ScrollTrigger.create({
              trigger: card,
              start: 'top 80%',
              onEnter: () => {
                gsap.fromTo(
                  { value: 0 },
                  { value: finalNumber },
                  {
                    duration: 2,
                    ease: 'power2.out',
                    onUpdate: function () {
                      const val = this.targets()[0].value;
                      let displayVal: string;
                      if (finalNumber >= 10) {
                        displayVal = Math.round(val).toString();
                      } else {
                        displayVal = val.toFixed(1);
                      }
                      if (valueEl) {
                        valueEl.textContent = displayVal + suffix;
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
  }, [metricsData]);

  const metrics = metricsData.metrics || [];

  return (
    <section
      ref={sectionRef}
      id="metrics"
      className="relative py-20 md:py-32"
      style={{ backgroundColor: '#05060B' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            {metricsData.title}
          </h2>
        </div>

        {/* Metrics grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {metrics.map((metric: any, index: number) => (
            <div
              key={index}
              className="metric-card glass-card p-8 md:p-12 text-center"
            >
              {/* Value */}
              <div
                className="metric-value text-5xl md:text-6xl lg:text-7xl font-bold text-gradient-cyan mb-4"
                data-value={metric.value}
              >
                0
              </div>

              {/* Label */}
              <p className="text-[#A7B0C8] text-base md:text-lg">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
