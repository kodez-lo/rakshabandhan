import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, Sparkles, Heart } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAudio = () => {
    const muted = soundManager.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      soundManager.playBell(987.77, 1.5);
    }
  };

  const navItems = [
    { label: 'Experience', target: 'hero' },
    { label: 'Tie Rakhi', target: 'tie-rakhi' },
    { label: 'Wish Card', target: 'wish-generator' },
    { label: 'Collection', target: 'collection' },
    { label: 'Memories', target: 'memories' },
    { label: 'Surprise Gift', target: 'gift-reveal' },
  ];

  const handleItemClick = (target: string) => {
    onNavigate(target);
    setMobileMenuOpen(false);
    soundManager.playBell(784, 0.8);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#0A0508]/85 backdrop-blur-xl border-b border-[#D4AF37]/20 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
          : 'bg-gradient-to-b from-[#0A0508]/90 via-[#0A0508]/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleItemClick('hero')}
          className="flex items-center space-x-2.5 text-left group focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 rounded-lg p-1"
          aria-label="RakhiVerse Home"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#8F1239] via-[#3B0715] to-[#D4AF37] p-0.5 shadow-[0_0_15px_rgba(212,175,55,0.4)] group-hover:shadow-[0_0_25px_rgba(245,196,81,0.7)] transition-all">
            <div className="w-full h-full rounded-full bg-[#0A0508] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#F5C451] group-hover:rotate-45 transition-transform duration-500" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-serif-luxury font-extrabold tracking-[0.2em] text-base sm:text-lg gold-gradient-text uppercase">
                RAKHIVERSE
              </span>
            </div>
            <p className="text-[10px] tracking-widest text-[#F5C451]/70 uppercase font-mono">
              By Krishna | Kodez
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-[#1A0A10]/70 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#D4AF37]/20 shadow-inner">
          {navItems.map((item) => (
            <button
              key={item.target}
              onClick={() => handleItemClick(item.target)}
              className="px-3.5 py-1.5 text-xs lg:text-sm font-medium tracking-wide text-[#FFF7E6]/80 hover:text-[#F5C451] hover:bg-[#8F1239]/20 rounded-full transition-all duration-300"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Controls: Sound & Quick CTA */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Sound Toggle */}
          <button
            onClick={toggleAudio}
            id="sound-toggle-button"
            className="p-2 sm:px-3 sm:py-1.5 rounded-full bg-[#1A0A10]/80 border border-[#D4AF37]/30 text-[#F5C451] hover:bg-[#8F1239]/30 hover:border-[#D4AF37]/60 transition-all flex items-center space-x-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/40"
            title={isMuted ? 'Unmute festival sounds' : 'Mute sounds'}
            aria-label="Toggle Sound"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-4 h-4 text-red-400" />
                <span className="hidden sm:inline text-red-400 text-[11px]">Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-[#F5C451] animate-pulse" />
                <span className="hidden sm:inline text-[#F5C451] text-[11px]">Chimes</span>
              </>
            )}
          </button>

          {/* Quick Tie CTA */}
          <button
            onClick={() => handleItemClick('tie-rakhi')}
            className="hidden sm:inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#8F1239] via-[#AA7A1E] to-[#D4AF37] text-[#0A0508] font-semibold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(245,196,81,0.7)] hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <Heart className="w-3.5 h-3.5 fill-[#0A0508]" />
            <span>Tie Rakhi</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-[#1A0A10]/80 border border-[#D4AF37]/30 text-[#FFF7E6] focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 mx-4 p-4 rounded-2xl bg-[#14080E]/95 backdrop-blur-2xl border border-[#D4AF37]/30 shadow-2xl space-y-2 mobile-drawer-in">
          {navItems.map((item) => (
            <button
              key={item.target}
              onClick={() => handleItemClick(item.target)}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-[#FFF7E6]/90 hover:text-[#F5C451] hover:bg-[#8F1239]/30 transition-all flex items-center justify-between"
            >
              <span>{item.label}</span>
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]/50" />
            </button>
          ))}

          <div className="pt-2 border-t border-[#D4AF37]/20 flex justify-between items-center text-xs text-[#FFF7E6]/60">
            <span>Crafted by Krishna | Kodez</span>
            <button
              onClick={() => handleItemClick('tie-rakhi')}
              className="px-3 py-1.5 rounded-full bg-[#D4AF37] text-[#0A0508] font-semibold"
            >
              Tie Digital Rakhi
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
