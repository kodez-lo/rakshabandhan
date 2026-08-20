import React, { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import confetti from 'canvas-confetti';
import { Sparkles, Download, Share2, Copy, Check, PenTool } from 'lucide-react';
import { RakhiIllustration } from './RakhiIllustration';
import { RAKHI_DESIGNS, PRESET_MESSAGES } from '../data/rakhiData';
import { soundManager } from '../utils/audio';
import { dispatchProfileUpdated, dispatchToast, readProfile, writeProfile } from '../utils/storage';
import { CardThemeType, RelationshipType } from '../types';

export const WishGenerator: React.FC = () => {
  const [senderName, setSenderName] = useState('');
  const [siblingName, setSiblingName] = useState('');
  const [relationship, setRelationship] = useState<RelationshipType>('sister');
  const [message, setMessage] = useState(PRESET_MESSAGES[0]);
  const [selectedTheme, setSelectedTheme] = useState<CardThemeType>('royal-crimson');
  const [selectedRakhiType, setSelectedRakhiType] = useState('ruby');
  const [isDownloading, setIsDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement | null>(null);

  const [hydrated, setHydrated] = useState(false);

  React.useEffect(() => {
    const loadProfile = () => {
      const saved = readProfile();
      setSenderName(saved.yourName || '');
      setSiblingName(saved.siblingName || '');
      setMessage(saved.message || PRESET_MESSAGES[0]);
      if (saved.relationship && ['sister', 'brother', 'cousin', 'mentor', 'bestie'].includes(saved.relationship)) {
        setRelationship(saved.relationship as RelationshipType);
      }
      if (saved.theme && ['royal-crimson', 'midnight-gold', 'mystic-purple', 'saffron-sunset'].includes(saved.theme)) {
        setSelectedTheme(saved.theme as CardThemeType);
      }
      const savedDesign = RAKHI_DESIGNS.find((design) => design.id === saved.rakhiId || design.patternType === saved.rakhiId);
      if (savedDesign) setSelectedRakhiType(savedDesign.patternType);
      setHydrated(true);
    };
    loadProfile();
    window.addEventListener('rakhiverse-profile-updated', loadProfile);
    return () => window.removeEventListener('rakhiverse-profile-updated', loadProfile);
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    const timer = window.setTimeout(() => {
      writeProfile({
        yourName: senderName.trim(),
        siblingName: siblingName.trim(),
        message,
        relationship,
        theme: selectedTheme,
        rakhiId: RAKHI_DESIGNS.find((design) => design.patternType === selectedRakhiType)?.id || selectedRakhiType,
      });
      dispatchProfileUpdated();
    }, 150);
    return () => window.clearTimeout(timer);
  }, [hydrated, senderName, siblingName, message, relationship, selectedTheme, selectedRakhiType]);

  const handlePresetSelect = (preset: string) => {
    setMessage(preset);
    soundManager.playBell(880, 0.6);
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setIsDownloading(true);
    soundManager.playBell(987.77, 1.2);

    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        quality: 0.95,
      });

      const link = document.createElement('a');
      link.download = `RakhiVerse-${siblingName.replace(/\s+/g, '-')}-WishCard.png`;
      link.href = dataUrl;
      link.click();

      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#D4AF37', '#F5C451', '#8F1239']
      });
    } catch {
      dispatchToast('Could not generate the card. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopyMessage = () => {
    const text = `🌸 Dear ${siblingName},\n\n${message}\n\nWith all my love,\n${senderName}\n\n— Created on RakhiVerse by Krishna | Kodez`;
    if (!navigator.clipboard) {
      dispatchToast('Copy is unavailable on this device.');
      return;
    }
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      soundManager.playBell(1046.5, 0.8);
      window.setTimeout(() => setCopied(false), 2500);
    }).catch(() => dispatchToast('Could not copy the message.'));
  };

  const handleShare = async () => {
    const text = `🌸 Happy Raksha Bandhan ${siblingName || 'dear sibling'}! ${message} — Tied with love by ${senderName || 'your sibling'}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Raksha Bandhan Card for ${siblingName || 'your sibling'}`,
          text,
          url: window.location.href,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        dispatchToast('Card message copied!');
      } else {
        dispatchToast('Sharing is unavailable on this device.');
      }
    } catch {
      // Share cancellation is intentionally silent.
    }
  };

  // Theme styling configurations
  const themeClasses: Record<CardThemeType, { bg: string; border: string; accent: string; badge: string }> = {
    'royal-crimson': {
      bg: 'from-[#4C0519] via-[#2A0813] to-[#120308]',
      border: 'border-[#D4AF37]/50',
      accent: '#F5C451',
      badge: 'bg-[#8F1239]/60 text-[#F5C451]'
    },
    'midnight-gold': {
      bg: 'from-[#1E1B18] via-[#0D0B0A] to-[#050404]',
      border: 'border-[#F5C451]/60',
      accent: '#FFF7E6',
      badge: 'bg-[#D4AF37]/20 text-[#F5C451]'
    },
    'mystic-purple': {
      bg: 'from-[#3B0764] via-[#1E0836] to-[#0A0214]',
      border: 'border-[#C084FC]/40',
      accent: '#E9D5FF',
      badge: 'bg-[#5B21B6]/50 text-[#E9D5FF]'
    },
    'saffron-sunset': {
      bg: 'from-[#7C2D12] via-[#431407] to-[#1A0602]',
      border: 'border-[#FDBA74]/50',
      accent: '#FED7AA',
      badge: 'bg-[#EA580C]/50 text-[#FED7AA]'
    }
  };

  const currentTheme = themeClasses[selectedTheme];

  return (
    <section id="wish-generator" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center space-x-2 px-4 py-1 rounded-full bg-[#8F1239]/30 border border-[#D4AF37]/30 text-xs font-mono tracking-widest text-[#F5C451] uppercase">
          <PenTool className="w-3.5 h-3.5 text-[#F5C451]" />
          <span>HEARTFELT BLESSINGS</span>
        </div>

        <h2 className="font-decorative text-3xl sm:text-5xl font-extrabold tracking-wide text-[#FFF7E6]">
          WRITE SOMETHING <span className="gold-gradient-text">FROM THE HEART</span>
        </h2>

        <p className="text-sm sm:text-base text-[#FFF7E6]/80 max-w-xl mx-auto leading-relaxed">
          Craft a custom, gold-embossed digital Rakhi greeting card. Download high-resolution visuals or share directly to touch your sibling's soul.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form & Options */}
        <div className="lg:col-span-6 space-y-6">
          <div className="glass-gold-card p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/30 shadow-2xl space-y-5">
            <h3 className="font-serif-luxury font-bold text-lg text-[#FFF7E6] flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#F5C451]" />
              <span>Card Personalization</span>
            </h3>

            {/* Names Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#F5C451] tracking-wider uppercase">
                  From (Your Name)
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full px-3.5 py-2.5 bg-[#0A0508]/80 border border-[#D4AF37]/30 rounded-xl text-sm text-[#FFF7E6] focus:outline-none focus:border-[#F5C451]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#F5C451] tracking-wider uppercase">
                  To (Sibling's Name)
                </label>
                <input
                  type="text"
                  value={siblingName}
                  onChange={(e) => setSiblingName(e.target.value)}
                  placeholder="Sibling's Name"
                  className="w-full px-3.5 py-2.5 bg-[#0A0508]/80 border border-[#D4AF37]/30 rounded-xl text-sm text-[#FFF7E6] focus:outline-none focus:border-[#F5C451]"
                />
              </div>
            </div>

            {/* Relationship Chips */}
            <div className="space-y-2">
              <label className="block text-xs font-medium text-[#F5C451] tracking-wider uppercase">
                Relationship
              </label>
              <div className="flex flex-wrap gap-2">
                {(['sister', 'brother', 'cousin', 'mentor', 'bestie'] as RelationshipType[]).map((rel) => (
                  <button
                    key={rel}
                    type="button"
                    onClick={() => setRelationship(rel)}
                    className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-all ${
                      relationship === rel
                        ? 'bg-[#D4AF37] text-[#0A0508] font-bold shadow-md'
                        : 'bg-[#180A10]/60 border border-[#D4AF37]/20 text-[#FFF7E6]/70 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    {rel}
                  </button>
                ))}
              </div>
            </div>

            {/* Message Area & Presets */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-medium text-[#F5C451] tracking-wider uppercase">
                  Personal Message
                </label>
                <span className="text-[11px] text-[#FFF7E6]/50">{message.length}/280</span>
              </div>
              <textarea
                rows={4}
                maxLength={280}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your heartfelt message here..."
                className="w-full p-3.5 bg-[#0A0508]/80 border border-[#D4AF37]/30 rounded-xl text-sm text-[#FFF7E6] focus:outline-none focus:border-[#F5C451] resize-none leading-relaxed"
              />

              {/* Quick Presets Carousel */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[11px] text-[#F5C451]/70 block font-mono">
                  TAP FOR HEARTFELT INSPIRATION:
                </span>
                <div className="flex flex-col space-y-1.5">
                  {PRESET_MESSAGES.slice(0, 3).map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handlePresetSelect(preset)}
                      className="text-left text-xs p-2 rounded-lg bg-[#14080E]/70 hover:bg-[#8F1239]/30 border border-[#D4AF37]/20 text-[#FFF7E6]/80 hover:text-[#FFF7E6] transition-all line-clamp-1 flex items-center space-x-1.5"
                    >
                      <Sparkles className="w-3 h-3 text-[#D4AF37] shrink-0" />
                      <span>{preset}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Theme & Rakhi Selector */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#F5C451] tracking-wider uppercase">
                  Color Theme
                </label>
                <select
                  value={selectedTheme}
                  onChange={(e) => setSelectedTheme(e.target.value as CardThemeType)}
                  className="w-full px-3 py-2 bg-[#0A0508] border border-[#D4AF37]/30 rounded-xl text-xs text-[#FFF7E6] focus:outline-none focus:border-[#F5C451]"
                >
                  <option value="royal-crimson">Royal Crimson</option>
                  <option value="midnight-gold">Midnight Gold</option>
                  <option value="mystic-purple">Mystic Purple</option>
                  <option value="saffron-sunset">Saffron Sunset</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#F5C451] tracking-wider uppercase">
                  Rakhi Seal
                </label>
                <select
                  value={selectedRakhiType}
                  onChange={(e) => setSelectedRakhiType(e.target.value)}
                  className="w-full px-3 py-2 bg-[#0A0508] border border-[#D4AF37]/30 rounded-xl text-xs text-[#FFF7E6] focus:outline-none focus:border-[#F5C451]"
                >
                  {RAKHI_DESIGNS.map((d) => (
                    <option key={d.id} value={d.patternType}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live Card Preview & Actions */}
        <div className="lg:col-span-6 flex flex-col items-center space-y-6">
          {/* Generated Card Canvas */}
          <div
            ref={cardRef}
            id="rakhi-wish-card"
            className={`w-full max-w-md rounded-3xl p-6 sm:p-8 bg-gradient-to-br ${currentTheme.bg} border-2 ${currentTheme.border} shadow-[0_25px_60px_rgba(0,0,0,0.9)] relative overflow-hidden flex flex-col justify-between min-h-[440px] select-none`}
          >
            {/* Ornate Gold Corners */}
            <div className="absolute top-2 left-2 text-[#D4AF37]/60 text-lg">❖</div>
            <div className="absolute top-2 right-2 text-[#D4AF37]/60 text-lg">❖</div>
            <div className="absolute bottom-2 left-2 text-[#D4AF37]/60 text-lg">❖</div>
            <div className="absolute bottom-2 right-2 text-[#D4AF37]/60 text-lg">❖</div>

            {/* Subtle Mandala Background Watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <div className="w-80 h-80 rounded-full border-8 border-dashed border-white" />
            </div>

            {/* Top Bar on Card */}
            <div className="flex justify-between items-center relative z-10">
              <span className={`text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-full ${currentTheme.badge}`}>
                RAKSHA BANDHAN BLESSINGS
              </span>
              <span className="text-[10px] font-mono text-[#D4AF37]/80">
                {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>

            {/* Center Rakhi Visual */}
            <div className="relative z-10 my-3 flex justify-center">
              <RakhiIllustration type={selectedRakhiType} size={220} glow={true} />
            </div>

            {/* Card Salutation & Message */}
            <div className="relative z-10 space-y-3 text-center my-auto">
              <h3 className="font-decorative text-xl sm:text-2xl font-bold gold-gradient-text tracking-wide">
                Dearest {siblingName || 'Sibling'}
              </h3>
              <p className="font-serif-luxury text-xs sm:text-sm text-[#FFF7E6]/95 leading-relaxed italic px-2">
                "{message || 'Wishing you infinite smiles, peace, and lifetime protection.'}"
              </p>
            </div>

            {/* Footer Signature on Card */}
            <div className="relative z-10 pt-4 border-t border-[#D4AF37]/30 flex justify-between items-end text-xs">
              <div>
                <span className="text-[10px] text-[#FFF7E6]/60 block uppercase tracking-wider font-mono">
                  With Eternal Love,
                </span>
                <span className="font-serif-luxury font-bold text-sm text-[#F5C451]">
                  {senderName || 'Your Sibling'}
                </span>
              </div>

              <div className="text-right">
                <span className="text-[9px] font-mono text-[#FFF7E6]/50 block">
                  RAKHIVERSE OFFICIAL
                </span>
                <span className="text-[9px] text-[#D4AF37] font-semibold">
                  By Krishna | Kodez
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons: Download, Share, Copy */}
          <div className="flex flex-wrap justify-center gap-3 w-full max-w-md">
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              id="download-card-btn"
              className="flex-1 min-w-[140px] py-3 px-4 rounded-xl bg-gradient-to-r from-[#8F1239] via-[#D4AF37] to-[#8F1239] text-[#0A0508] font-bold text-xs sm:text-sm tracking-wider uppercase shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(245,196,81,0.7)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>{isDownloading ? 'Generating...' : 'Download Card'}</span>
            </button>

            <button
              onClick={handleShare}
              id="share-card-btn"
              className="py-3 px-4 rounded-xl bg-[#1A0811] hover:bg-[#8F1239]/40 border border-[#D4AF37]/40 text-[#FFF7E6] text-xs sm:text-sm font-medium tracking-wide flex items-center space-x-1.5 transition-all"
            >
              <Share2 className="w-4 h-4 text-[#F5C451]" />
              <span>Share</span>
            </button>

            <button
              onClick={handleCopyMessage}
              id="copy-card-text-btn"
              className="py-3 px-4 rounded-xl bg-[#14080E] hover:bg-[#8F1239]/30 border border-[#D4AF37]/30 text-[#FFF7E6]/80 text-xs sm:text-sm font-medium flex items-center space-x-1.5 transition-all"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-[#D4AF37]" />}
              <span>{copied ? 'Copied!' : 'Copy Text'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
