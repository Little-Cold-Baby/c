import './globals.css';
import SplashCursor from '@/components/SplashCursor';

export const metadata = {
  title: '火石影视 - Firestone Films',
  description: '用影像讲述品牌故事 · 专注高端影视制作',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        <main className="relative bg-[#0a0a0a]">
          <SplashCursor
            DENSITY_DISSIPATION={4}
            VELOCITY_DISSIPATION={3}
            PRESSURE={0.2}
            CURL={5}
            SPLAT_RADIUS={0.15}
            SPLAT_FORCE={4000}
            COLOR_UPDATE_SPEED={5}
            COLOR="#c9a96e"
            RAINBOW_MODE={true}
          />
          {children}
        </main>
      </body>
    </html>
  );
}
