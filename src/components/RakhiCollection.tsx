import React from 'react';
import { Sparkles, Heart, Crown, ArrowRight, ShieldCheck } from 'lucide-react';
import { RakhiIllustration } from './RakhiIllustration';
import { RAKHI_DESIGNS } from '../data/rakhiData';
import { soundManager } from '../utils/audio';
import { dispatchProfileUpdated, writeProfile } from '../utils/storage';

interface RakhiCollectionProps {
  onSelectRakhi: (rakhiId: string) => void;
}

export const RakhiCollection: React.FC<RakhiCollectionProps> = ({ onSelectRakhi }) => {
  const handleSelect = (id: string) => {
    soundManager.playSparkleCelebration();
    writeProfile({ rakhiId: id });
    dispatchProfileUpdated();
    onSelectRakhi(id);
  };

  return (
    <section id="collection" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center space-x-2 px-4 py-1 rounded-full bg-[#8F1239]/30 border border-[#D4AF37]/30 text-xs font-mono tracking-widest text-[#F5C451] uppercase">
          <Crown className="w-3.5 h-3.5 text-[#F5C451]" />
          <span>ROYAL FESTIVAL ATELIER</span>
        </div>

        <h2 className="font-decorative text-3xl sm:text-5xl font-extrabold tracking-wide text-[#FFF7E6]">
          CHOOSE YOUR <span className="gold-gradient-text">SACRED RAKHI</span>
        </h2>

        <p className="text-sm sm:text-base text-[#FFF7E6]/80 max-w-xl mx-auto leading-relaxed">
          Each handcrafted Rakhi in our heritage collection carries deep spiritual symbolism, auspicious blessings, and unmatched artisanal elegance.
        </p>
      </div>

      {/* Grid of 6 Rakhi Masterpieces */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {RAKHI_DESIGNS.map((rakhi) => (
          <div
            key={rakhi.id}
            className="group glass-gold-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6 border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(212,175,55,0.25)] relative overflow-hidden"
          >
            {/* Ambient Background Gradient Spot */}
            <div
              className="absolute -top-12 -right-12 w-36 h-36 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"
              style={{ backgroundColor: rakhi.primaryColor }}
            />

            {/* Top Tag & ID */}
            <div className="flex justify-between items-center relative z-10">
              <span className="text-[10px] font-mono tracking-widest uppercase px-3 py-1 rounded-full bg-[#1F0A14] border border-[#D4AF37]/30 text-[#F5C451]">
                {rakhi.tag}
              </span>
              <span className="text-xs text-[#FFF7E6]/50 font-mono">
                HERITAGE #0{RAKHI_DESIGNS.indexOf(rakhi) + 1}
              </span>
            </div>

            {/* Center Vector Illustration */}
            <div className="relative z-10 flex items-center justify-center py-4 group-hover:scale-[1.08] transition-transform duration-500">
              <RakhiIllustration
                type={rakhi.patternType}
                size={240}
                glow={true}
                interactive={true}
              />
            </div>

            {/* Content & Symbolism */}
            <div className="space-y-3 relative z-10">
              <h3 className="font-serif-luxury text-xl font-bold text-[#FFF7E6] group-hover:text-[#F5C451] transition-colors">
                {rakhi.name}
              </h3>

              <p className="text-xs text-[#FFF7E6]/75 leading-relaxed">
                {rakhi.description}
              </p>

              <div className="p-3 rounded-2xl bg-[#0A0508]/60 border border-[#D4AF37]/20 flex items-start space-x-2 text-[11px] text-[#F5C451]">
                <ShieldCheck className="w-4 h-4 shrink-0 text-[#D4AF37] mt-0.5" />
                <span className="leading-snug">{rakhi.symbolism}</span>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-2 relative z-10">
              <button
                onClick={() => handleSelect(rakhi.id)}
                className="w-full py-3 px-4 rounded-xl bg-[#1A0811] group-hover:bg-gradient-to-r group-hover:from-[#8F1239] group-hover:via-[#D4AF37] group-hover:to-[#8F1239] border border-[#D4AF37]/40 group-hover:border-transparent text-[#FFF7E6] group-hover:text-[#0A0508] font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 flex items-center justify-center space-x-2 shadow-md"
              >
                <Heart className="w-3.5 h-3.5 group-hover:fill-[#0A0508]" />
                <span>Tie This Rakhi</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
