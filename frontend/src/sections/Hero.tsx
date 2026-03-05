import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAppContent } from '../context/AppContext';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  const { data } = useAppContent();
  const heroData = data?.hero;

  if (!heroData?.title) return null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entry animation on load
      const tl = gsap.timeline({ delay: 0.3 });

      // Left card slides in from left
      tl.fromTo(
        leftCardRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, ease: 'expo.out' }
      );

      // Right card slides in from right
      tl.fromTo(
        rightCardRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, ease: 'expo.out' },
        '-=1.0'
      );

      // Headline words animation
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        tl.fromTo(
          words,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.04,
            ease: 'power2.out',
          },
          '-=0.6'
        );
      }

      // CTA button
      tl.fromTo(
        ctaRef.current,
        { y: 16, scale: 0.96, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([leftCardRef.current, rightCardRef.current], {
              opacity: 1,
              x: 0,
              rotateY: 0,
            });
          },
        },
      });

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

  // Split headline into words safely
  const headlineWords = heroData.title ? heroData.title.split(' ') : [];

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-screen w-full overflow-hidden"
      style={{ backgroundColor: '#05060B' }}
    >
      {/* Content container */}
      <div className="relative h-full w-full flex items-center justify-center px-4 md:px-8 lg:px-12">
        <div className="relative w-full max-w-[1400px] h-[72vh] flex flex-col lg:flex-row gap-4 lg:gap-6">
          {/* Left portrait card */}
          <div
            ref={leftCardRef}
            className="glass-card overflow-hidden lg:w-[34vw] h-[40vh] lg:h-full relative"
            style={{ willChange: 'transform, opacity' }}
          >
            <img
              src={heroData.backgroundImage}
              alt={data?.siteSettings?.title || "Hero"}
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0.85) saturate(0.9)' }}
            />
            {/* Subtle cyan overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.05) 0%, transparent 50%)' }}
            />
          </div>

          {/* Right headline card */}
          <div
            ref={rightCardRef}
            className="glass-card lg:w-[50vw] h-auto lg:h-full flex flex-col justify-between p-6 md:p-10 lg:p-12 relative"
            style={{ willChange: 'transform, opacity' }}
          >
            {/* Micro label */}
            <div className="micro-label mb-4">FUTUREON</div>

            {/* Headline */}
            <div className="flex-1 flex flex-col justify-center">
              <h1
                ref={headlineRef}
                className="text-3xl md:text-4xl lg:text-5xl xl:text-[56px] font-bold text-white leading-[1.05] tracking-tight mb-6"
              >
                {headlineWords.map((word: string, i: number) => (
                  <span key={i} className="word inline-block mr-[0.25em]">
                    {word}
                  </span>
                ))}
              </h1>

              {/* Subtitle */}
              <p className="text-base md:text-lg text-[#A7B0C8] leading-relaxed max-w-xl">
                {heroData.subtitle}
              </p>
            </div>

            {/* CTA buttons */}
            <div ref={ctaRef} className="mt-6 lg:mt-0">
              <button className="btn-accent flex items-center gap-2 text-sm md:text-base">
                Book a Strategy Call
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#works"
                className="inline-block mt-4 text-sm text-[#A7B0C8] hover:text-[#00F0FF] transition-colors duration-300"
              >
                View case studies →
              </a>
            </div>
          </div>
        </div>
      </div>

      {heroData.servicesLabel && (
        <div
          className="absolute left-4 md:left-8 bottom-24 md:bottom-32 z-30 hidden lg:flex flex-col items-center gap-4"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          <span className="text-xs text-white/40 tracking-widest font-mono">
            {heroData.servicesLabel}
          </span>
        </div>
      )}

      {heroData.copyright && (
        <div className="absolute right-4 md:right-8 bottom-4 md:bottom-8 z-30">
          <span className="text-xs text-white/30 font-mono">{heroData.copyright}</span>
        </div>
      )}
    </section>
  );
}
