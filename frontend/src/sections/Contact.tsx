import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send } from 'lucide-react';
import { contactConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });
  const [, setFocusedField] = useState<string | null>(null);

  if (!contactConfig.title) return null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll-driven animation timeline
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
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

      // Form fields stagger in
      if (formRef.current) {
        const fields = formRef.current.querySelectorAll('.form-field');
        scrollTl.fromTo(
          fields,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.15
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative h-screen w-full overflow-hidden"
      style={{ backgroundColor: '#05060B' }}
    >
      <div className="relative h-full w-full flex items-center justify-center px-4 md:px-8 lg:px-12">
        <div className="relative w-full max-w-[1400px] h-[72vh] flex flex-col lg:flex-row gap-4 lg:gap-6">
          {/* Left portrait card */}
          <div
            ref={leftCardRef}
            className="glass-card overflow-hidden lg:w-[34vw] h-[30vh] lg:h-full relative"
            style={{ willChange: 'transform, opacity' }}
          >
            <img
              src={contactConfig.image}
              alt="Contact"
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0.85) saturate(0.9)' }}
            />
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.05) 0%, transparent 50%)' }}
            />
          </div>

          {/* Right form card */}
          <div
            ref={rightCardRef}
            className="glass-card lg:w-[50vw] h-auto lg:h-full flex flex-col justify-between p-6 md:p-10 lg:p-12 relative overflow-y-auto"
            style={{ willChange: 'transform, opacity' }}
          >
            {/* Title */}
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3">
                {contactConfig.title}
              </h2>
              <p className="text-base md:text-lg text-[#A7B0C8]">
                {contactConfig.subtitle}
              </p>
            </div>

            {/* Form */}
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="mt-6 lg:mt-0 space-y-4 lg:space-y-5"
            >
              {/* Name & Email row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <div className="form-field relative">
                  <label className="block text-xs text-[#A7B0C8] mb-1.5">
                    {contactConfig.nameLabel}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#00F0FF] transition-colors duration-300"
                    required
                  />
                </div>

                {/* Email */}
                <div className="form-field relative">
                  <label className="block text-xs text-[#A7B0C8] mb-1.5">
                    {contactConfig.emailLabel}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#00F0FF] transition-colors duration-300"
                    required
                  />
                </div>
              </div>

              {/* Project Type */}
              <div className="form-field relative">
                <label className="block text-xs text-[#A7B0C8] mb-1.5">
                  {contactConfig.projectTypeLabel}
                </label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('projectType')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#00F0FF] transition-colors duration-300 appearance-none cursor-pointer"
                >
                  <option value="" className="bg-[#0B0F1C]">
                    {contactConfig.projectTypePlaceholder}
                  </option>
                  {contactConfig.projectTypeOptions.map((option) => (
                    <option key={option.value} value={option.value} className="bg-[#0B0F1C]">
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="form-field relative">
                <label className="block text-xs text-[#A7B0C8] mb-1.5">
                  {contactConfig.messageLabel}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#00F0FF] transition-colors duration-300 resize-none"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="btn-accent w-full md:w-auto flex items-center justify-center gap-2 mt-4"
              >
                {contactConfig.submitButtonText}
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
