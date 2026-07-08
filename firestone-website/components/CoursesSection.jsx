'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { FiTrendingUp, FiRefreshCw, FiMessageCircle, FiGift } from 'react-icons/fi';

const advantages = [
  {
    icon: <FiTrendingUp />,
    number: '01',
    title: '前沿技术',
    desc: '火石团队持续进步，不断提供行业内最先进、客户最认可的技术。',
  },
  {
    icon: <FiRefreshCw />,
    number: '02',
    title: '免费复训',
    desc: '一年内免费实训，欢迎老学员随时回家巩固提升。',
  },
  {
    icon: <FiMessageCircle />,
    number: '03',
    title: '终身陪伴',
    desc: '团队服务永久线上咨询，保障后期发展；火石案例可提供学员接单使用。',
  },
  {
    icon: <FiGift />,
    number: '04',
    title: '豪华赠礼',
    desc: '百款插件、音乐音效包、高质感 LUT 全部免费赠送，即学即用。',
  },
];

export default function CoursesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="线下课" className="relative section-padding">
      <div className="container-wide">
        <ScrollReveal className="mb-16 md:mb-28">
          <div>
            <p className="text-gold text-xs tracking-[0.3em] mb-6">OFFLINE COURSES</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              线下<span className="text-white/20">课</span>
            </h2>
            <p className="text-white/30 text-sm md:text-base max-w-xl">
              不止于教学 — 我们用真实的商业案例和持续的陪伴，帮你从入门走向专业。
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1a1a1a]" ref={ref}>
          {advantages.map((item, i) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i }}
              className="group bg-[#0c0c0c] p-12 md:p-16 lg:p-20 relative overflow-hidden"
            >
              {/* 背景大号数字 */}
              <span className="absolute -bottom-4 -right-2 text-8xl font-black text-white/[0.02] select-none leading-none">
                {item.number}
              </span>

              {/* 图标 + 标题并排 */}
              <div className="flex items-center gap-6 mb-6">
                <div className="w-12 h-12 border border-[#1a1a1a] flex items-center justify-center text-gold/60 group-hover:border-gold/30 group-hover:text-gold group-hover:bg-gold/[0.03] transition-all duration-500 flex-shrink-0">
                  <span className="text-lg">{item.icon}</span>
                </div>
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight group-hover:text-gold/80 transition-colors">
                  {item.title}
                </h3>
              </div>

              <p className="text-white/80 text-base md:text-lg leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
                {item.desc}
              </p>

              {/* 顶部装饰线 */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/[0.03] to-transparent group-hover:via-gold/10 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
