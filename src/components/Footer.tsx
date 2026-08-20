import React from 'react';
import { Sparkles, Heart, ArrowUp } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    soundManager.playBell(1046.5, 0.6);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#D4AF37]/20 bg-[#070305] text-[#FFF7E6] py-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center justify-between">
        {/* Left Column: Brand & Tagline */}
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#8F1239] to-[#D4AF37] p-0.5 shadow-[0_0_15px_rgba(212,175,55,0.4)]">
              <div className="w-full h-full rounded-full bg-[#0A0508] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#F5C451]" />
              </div>
            </div>
            <span className="font-serif-luxury font-black tracking-[0.2em] text-lg gold-gradient-text uppercase">
              RAKHIVERSE
            </span>
          </div>

          <p className="text-xs text-[#FFF7E6]/70 leading-relaxed max-w-sm">
            A Digital Celebration of the Bond That Lasts Forever. Crafted with love, reverence, and luxury festive digital design.
          </p>

          <p className="text-[11px] font-mono text-[#D4AF37]/80">
            © {new Date().getFullYear()} RakhiVerse. All rights reserved.
          </p>
        </div>

        {/* Center Column: Quick Section Links */}
        <div className="md:col-span-4 flex flex-wrap gap-x-6 gap-y-2 text-xs">
          <button
            onClick={() => onNavigate('hero')}
            className="text-[#FFF7E6]/70 hover:text-[#F5C451] transition-colors"
          >
            Experience
          </button>
          <button
            onClick={() => onNavigate('tie-rakhi')}
            className="text-[#FFF7E6]/70 hover:text-[#F5C451] transition-colors"
          >
            Tie Rakhi
          </button>
          <button
            onClick={() => onNavigate('wish-generator')}
            className="text-[#FFF7E6]/70 hover:text-[#F5C451] transition-colors"
          >
            Wish Card
          </button>
          <button
            onClick={() => onNavigate('collection')}
            className="text-[#FFF7E6]/70 hover:text-[#F5C451] transition-colors"
          >
            Collection
          </button>
          <button
            onClick={() => onNavigate('memories')}
            className="text-[#FFF7E6]/70 hover:text-[#F5C451] transition-colors"
          >
            Memories
          </button>
          <button
            onClick={() => onNavigate('gift-reveal')}
            className="text-[#FFF7E6]/70 hover:text-[#F5C451] transition-colors"
          >
            Surprise Gift
          </button>
        </div>

        {/* Right Column: Scroll Top & Dev Tag */}
        <div className="md:col-span-3 flex flex-col md:items-end space-y-3">
          <button
            onClick={scrollToTop}
            id="scroll-to-top-btn"
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#1A0811] border border-[#D4AF37]/30 text-xs text-[#F5C451] hover:bg-[#8F1239]/30 transition-all shadow-md group"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
          </button>

          <div className="text-[11px] text-[#FFF7E6]/50 flex items-center space-x-1 font-mono">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500 inline" />
            <span>by</span>
            <strong className="text-[#F5C451]">Krishna | Kodez</strong>
          </div>
        </div>
      </div>
    </footer>
  );
};
