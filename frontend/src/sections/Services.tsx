import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAppContent } from '../context/AppContext';
import { ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [, setActiveIndex] = useState<number | null>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  const { data } = useAppContent();
  const servicesData = data?.services;

  if (!servicesData?.title || !servicesData?.services || servicesData.services.length === 0) return null;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Entry animation
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        const tl = gsap.timeline();

        // Title slide in
        tl.fromTo(
          titleRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'expo.out',
          }
        );

        // Subtitle blur
        tl.fromTo(
          subtitleRef.current,
          { filter: 'blur(10px)', opacity: 0 },
          { filter: 'blur(0)', opacity: 1, duration: 0.6, ease: 'power2.out' },
          '-=0.4'
        );

        // Cards stagger
        cardsRef.current.forEach((card, i) => {
          if (card) {
            tl.fromTo(
              card,
              { y: 50, opacity: 0, rotateX: 8 },
              {
                y: 0,
                opacity: 1,
                rotateX: 0,
                duration: 0.8,
                ease: 'expo.out',
              },
              `-=${0.6 - i * 0.1}`
            );
          }
        });
      },
      once: true,
    });
    triggersRef.current.push(trigger);

    return () => {
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, [servicesData]);

  const services = servicesData.services;

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-20 md:py-32 overflow-hidden"
      style={{ backgroundColor: '#05060B' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <h2
            ref={titleRef}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
          >
            {servicesData.title}
          </h2>
          <p
            ref={subtitleRef}
            className="text-lg text-[#A7B0C8] max-w-2xl"
          >
            {servicesData.subtitle}
          </p>
        </div>

        {/* Services cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service: any, index: number) => (
            <div
              key={service.id || index}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="group"
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <div className="glass-card overflow-hidden h-full flex flex-col">
                {/* Image header */}
                <div className="relative h-48 md:h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ filter: 'brightness(0.75) saturate(0.9)' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F1C] to-transparent" />

                  {/* Service number */}
                  <div className="absolute top-4 left-4">
                    <span className="text-4xl md:text-5xl font-bold text-white/10 font-mono">
                      {service.serviceId}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <h3 className="text-xl md:text-2xl font-semibold text-white mb-3 group-hover:text-[#00F0FF] transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-[#A7B0C8] text-sm md:text-base leading-relaxed flex-1">
                    {service.description}
                  </p>

                  {/* Learn more link */}
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 mt-6 text-sm text-[#00F0FF] opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                  >
                    Get started
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
