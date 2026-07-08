'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function ScrollReveal({ children, className = '', direction = 'up', delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const directionMap = {
    up: { start: { y: 60, opacity: 0 }, end: { y: 0, opacity: 1 } },
    left: { start: { x: -60, opacity: 0 }, end: { x: 0, opacity: 1 } },
    right: { start: { x: 60, opacity: 0 }, end: { x: 0, opacity: 1 } },
    none: { start: { opacity: 0 }, end: { opacity: 1 } },
  };

  const { start, end } = directionMap[direction];

  return (
    <motion.div
      ref={ref}
      initial={start}
      animate={isInView ? end : start}
      transition={{ duration: 0.9, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
