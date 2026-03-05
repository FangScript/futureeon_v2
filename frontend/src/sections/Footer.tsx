import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail, Linkedin, Twitter } from 'lucide-react';
import { useAppContent } from '../context/AppContext';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const copyrightRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  const { data } = useAppContent();
  const footerData = data?.footer;

  if (!footerData?.copyright) return null;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 90%',
      onEnter: () => {
        const tl = gsap.timeline();

        // Marquee fade in
        tl.fromTo(
          marqueeRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1, ease: 'power2.out' }
        );

        // Links fade in
        tl.fromTo(
          linksRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
          '-=0.5'
        );

        // Copyright fade up
        tl.fromTo(
          copyrightRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.3'
        );
      },
      once: true,
    });
    triggersRef.current.push(trigger);

    return () => {
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
    };
  }, [footerData]);

  const marqueeText = footerData.marqueeText || '';
  const highlightChars = footerData.marqueeHighlightChars || [];

  return (
    <footer
      ref={sectionRef}
      className="relative pt-16 md:pt-24 pb-8 overflow-hidden"
      style={{ backgroundColor: '#05060B' }}
    >
      {/* Large wordmark background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="text-[20vw] font-bold text-white/[0.02] whitespace-nowrap">
          FUTUREON
        </span>
      </div>

      {/* Marquee section */}
      <div
        ref={marqueeRef}
        className="relative mb-12 md:mb-20 overflow-hidden"
      >
        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-[#05060B] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-[#05060B] to-transparent z-10" />

        {/* Marquee content */}
        <div className="marquee-container">
          <div className="marquee-content flex items-center gap-6 md:gap-8 text-4xl md:text-6xl lg:text-7xl font-bold whitespace-nowrap">
            {[...Array(4)].map((_, i) => (
              <span key={i} className="flex items-center gap-6 md:gap-8">
                {marqueeText.split('').map((char: string, j: number) => (
                  <span
                    key={j}
                    className={
                      highlightChars.includes(char)
                        ? 'text-[#00F0FF]'
                        : 'text-white/10'
                    }
                  >
                    {char}
                  </span>
                ))}
                <span className="text-white/10 mx-2 md:mx-4">&bull;</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <div
          ref={linksRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-8 mb-12 md:mb-16"
        >
          {/* Column 1 - Nav links */}
          <div className="space-y-3">
            {footerData.navLinks1?.map((link: any) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-sm text-[#A7B0C8] hover:text-[#00F0FF] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Column 2 - More links */}
          <div className="space-y-3">
            {footerData.navLinks2?.map((link: any) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-sm text-[#A7B0C8] hover:text-[#00F0FF] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Column 3 - Contact */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <a
              href={`mailto:${footerData.contactEmail}`}
              className="flex items-center gap-2 text-sm text-[#A7B0C8] hover:text-[#00F0FF] transition-colors duration-300"
            >
              <Mail className="w-4 h-4" />
              {footerData.contactEmail || "hello@futureon.ai"}
            </a>
            <div className="flex items-center gap-4 pt-2">
              <a href={footerData.socialLinks?.[0]?.url || "#"} className="text-[#A7B0C8] hover:text-[#00F0FF] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href={footerData.socialLinks?.[1]?.url || "#"} className="text-[#A7B0C8] hover:text-[#00F0FF] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 4 - CTA */}
          <div className="col-span-2 md:col-span-1 md:text-right">
            <a
              href={footerData.ctaHref || "#contact"}
              className="inline-flex items-center gap-2 text-lg md:text-xl font-semibold text-white hover:text-[#00F0FF] transition-colors duration-300 group"
            >
              {footerData.ctaText || "Let's Talk"}
              <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-[#00F0FF] group-hover:bg-[#00F0FF]/10 transition-all duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div
          ref={copyrightRef}
          className="pt-6 md:pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3"
        >
          <p className="text-xs md:text-sm text-white/40">
            {footerData.copyright}
          </p>
          <p className="text-xs md:text-sm text-white/30">
            {footerData.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
