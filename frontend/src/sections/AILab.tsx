import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAppContent } from '../context/AppContext';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function AILab() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bulletsRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  const { data } = useAppContent();
  const aiLabData = data?.aiLab;

  if (!aiLabData?.title) return null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll-driven animation timeline
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            gsap.set([leftCardRef.current, rightCardRef.current], {
              opacity: 1,
              x: 0,
              rotateY: 0,
            });
          },
        },
      });

      // ENTRANCE phase (0% - 30%)
      scrollTl.fromTo(
        leftCardRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        rightCardRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Headline words animation
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        scrollTl.fromTo(
          words,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.05
        );
      }

      // Bullets stagger in
      if (bulletsRef.current) {
        const bullets = bulletsRef.current.querySelectorAll('.bullet-item');
        scrollTl.fromTo(
          bullets,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.18
        );
      }

      // EXIT phase (70% - 100%)
      scrollTl.fromTo(
        rightCardRef.current,
        { x: 0, rotateY: 0, opacity: 1 },
        { x: '18vw', rotateY: -10, opacity: 0, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(
        leftCardRef.current,
        { x: 0, rotateY: 0, opacity: 1 },
        { x: '-18vw', rotateY: 10, opacity: 0, ease: 'power2.in' },
        0.70
      );

      if (scrollTl.scrollTrigger) {
        triggersRef.current.push(scrollTl.scrollTrigger);
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, []);

  const headlineWords = aiLabData.title ? aiLabData.title.split(' ') : [];
  const experiments = aiLabData.experiments || [];

  return (
    <section
      ref={sectionRef}
      id="ai-lab"
      className="relative h-screen w-full overflow-hidden"
      style={{ backgroundColor: '#05060B' }}
    >
      <div className="relative h-full w-full flex items-center justify-center px-4 md:px-8 lg:px-12">
        <div className="relative w-full max-w-[1400px] h-[72vh] flex flex-col lg:flex-row gap-4 lg:gap-6">
          {/* Left portrait card */}
          <div
            ref={leftCardRef}
            className="glass-card overflow-hidden lg:w-[34vw] h-[35vh] lg:h-full relative"
            style={{ willChange: 'transform, opacity' }}
          >
            <img
              src={aiLabData.image}
              alt={data?.siteSettings?.title || "AI Lab"}
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0.85) saturate(0.9)' }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.08) 0%, transparent 50%)' }}
            />
          </div>

          {/* Right content card */}
          <div
            ref={rightCardRef}
            className="glass-card lg:w-[50vw] h-auto lg:h-full flex flex-col justify-between p-6 md:p-10 lg:p-12 relative"
            style={{ willChange: 'transform, opacity' }}
          >
            {/* Micro label */}
            <div className="micro-label mb-4">{aiLabData.subtitle}</div>

            {/* Content */}
            <div className="flex-1 flex flex-col justify-center">
              {/* Headline */}
              <h2
                ref={headlineRef}
                className="text-2xl md:text-3xl lg:text-4xl xl:text-[44px] font-bold text-white leading-[1.1] tracking-tight mb-6"
              >
                {headlineWords.map((word: string, i: number) => (
                  <span key={i} className="word inline-block mr-[0.25em]">
                    {word}
                  </span>
                ))}
              </h2>

              {/* Description */}
              <p className="text-base md:text-lg text-[#A7B0C8] leading-relaxed max-w-xl mb-8">
                {aiLabData.description}
              </p>

              {/* Experiments list */}
              <div ref={bulletsRef} className="space-y-3">
                {experiments.map((experiment: string, index: number) => (
                  <div
                    key={index}
                    className="bullet-item flex items-center gap-3"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] flex-shrink-0" />
                    <span className="text-sm md:text-base text-white/80">{experiment}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-6 lg:mt-0">
              <button className="inline-flex items-center gap-2 text-sm text-[#00F0FF] hover:gap-3 transition-all duration-300 group">
                {aiLabData.ctaText}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
