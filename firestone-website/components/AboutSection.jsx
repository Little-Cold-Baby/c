'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import Logo from './Logo';
import LogoLoop from './LogoLoop';
import { SiTiktok } from 'react-icons/si';
import { FiPhone, FiMapPin } from 'react-icons/fi';

const stats = [
  { value: '10,000+', label: '完成项目' },
  { value: '100+', label: '合作品牌' },
  { value: '8', label: '年行业经验' },
  { value: '98%', label: '客户满意度' },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="关于" className="relative section-padding overflow-hidden">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* 左侧 - Logo + 简介 */}
          <ScrollReveal direction="left">
            <div>
              <div className="mb-10">
                <Logo />
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight">
                让每一刻<br />
                <span className="text-white/30">皆有回响</span>
              </h2>

              <p className="text-white/40 text-sm md:text-base leading-relaxed max-w-md mb-8">
                火石影视扎根武汉，专注活动、会议、赛事、展会等现场影像服务。
                以视频花絮、照片直播、视频直播为核心，我们为每一场值得被记住的现场，
                提供敏捷而克制的视觉叙事。
              </p>

              <div className="flex flex-col gap-3 text-sm text-white/40">
                <div className="flex items-center gap-3">
                  <SiTiktok className="text-gold/60" />
                  <span>82787392170</span>
                </div>
                <div className="flex items-center gap-3">
                  <FiPhone className="text-gold/60" />
                  <span>15588751562 / 13205389528</span>
                </div>
                <div className="flex items-center gap-3">
                  <FiMapPin className="text-gold/60" />
                  <span>中国 · 武汉</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* 右侧 - 数据展示 + 业务介绍 */}
          <ScrollReveal direction="right">
            <div className="space-y-8 md:space-y-12">
              {/* 业务标签 */}
              <div className="flex flex-wrap gap-2">
                {['视频花絮', '照片直播', '视频直播', '活动记录', '赛事影像', '展会拍摄'].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 border border-[#1a1a1a] text-xs tracking-widest text-white/50 hover:border-gold/30 hover:text-gold transition-all duration-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* 数据指标 */}
              <div className="grid grid-cols-2 gap-0" ref={ref}>
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.1 * i }}
                    className="border border-[#111] p-6 md:p-8 -ml-px -mt-px"
                  >
                    <div className="text-3xl md:text-5xl font-bold text-white mb-2 tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs tracking-[0.3em] text-white/30 uppercase">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* 破边界装饰线 */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-64 bg-gradient-to-b from-transparent via-gold/20 to-transparent hidden xl:block" />
      <div className="absolute left-1/4 top-0 w-[1px] h-32 bg-gradient-to-b from-transparent to-gold/10 hidden lg:block" />

      {/* 合作品牌滚动展示 */}
      <div className="mt-24 md:mt-40">
        <div className="text-center mb-10">
          <p className="text-gold text-xs tracking-[0.3em] mb-2">TRUSTED BY</p>
          <p className="text-white/15 text-xs tracking-widest">合作品牌</p>
        </div>
        <LogoLoop
          logos={[
            { node: <span className="text-white/25 text-2xl tracking-[0.1em] font-extrabold whitespace-nowrap">懂车帝</span>, title: '懂车帝' },
            { node: <span className="text-white/25 text-2xl tracking-[0.1em] font-extrabold whitespace-nowrap">京东</span>, title: '京东' },
            { node: <span className="text-white/25 text-2xl tracking-[0.1em] font-extrabold whitespace-nowrap">劲仔</span>, title: '劲仔' },
            { node: <span className="text-white/25 text-2xl tracking-[0.1em] font-extrabold whitespace-nowrap">华为</span>, title: '华为' },
            { node: <span className="text-white/25 text-2xl tracking-[0.1em] font-extrabold whitespace-nowrap">中国体育彩票</span>, title: '中国体育彩票' },
            { node: <span className="text-white/25 text-2xl tracking-[0.1em] font-extrabold whitespace-nowrap">国家电网</span>, title: '国家电网' },
            { node: <span className="text-white/25 text-2xl tracking-[0.1em] font-extrabold whitespace-nowrap">潮宏基</span>, title: '潮宏基' },
            { node: <span className="text-white/25 text-2xl tracking-[0.1em] font-extrabold whitespace-nowrap">万象城</span>, title: '万象城' },
            { node: <span className="text-white/25 text-2xl tracking-[0.1em] font-extrabold whitespace-nowrap">周大福</span>, title: '周大福' },
            { node: <span className="text-white/25 text-2xl tracking-[0.1em] font-extrabold whitespace-nowrap">五菱</span>, title: '五菱' },
            { node: <span className="text-white/25 text-2xl tracking-[0.1em] font-extrabold whitespace-nowrap">东风</span>, title: '东风' },
            { node: <span className="text-white/25 text-2xl tracking-[0.1em] font-extrabold whitespace-nowrap">岚图</span>, title: '岚图' },
          ]}
          speed={45}
          logoHeight={48}
          gap={88}
          hoverSpeed={0}
          fadeOut
          fadeOutColor="#0a0a0a"
          ariaLabel="合作品牌"
        />
      </div>
    </section>
  );
}
