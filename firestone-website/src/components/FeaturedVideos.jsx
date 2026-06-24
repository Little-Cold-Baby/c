import { useRef, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import BorderGlow from './BorderGlow';
import { FiPlay, FiPause, FiArrowUpRight } from 'react-icons/fi';

const projects = [
  { title: '就「潮」这看', client: '品牌形象片', category: '宣传片', year: '2025', video: '/videos/就「潮」这看.mp4' },
  { title: '菱感派对', client: '活动记录', category: '活动', year: '2025', video: '/videos/菱感派对.mp4' },
  { title: '品鉴会', client: '活动记录', category: '活动', year: '2025', video: '/videos/品鉴会.mp4' },
  { title: '技能大赛', client: '赛事记录', category: '活动', year: '2025', video: '/videos/技能大赛跳舞.mp4' },
  { title: '科技会议', client: '会议记录', category: '会议', year: '2025', video: '/videos/科技会议.mp4' },
  { title: '中国体育彩票', client: '品牌广告', category: '广告', year: '2025', video: '/videos/中国体育彩票.mp4' },
];

function VideoCard({ project, index, isInView, isActive, onActivate }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);

  // 外部切走了当前视频，自动暂停
  if (!isActive && playing && videoRef.current) {
    videoRef.current.pause();
    setPlaying(false);
  }

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      onActivate();
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  }, [onActivate]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.15 * index }}
      className="aspect-video"
    >
      <BorderGlow
        edgeSensitivity={25}
        glowColor="45 80 60"
        backgroundColor="#0f0f0f"
        borderRadius={4}
        glowRadius={48}
        glowIntensity={1.2}
        coneSpread={20}
        colors={['#c9a96e', '#8b7330', '#5c4a1e']}
        fillOpacity={0.3}
        className="h-full"
      >
        <div
          className="relative w-full h-full overflow-hidden cursor-pointer"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onClick={togglePlay}
        >
          {project.video ? (
            <video
              ref={videoRef}
              loop
              playsInline
              preload="metadata"
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src={project.video} type={project.video.endsWith('.mov') ? 'video/quicktime' : 'video/mp4'} />
            </video>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#151515] to-[#0f0f0f]" />
          )}

          {(hover || !playing) && (
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className={`w-16 h-16 rounded-full border flex items-center justify-center transition-all duration-500 ${
                playing ? 'border-white/5 bg-black/40 opacity-0 group-hover:opacity-100' : 'border-white/20 bg-black/30'
              }`}>
                {playing ? (
                  <FiPause className="text-white/70" size={22} />
                ) : (
                  <FiPlay className="text-white/60 ml-1" size={22} />
                )}
              </div>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80 pointer-events-none" />

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 pointer-events-none">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[10px] tracking-[0.2em] text-gold/60 uppercase">{project.category}</span>
              <span className="w-px h-3 bg-white/10" />
              <span className="text-[10px] tracking-[0.2em] text-white/30">{project.year}</span>
            </div>
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight mb-1">
              {project.title}
            </h3>
            <p className="text-white/30 text-xs md:text-sm tracking-wider">{project.client}</p>
          </div>

          <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
            <FiArrowUpRight className="text-gold/60" />
          </div>
        </div>
      </BorderGlow>
    </motion.div>
  );
}

export default function FeaturedVideos() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [activeIndex, setActiveIndex] = useState(null);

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
            <span className="hidden md:block text-white/10 text-sm tracking-widest">
              VIEW ALL →
            </span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6" ref={ref}>
          {projects.map((project, i) => (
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
          <button className="px-8 py-3 border border-white/10 text-white/40 text-sm tracking-[0.2em] hover:border-gold/30 hover:text-gold transition-all">
            查看全部项目
          </button>
        </div>
      </div>
    </section>
  );
}
