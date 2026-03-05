import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { useAppContent } from '../context/AppContext';

gsap.registerPlugin(ScrollTrigger);

export function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [animatedPrices, setAnimatedPrices] = useState<number[]>([]);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  const { data } = useAppContent();
  const pricingData = data?.pricing;

  if (!pricingData?.title || !pricingData?.plans || pricingData.plans.length === 0) return null;

  const plans = pricingData.plans;

  useEffect(() => {
    setAnimatedPrices(new Array(plans.length).fill(0));

    const section = sectionRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        const tl = gsap.timeline();

        // Title fade up
        tl.fromTo(
          titleRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out' }
        );

        // Subtitle
        tl.fromTo(
          subtitleRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.4'
        );

        // Cards entry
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
              `-=${0.6 - i * 0.1}`
            );

            // Features stagger
            const features = card.querySelectorAll('.feature-item');
            tl.fromTo(
              features,
              { x: -10, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 0.4,
                stagger: 0.05,
                ease: 'power2.out',
              },
              '-=0.4'
            );
          }
        });

        // Animate price counters
        plans.forEach((plan: any, i: number) => {
          if (plan.price === 0) return;
          const obj = { value: 0 };
          gsap.to(obj, {
            value: plan.price,
            duration: 1.2,
            delay: 0.5,
            ease: 'power2.out',
            onUpdate: () => {
              setAnimatedPrices((prev) => {
                const newPrices = [...prev];
                newPrices[i] = Math.round(obj.value);
                return newPrices;
              });
            },
          });
        });
      },
      once: true,
    });
    triggersRef.current.push(trigger);

    return () => {
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, [pricingData, plans.length]);

  const handleCardHover = (index: number, isEntering: boolean) => {
    const card = cardsRef.current[index];
    if (!card) return;

    if (isEntering) {
      gsap.to(card, {
        y: -8,
        boxShadow: '0 30px 60px rgba(0,0,0,0.5), 0 0 30px rgba(0, 240, 255, 0.1)',
        duration: 0.4,
        ease: 'expo.out',
      });
    } else {
      gsap.to(card, {
        y: 0,
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
        duration: 0.4,
        ease: 'power2.out',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="relative py-20 md:py-32 overflow-hidden"
      style={{ backgroundColor: '#05060B' }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2
            ref={titleRef}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
          >
            {pricingData.title}
          </h2>
          <p ref={subtitleRef} className="text-lg text-[#A7B0C8]">
            {pricingData.subtitle}
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan: any, index: number) => (
            <div
              key={plan.id || index}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className={`glass-card p-6 md:p-8 relative ${plan.featured ? 'border-[#00F0FF]/30' : ''
                }`}
              style={{
                willChange: 'transform, box-shadow',
              }}
              onMouseEnter={() => handleCardHover(index, true)}
              onMouseLeave={() => handleCardHover(index, false)}
            >
              {/* Featured badge */}
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#00F0FF] text-[#05060B] text-xs font-semibold rounded-full">
                  Most Popular
                </div>
              )}

              {/* Plan name */}
              <h3 className="text-lg font-semibold text-white/80 mb-4">
                {plan.name}
              </h3>

              {/* Price */}
              <div className="mb-6">
                <span className="text-3xl md:text-4xl font-bold text-white tabular-nums">
                  {plan.price === 0 ? 'Custom' : `$${(animatedPrices[index] || 0).toLocaleString()}`}
                </span>
                <span className="text-sm text-[#A7B0C8] ml-2">
                  {plan.unit !== 'custom' && `/ ${plan.unit}`}
                </span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature: string, i: number) => (
                  <li
                    key={i}
                    className="feature-item flex items-center gap-3 text-sm text-[#A7B0C8]"
                  >
                    <Check className="w-4 h-4 flex-shrink-0 text-[#00F0FF]" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-3 text-sm font-semibold rounded-lg transition-all duration-300 ${plan.featured
                    ? 'bg-[#00F0FF] text-[#05060B] hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                  }`}
              >
                {pricingData.ctaButtonText || "Choose Plan"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
