import React from 'react';
import { Sparkles, Terminal, Shield, Zap } from 'lucide-react';
import { soundManager } from '../utils/audio';

export const CreatorSignature: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="glass-gold-card rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden border border-[#D4AF37]/35 shadow-2xl">
        {/* Background Ambient Glow */}
        <div className="absolute inset-0 bg-radial from-[#8F1239]/20 via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 space-y-6 flex flex-col items-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center space-x-2 text-xs font-mono tracking-[0.3em] uppercase text-[#F5C451]/80">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>DESIGNED & CRAFTED BY</span>
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          </div>

          {/* Master Brand Signature */}
          <div className="space-y-2">
            <h3
              onClick={() => soundManager.playSparkleCelebration()}
              className="cursor-pointer font-serif-luxury font-black text-3xl sm:text-5xl lg:text-6xl tracking-[0.15em] text-[#FFF7E6] hover:text-[#F5C451] transition-colors uppercase drop-shadow-[0_4px_25px_rgba(212,175,55,0.4)]"
            >
              KRISHNA <span className="text-[#D4AF37]">|</span> KODEZ
            </h3>

            {/* Animated Gold Underline */}
            <div className="h-1 w-32 sm:w-48 mx-auto bg-gradient-to-r from-transparent via-[#F5C451] to-transparent rounded-full shadow-[0_0_12px_rgba(245,196,81,0.8)]" />
          </div>

          {/* Creator Creed Tagline */}
          <div className="flex items-center justify-center space-x-4 sm:space-x-8 text-xs sm:text-sm font-mono tracking-[0.25em] text-[#FFF7E6]/90 uppercase">
            <span className="flex items-center space-x-1.5 hover:text-[#F5C451] transition-colors">
              <Terminal className="w-4 h-4 text-[#D4AF37]" />
              <span>CODE</span>
            </span>
            <span className="text-[#D4AF37]">•</span>
            <span className="flex items-center space-x-1.5 hover:text-[#F5C451] transition-colors">
              <Shield className="w-4 h-4 text-[#D4AF37]" />
              <span>RECOVER</span>
            </span>
            <span className="text-[#D4AF37]">•</span>
            <span className="flex items-center space-x-1.5 hover:text-[#F5C451] transition-colors">
              <Zap className="w-4 h-4 text-[#D4AF37]" />
              <span>DOMINATE</span>
            </span>
          </div>

          {/* Sincere Tribute */}
          <p className="text-xs sm:text-sm text-[#FFF7E6]/70 max-w-lg mx-auto leading-relaxed pt-2">
            Built as a tribute to sibling harmony, unconditional protection, and the rich cultural heritage of Raksha Bandhan.
          </p>
        </div>
      </div>
    </section>
  );
};
