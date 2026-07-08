'use client';
import { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiPause } from 'react-icons/fi';
import BorderGlow from './BorderGlow';

export default function VideoCard({ project, index, isInView, isActive, onActivate }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);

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
          <video
            ref={videoRef}
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={project.video} type={project.video.endsWith('.mov') ? 'video/quicktime' : 'video/mp4'} />
          </video>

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
        </div>
      </BorderGlow>
    </motion.div>
  );
}
