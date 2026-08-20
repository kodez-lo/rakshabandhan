import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Heart, ChevronDown, Compass } from 'lucide-react';
import { soundManager } from '../utils/audio';
import { useVideos } from '../context/VideoContext';

interface HeroProps { onStartExperience: () => void; onExploreStory: () => void; }

export const Hero: React.FC<HeroProps> = ({ onStartExperience, onExploreStory }) => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { heroVideo, heroPoster } = useVideos();
  useEffect(() => { videoRef.current?.play().catch(() => {}); }, [heroVideo]);
  const handlePrimaryClick = () => { soundManager.playSparkleCelebration(); onStartExperience(); };
  const handleSecondaryClick = () => { soundManager.playBell(659.25, 1.2); onExploreStory(); };

  return <section id="hero" className="relative min-h-[92svh] w-full flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 pt-24 pb-16">
    <div className="absolute inset-0 z-0 overflow-hidden film-grain">
      <img src={heroPoster} alt="" aria-hidden="true" className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${videoLoaded ? 'opacity-0' : 'opacity-100'}`} />
      <video ref={videoRef} src={heroVideo} poster={heroPoster} autoPlay muted loop playsInline preload="metadata" onLoadedData={() => setVideoLoaded(true)} onCanPlay={() => setVideoLoaded(true)} onError={() => setVideoLoaded(false)} className={`relative w-full h-full object-cover object-center transition-opacity duration-1000 ${videoLoaded ? 'opacity-80' : 'opacity-0'}`} />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0508]/92 via-[#0A0508]/58 to-[#0A0508]/18" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0508] via-transparent to-[#0A0508]/55" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,transparent_0%,rgba(10,5,8,.25)_42%,rgba(10,5,8,.72)_100%)]" />
    </div>
    <div className="relative z-10 max-w-7xl w-full mx-auto">
      <div className="max-w-3xl space-y-6 sm:space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A0811]/70 backdrop-blur-md border border-[#D4AF37]/40">
          <Sparkles className="w-3.5 h-3.5 text-[#F5C451]" /><span className="text-[10px] sm:text-xs font-mono tracking-[.18em] text-[#F5C451] uppercase">RAKSHA BANDHAN • A DIGITAL CELEBRATION</span>
        </div>
        <div><h1 className="font-decorative text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-[.03em] leading-[1.02] text-[#FFF7E6] drop-shadow-[0_10px_35px_rgba(0,0,0,.9)]">THE BOND<br/><span className="gold-gradient-text">THAT NEVER</span><br/>BREAKS.</h1></div>
        <p className="text-base sm:text-lg lg:text-xl text-[#FFF7E6]/90 font-light leading-relaxed max-w-2xl">Celebrate the love, memories and promises that make Raksha Bandhan unforgettable.</p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-1">
          <button onClick={handlePrimaryClick} className="px-7 py-4 rounded-full bg-gradient-to-r from-[#8F1239] via-[#D4AF37] to-[#8F1239] text-[#0A0508] font-serif-luxury font-bold text-sm sm:text-base tracking-wider uppercase shadow-[0_0_30px_rgba(212,175,55,.45)] hover:shadow-[0_0_45px_rgba(245,196,81,.7)] hover:scale-[1.03] active:scale-95 transition-all flex items-center justify-center gap-2.5"><Heart className="w-4 h-4 fill-[#0A0508]"/>Create Your Rakhi Experience</button>
          <button onClick={handleSecondaryClick} className="px-7 py-4 rounded-full bg-[#1A0A10]/65 hover:bg-[#8F1239]/30 border border-[#D4AF37]/40 hover:border-[#D4AF37] text-[#FFF7E6] font-medium text-sm sm:text-base tracking-wide transition-all flex items-center justify-center gap-2 backdrop-blur-md"><Compass className="w-4 h-4 text-[#F5C451]"/>Explore the Story</button>
        </div>
        <div className="flex items-center gap-3 text-xs sm:text-sm text-[#FFF7E6]/60"><span className="h-px w-10 bg-[#D4AF37]/40"/><span>Crafted with ❤️ by <strong className="text-[#F5C451]">Krishna | Kodez</strong></span></div>
      </div>
    </div>
    <button onClick={handleSecondaryClick} aria-label="Scroll to Rakhi experience" className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-[#F5C451]/75 hover:text-[#FFF7E6] transition-colors"><span className="text-[9px] tracking-[.22em] uppercase">SCROLL TO BEGIN</span><ChevronDown className="w-4 h-4 animate-bounce"/></button>
  </section>;
};
