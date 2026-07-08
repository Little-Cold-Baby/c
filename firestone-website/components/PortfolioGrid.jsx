import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { FiArrowUpRight } from 'react-icons/fi';

const works = [
  { title: '光影叙事', category: '品牌形象片', span: 'col-span-1 md:col-span-2 md:row-span-2', aspect: 'aspect-[4/3] md:aspect-auto' },
  { title: '城市脉动', category: '纪录片', span: 'col-span-1', aspect: 'aspect-[4/5]' },
  { title: '速度美学', category: '广告片', span: 'col-span-1', aspect: 'aspect-[16/9]' },
  { title: '匠心之作', category: '宣传片', span: 'col-span-1 md:col-span-2', aspect: 'aspect-[21/9]' },
  { title: '无界', category: '实验短片', span: 'col-span-1', aspect: 'aspect-[3/4]' },
  { title: '未来已来', category: 'MV', span: 'col-span-1', aspect: 'aspect-[3/4]' },
];

export default function PortfolioGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className="relative section-padding">
      <div className="container-wide">
        <ScrollReveal className="mb-12 md:mb-20">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-gold text-xs tracking-[0.3em] mb-4">PORTFOLIO</p>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                作品<span className="text-white/20">集</span>
              </h2>
            </div>
            <p className="hidden md:block text-white/20 text-xs tracking-widest max-w-xs text-right leading-relaxed">
              每一帧都是我们对品质的极致追求
            </p>
          </div>
        </ScrollReveal>

        {/* 非对称网格 */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[240px]"
        >
          {works.map((work, i) => (
            <motion.div
              key={work.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className={`${work.span} ${work.aspect} md:aspect-auto group relative bg-[#111] overflow-hidden cursor-pointer`}
            >
              {/* 占位图 */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#151515] to-[#0c0c0c]">
                <div className="absolute inset-0 opacity-5"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(201,169,110,0.1) 2px, rgba(201,169,110,0.1) 3px)',
                  }}
                />
              </div>

              {/* Hover 信息层 */}
              <div className="absolute inset-0 bg-[#0a0a0a]/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-8">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-[10px] tracking-[0.2em] text-gold/60 mb-2 uppercase">{work.category}</p>
                  <h3 className="text-xl md:text-2xl font-bold mb-2 tracking-tight">{work.title}</h3>
                  <FiArrowUpRight className="text-gold/40 mt-2" />
                </div>
              </div>

              {/* 标题浮层 */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 group-hover:opacity-0 transition-opacity duration-300">
                <h3 className="text-lg md:text-xl font-bold tracking-tight">{work.title}</h3>
                <p className="text-xs text-white/20 tracking-wider mt-1">{work.category}</p>
              </div>

              {/* 顶部装饰线 */}
              <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
