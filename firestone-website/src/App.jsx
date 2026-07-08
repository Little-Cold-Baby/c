import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SplashCursor from './components/SplashCursor';

const AllVideosPage = lazy(() => import('./pages/AllVideosPage'));

export default function App() {
  return (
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
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/videos" element={
          <Suspense fallback={<div className="h-screen flex items-center justify-center text-white/20">加载中...</div>}>
            <AllVideosPage />
          </Suspense>
        } />
      </Routes>
    </main>
  );
}
