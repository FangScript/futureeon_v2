import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';
import { useAppContent } from '../context/AppContext';

gsap.registerPlugin(ScrollTrigger);

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  const { data } = useAppContent();
  const testimonialsData = data?.testimonials;

  if (!testimonialsData?.title || !testimonialsData?.testimonials || testimonialsData.testimonials.length === 0) return null;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Entry animation
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        const tl = gsap.timeline();

        // Title
        tl.fromTo(
          titleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' }
        );

        // Cards rise
        cardsRef.current.forEach((card, i) => {
          if (card) {
            tl.fromTo(
              card,
              {
                y: 50,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'expo.out',
              },
              `-=${0.6 - i * 0.15}`
            );

            // Avatar pop
            const avatar = card.querySelector('.avatar');
            if (avatar) {
              tl.fromTo(
                avatar,
                { scale: 0.8, opacity: 0 },
                {
                  scale: 1,
                  opacity: 1,
                  duration: 0.5,
                  ease: 'elastic.out(1, 0.5)',
                },
                '-=0.5'
              );
            }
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
  }, [testimonialsData]);

  const testimonials = testimonialsData.testimonials || [];

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative py-20 md:py-32 overflow-hidden"
      style={{ backgroundColor: '#05060B' }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Section title */}
        <h2
          ref={titleRef}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center mb-16 md:mb-20"
        >
          {testimonialsData.title}
        </h2>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial: any, index: number) => (
            <div
              key={testimonial.id || index}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="glass-card p-6 md:p-8 lg:p-10 group hover:scale-[1.01] transition-transform duration-300"
            >
              {/* Quote mark */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-[#00F0FF] opacity-20" />

              {/* Quote text */}
              <p className="text-base md:text-lg text-white/80 leading-relaxed mb-8 relative z-10">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="avatar w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-[#00F0FF]/30 flex-shrink-0">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div>
                  <h4 className="text-base font-medium text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-[#A7B0C8]">
                    {testimonial.title}
                  </p>
                </div>
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[28px]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/5 to-transparent rounded-[28px]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
