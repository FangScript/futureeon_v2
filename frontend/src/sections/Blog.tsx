import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Clock, Calendar } from 'lucide-react';
import { useAppContent } from '../context/AppContext';

gsap.registerPlugin(ScrollTrigger);

export function Blog() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const postsRef = useRef<(HTMLDivElement | null)[]>([]);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  const { data } = useAppContent();
  const blogData = data?.blog;

  if (!blogData?.title || !blogData?.posts || blogData.posts.length === 0) return null;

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

        // Description fade
        tl.fromTo(
          descRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
          '-=0.4'
        );

        // Posts reveal
        postsRef.current.forEach((post, i) => {
          if (post) {
            tl.fromTo(
              post,
              { y: 40, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out' },
              `-=${0.5 - i * 0.1}`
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
  }, [blogData]);

  const posts = blogData.posts || [];

  return (
    <section
      ref={sectionRef}
      id="blog"
      className="relative py-20 md:py-32 overflow-hidden"
      style={{ backgroundColor: '#05060B' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 md:mb-16">
          <div>
            <h2
              ref={titleRef}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
            >
              {blogData.title}
            </h2>
            <p
              ref={descRef}
              className="text-lg text-[#A7B0C8] max-w-xl"
            >
              {blogData.subtitle}
            </p>
          </div>

          <button
            className="hidden lg:flex items-center gap-2 text-base text-[#A7B0C8] hover:text-[#00F0FF] transition-colors duration-300 mt-8 lg:mt-0 group"
          >
            {blogData.allPostsLabel}
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>

        {/* Blog posts grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {posts.map((post: any, index: number) => (
            <div
              key={post.id || index}
              ref={(el) => {
                postsRef.current[index] = el;
              }}
              className="group cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[16/9] overflow-hidden mb-6 rounded-[20px]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ filter: 'brightness(0.8) saturate(0.9)' }}
                />

                {/* Category tag */}
                <div className="absolute top-4 left-4 px-3 py-1.5 glass rounded-full">
                  <span className="text-xs text-white font-medium">
                    {post.category}
                  </span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#00F0FF]/0 group-hover:bg-[#00F0FF]/5 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div>
                {/* Meta */}
                <div className="flex items-center gap-4 mb-3 text-sm text-[#A7B0C8]">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {blogData.readTimePrefix || 'Read time: '}{post.readTime}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-semibold text-white mb-2 group-hover:text-[#00F0FF] transition-colors duration-300">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-[#A7B0C8] leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                {/* Read more */}
                <div className="flex items-center gap-2 text-sm text-[#A7B0C8] group-hover:text-[#00F0FF] transition-colors duration-300">
                  {blogData.readMoreLabel}
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
