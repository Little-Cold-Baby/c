'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useInView } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import ScrollReveal from '@/components/ScrollReveal';
import VideoCard from '@/components/VideoCard';
import { videos } from '@/data/videos';

export default function AllVideosPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="relative min-h-screen bg-[#0a0a0a] section-padding">
      <div className="container-wide">
        <ScrollReveal className="mb-12 md:mb-20">
          <div className="flex items-center gap-6 mb-8">
            <Link
              href="/"
              className="flex items-center gap-2 text-white/40 hover:text-gold transition-colors"
            >
              <FiArrowLeft size={18} />
              <span className="text-sm tracking-[0.2em]">返回</span>
            </Link>
          </div>
          <div>
            <p className="text-gold text-xs tracking-[0.3em] mb-4">BEHIND THE SCENES</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              全部视频<span className="text-white/20">花絮</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6" ref={ref}>
          {videos.map((project, i) => (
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
      </div>
    </section>
  );
}
