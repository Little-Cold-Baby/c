'use client';
import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { FiPhone, FiMapPin, FiArrowUpRight } from 'react-icons/fi';
import { FaWeixin, FaWeibo } from 'react-icons/fa';
import { SiTiktok } from 'react-icons/si';

export default function FooterContact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [showConsult, setShowConsult] = useState(false);

  return (
    <section
      id="联系"
      className="relative flex items-center bg-[#080808] overflow-hidden"
      style={{ minHeight: '100vh', minHeight: '100dvh' }}
    >
      {/* 背景纹理 */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
      {/* 光效 */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gold/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-wide w-full py-20 md:py-0 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          {/* 左侧 - 大标题 + 信息 */}
          <ScrollReveal direction="left">
            <div>
              <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none mb-8">
                <span className="block">联系</span>
                <span className="block bg-gradient-to-b from-white/60 to-white/10 bg-clip-text text-transparent">
                  我们
                </span>
              </h2>

              <p className="text-white/30 text-sm md:text-base leading-relaxed max-w-sm mb-12">
                每个品牌都有独特的故事。让我们用影像，为你的品牌讲述一个值得被记住的故事。
              </p>

              <div className="flex flex-col gap-5 text-white/40 text-sm">
                <div className="flex items-center gap-4 hover:text-gold transition-colors cursor-pointer group">
                  <span className="w-8 h-8 border border-[#222] flex items-center justify-center group-hover:border-gold/30 transition-colors">
                    <SiTiktok size={14} />
                  </span>
                  <span>82787392170</span>
                </div>
                <div className="flex items-center gap-4 hover:text-gold transition-colors cursor-pointer group">
                  <span className="w-8 h-8 border border-[#222] flex items-center justify-center group-hover:border-gold/30 transition-colors">
                    <FiPhone size={14} />
                  </span>
                  <span>15588751562 / 13205389528</span>
                </div>
                <div className="flex items-center gap-4 hover:text-gold transition-colors cursor-pointer group">
                  <span className="w-8 h-8 border border-[#222] flex items-center justify-center group-hover:border-gold/30 transition-colors">
                    <FiMapPin size={14} />
                  </span>
                  <span>中国 · 湖北省武汉市</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* 右侧 - CTA + 社交媒体 */}
          <ScrollReveal direction="right" delay={0.2}>
            <div className="lg:pl-8">
              <div ref={ref}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.8 }}
                  className="border border-[#1a1a1a] p-8 md:p-12 mb-8"
                >
                  <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-4">
                    开启合作
                  </h3>
                  <p className="text-white/30 text-sm leading-relaxed mb-8">
                    留下你的需求，我们会在24小时内与你取得联系，
                    安排项目会议。
                  </p>
                  <button
                    onClick={() => setShowConsult(true)}
                    className="w-full py-4 border border-gold/40 text-gold text-sm tracking-[0.2em] hover:bg-gold/10 transition-all duration-300 flex items-center justify-center gap-2 group"
                  >
                    立即咨询
                    <FiArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </motion.div>

                {/* 社交媒体 */}
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 border border-[#1a1a1a] flex items-center justify-center text-white/30 hover:text-gold hover:border-gold/30 transition-all">
                    <FaWeixin size={18} />
                  </a>
                  <a href="#" className="w-12 h-12 border border-[#1a1a1a] flex items-center justify-center text-white/30 hover:text-gold hover:border-gold/30 transition-all">
                    <FaWeibo size={18} />
                  </a>
                  <a href="#" className="w-12 h-12 border border-[#1a1a1a] flex items-center justify-center text-white/30 hover:text-gold hover:border-gold/30 transition-all">
                    <SiTiktok size={18} />
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* 底部版权 */}
        <div className="mt-20 md:mt-32 pt-8 border-t border-[#111] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/15 tracking-widest">
          <span>© 2025 火石影视 Firestone Films. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/40 transition-colors">隐私政策</a>
            <a href="#" className="hover:text-white/40 transition-colors">服务条款</a>
          </div>
        </div>
      </div>

      {/* 立即咨询弹窗 */}
      {showConsult && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-sm"
          onClick={() => setShowConsult(false)}
        >
          <img
            src="/images/contact/qrcode.JPG"
            alt="立即咨询"
            className="max-w-[80vw] max-h-[80vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute top-6 right-6 w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all text-xl"
            onClick={() => setShowConsult(false)}
          >
            ×
          </button>
        </div>
      )}
    </section>
  );
}
