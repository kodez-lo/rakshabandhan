import React, { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { RakhiIllustration } from './RakhiIllustration';
import { useVideos } from '../context/VideoContext';

const MIN_DURATION = 2200;

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const { loadingVideo, loadingPoster } = useVideos();
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);
  const readyRef = useRef(false);
  const failedRef = useRef(false);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const timeProgress = Math.min(92, Math.round((elapsed / MIN_DURATION) * 92));
      const canFinish = elapsed >= MIN_DURATION && (readyRef.current || failedRef.current);
      const next = canFinish ? 100 : timeProgress;
      setProgress(next);
      if (next < 100) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (progress < 100) return;
    const timer = window.setTimeout(onComplete, 550);
    return () => window.clearTimeout(timer);
  }, [progress, onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-[#0A0508] overflow-hidden flex items-center justify-center loading-shell" aria-label="Loading RakhiVerse">
      <video
        src={loadingVideo}
        poster={loadingPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => { readyRef.current = true; }}
        onLoadedData={() => { readyRef.current = true; }}
        onError={() => { failedRef.current = true; setFailed(true); }}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${failed ? 'opacity-0' : 'opacity-50'}`}
        aria-hidden="true"
      />
      <img src={loadingPoster} alt="" aria-hidden="true" className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${failed ? 'opacity-100' : 'opacity-0'}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0508] via-[#0A0508]/30 to-[#0A0508]/70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,5,8,.68)_80%)]" />

      <div className="relative z-10 w-full max-w-xl px-6 text-center space-y-7">
        <div className="flex justify-between text-[9px] sm:text-xs tracking-[.22em] uppercase text-[#F5C451]/75">
          <span>RAKSHABANDHAN EXPERIENCE</span>
          <span>KRISHNA | KODEZ</span>
        </div>

        <div className="mx-auto w-fit relative">
          <div className="absolute -inset-6 rounded-full bg-[#D4AF37]/15 blur-2xl animate-pulse" />
          <RakhiIllustration type="ruby" size={170} glow />
        </div>

        <div>
          <p className="text-[10px] tracking-[.45em] uppercase text-[#F5C451]/70 mb-3">A digital celebration</p>
          <h1 className="font-decorative text-4xl sm:text-6xl gold-gradient-text tracking-[.12em]">RAKHIVERSE</h1>
          <p className="mt-3 font-serif-luxury italic text-sm sm:text-base text-[#FFF7E6]/80">
            Celebrating the bond that lasts forever.
          </p>
        </div>

        <div className="space-y-2">
          <div className="h-1 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#8F1239] via-[#D4AF37] to-[#FFF7E6] transition-[width] duration-300" style={{ width: `${progress}%` }} />
          </div>
          <div className="flex justify-between text-[9px] tracking-[.18em] uppercase text-[#FFF7E6]/45">
            <span>{failed ? 'Cinematic fallback ready' : 'Preparing your experience'}</span>
            <span>{progress}%</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-[10px] tracking-[.18em] uppercase text-[#F5C451]/65">
          <Sparkles className="w-3 h-3" />
          Crafted with ❤️ by Krishna | Kodez
          <Sparkles className="w-3 h-3" />
        </div>
      </div>
    </div>
  );
};
