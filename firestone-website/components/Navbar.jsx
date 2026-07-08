'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Logo from './Logo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#222]' : 'bg-transparent'
      }`}
    >
      <div className="container-wide flex items-center justify-between h-16 md:h-20">
        {/* 左侧 Logo */}
        <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
          <Logo />
        </Link>

        {/* 中间导航 */}
        <div className="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
          <Link href="/#关于" className="text-sm tracking-[0.2em] text-white/60 hover:text-white transition-colors duration-300 font-bold">关于</Link>
          <Link href="/#作品" className="text-sm tracking-[0.2em] text-white/60 hover:text-white transition-colors duration-300 font-bold">作品</Link>
          <Link href="/#线下课" className="text-sm tracking-[0.2em] text-white/60 hover:text-white transition-colors duration-300 font-bold">线下课</Link>
          <Link
            href="/#联系"
            className="text-sm tracking-[0.2em] text-gold hover:text-gold-dim transition-colors duration-300 font-bold"
          >
            联系
          </Link>
        </div>

        {/* 右侧登录按钮 */}
        <div className="hidden md:flex items-center flex-shrink-0">
          <button className="px-5 py-2 border border-white/15 text-white/50 text-sm tracking-[0.15em] hover:border-white/30 hover:text-white/80 transition-all duration-300 rounded">
            登录
          </button>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="菜单"
        >
          <span className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1' : ''}`} />
          <span className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1' : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-[#222]">
          <div className="container-wide py-6 flex flex-col gap-6">
            {['关于', '作品', '线下课'].map((item) => (
              <Link
                key={item}
                href={`/#${item}`}
                onClick={() => setMenuOpen(false)}
                className="text-lg text-white/60 hover:text-white transition-colors tracking-widest font-bold"
              >
                {item}
              </Link>
            ))}
            <Link
              href="/#联系"
              onClick={() => setMenuOpen(false)}
              className="text-lg text-gold tracking-widest font-bold"
            >
              联系
            </Link>
            <button className="px-6 py-3 border border-white/15 text-white/50 text-center tracking-[0.15em] hover:border-white/30 hover:text-white/80 transition-all rounded">
              登录
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
