import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus } from 'lucide-react';
import { useAppContent } from '../context/AppContext';

gsap.registerPlugin(ScrollTrigger);

export function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  const { data } = useAppContent();
  const faqData = data?.faq;

  if (!faqData?.title || !faqData?.faqs || faqData.faqs.length === 0) return null;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        const tl = gsap.timeline();

        // Title
        tl.fromTo(
          titleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out' }
        );

        // FAQ items stagger
        itemsRef.current.forEach((item) => {
          if (item) {
            tl.fromTo(
              item,
              { y: 30, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
              `-=0.4`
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
  }, [faqData]);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = faqData.faqs || [];

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative py-20 md:py-32 overflow-hidden"
      style={{ backgroundColor: '#05060B' }}
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Section title */}
        <h2
          ref={titleRef}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center mb-16 md:mb-20"
        >
          {faqData.title}
        </h2>

        {/* FAQ items */}
        <div className="space-y-4">
          {faqs.map((faq: any, index: number) => (
            <div
              key={faq.id || index}
              ref={(el) => {
                itemsRef.current[index] = el;
              }}
              className="glass-card overflow-hidden"
            >
              {/* Question */}
              <button
                className={`w-full px-6 py-5 md:px-8 md:py-6 flex items-center justify-between text-left transition-all duration-300 ${openIndex === index
                    ? 'bg-white/5'
                    : 'hover:bg-white/[0.02]'
                  }`}
                onClick={() => toggleItem(index)}
              >
                <h3
                  className={`text-base md:text-lg text-white pr-8 transition-all duration-200 ${openIndex === index ? 'font-semibold' : 'font-normal'
                    }`}
                >
                  {faq.question}
                </h3>

                {/* Plus icon */}
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full border border-white/30 flex items-center justify-center transition-all duration-300 ${openIndex === index
                      ? 'bg-[#00F0FF] border-[#00F0FF] rotate-45'
                      : 'hover:border-white'
                    }`}
                >
                  <Plus className={`w-4 h-4 ${openIndex === index ? 'text-black' : 'text-white'}`} />
                </div>
              </button>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${openIndex === index
                    ? 'max-h-[500px] opacity-100'
                    : 'max-h-0 opacity-0'
                  }`}
              >
                <div className="px-6 pb-6 md:px-8 md:pb-8">
                  <p className="text-base text-[#A7B0C8] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
