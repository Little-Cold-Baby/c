'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';
import DarkVeil from './DarkVeil';

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden flex items-center justify-center"
      style={{ height: '100vh', height: '100dvh' }}
    >
      {/* DarkVeil WebGL 背景 */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <DarkVeil
          hueShift={243}
          noiseIntensity={0.11}
          scanlineIntensity={0.81}
          scanlineFrequency={4.5}
          speed={1.2}
          warpAmount={0.15}
        />
        <div className="absolute inset-0 bg-[#0a0a0a]/40" />
      </motion.div>

      {/* 内容 */}
      <motion.div style={{ opacity }} className="relative z-10 text-center px-4">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-gold text-xs md:text-sm tracking-[0.4em] mb-6 md:mb-8"
        >
          FIRESTONE FILMS
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white leading-none"
        >
          <span className="block">火石</span>
          <span className="block bg-gradient-to-b from-white to-white/30 bg-clip-text text-transparent">
            影视
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-8 md:mt-12 text-base md:text-lg text-white/40 tracking-widest max-w-xl mx-auto leading-relaxed"
        >
          用影像讲述品牌故事 · 专注高端影视制作
        </motion.p>
      </motion.div>

      {/* 底部滚动提示 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] tracking-[0.3em] text-white/20">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiArrowDown className="text-white/20 text-lg" />
        </motion.div>
      </motion.div>
    </section>
  );
}
