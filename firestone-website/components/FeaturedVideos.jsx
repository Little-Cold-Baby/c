'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { useInView } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import VideoCard from './VideoCard';
import { videos } from '../data/videos';

export default function FeaturedVideos() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [activeIndex, setActiveIndex] = useState(null);
  const featured = videos.slice(0, 6);

  return (
    <section id="作品" className="relative section-padding bg-[#0c0c0c]">
      <div className="container-wide">
        <ScrollReveal className="mb-12 md:mb-20">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-gold text-xs tracking-[0.3em] mb-4">BEHIND THE SCENES</p>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                视频<span className="text-white/20">花絮</span>
              </h2>
            </div>
            <Link href="/videos" className="hidden md:flex items-center gap-2 text-white/40 hover:text-gold transition-colors text-sm tracking-widest group">
              更多 <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6" ref={ref}>
          {featured.map((project, i) => (
            <VideoCard
              key={project.title}
              project={project}
              index={i}
              isInView={isInView}
              isActive={activeIndex === i}
              onActivate={() => setActiveIndex(i)}
            />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link href="/videos" className="inline-block px-8 py-3 border border-white/10 text-white/40 text-sm tracking-[0.2em] hover:border-gold/30 hover:text-gold transition-all">
            更多
          </Link>
        </div>
      </div>
    </section>
  );
}
