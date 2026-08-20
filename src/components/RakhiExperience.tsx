import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Heart, CheckCircle2, RotateCcw, Share2, Award, Flame, User, UserCheck } from 'lucide-react';
import { RakhiIllustration } from './RakhiIllustration';
import { RAKHI_DESIGNS } from '../data/rakhiData';
import { soundManager } from '../utils/audio';
import { dispatchProfileUpdated, dispatchToast, readProfile, writeProfile } from '../utils/storage';

export const RakhiExperience: React.FC = () => {
  const [yourName, setYourName] = useState('');
  const [siblingName, setSiblingName] = useState('');
  const [selectedRakhiId, setSelectedRakhiId] = useState(RAKHI_DESIGNS[0].id);
  const timersRef = useRef<number[]>([]);
  const [step, setStep] = useState<'input' | 'tilak' | 'tying' | 'tied'>('input');
  const [tilakApplied, setTilakApplied] = useState(false);
  const [sweetOffered, setSweetOffered] = useState(false);
  const [isTyingAnimation, setIsTyingAnimation] = useState(false);

  useEffect(() => {
    const loadProfile = () => {
      const saved = readProfile();
      if (saved.yourName) setYourName(saved.yourName);
      if (saved.siblingName) setSiblingName(saved.siblingName);
      if (saved.rakhiId && RAKHI_DESIGNS.some((design) => design.id === saved.rakhiId)) {
        setSelectedRakhiId(saved.rakhiId);
      }
    };
    loadProfile();
    window.addEventListener('rakhiverse-profile-updated', loadProfile);
    return () => window.removeEventListener('rakhiverse-profile-updated', loadProfile);
  }, []);

  useEffect(() => () => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  const selectedRakhi = RAKHI_DESIGNS.find((r) => r.id === selectedRakhiId) || RAKHI_DESIGNS[0];

  const handleStartRitual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!yourName.trim() || !siblingName.trim()) return;
    soundManager.playBell(784, 1.2);
    writeProfile({ yourName: yourName.trim(), siblingName: siblingName.trim(), rakhiId: selectedRakhiId });
    dispatchProfileUpdated();
    setStep('tilak');
  };

  const handleApplyTilak = () => {
    soundManager.playTilakChime();
    setTilakApplied(true);
    confetti({
      particleCount: 25,
      spread: 40,
      origin: { y: 0.6 },
      colors: ['#E11D48', '#F5C451', '#FFF7E6']
    });
  };

  const handleTieRakhi = () => {
    setIsTyingAnimation(true);
    soundManager.playRakhiTie();

    const finishTimer = window.setTimeout(() => {
      setIsTyingAnimation(false);
      setStep('tied');

      // Explosive Royal Confetti
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#D4AF37', '#F5C451', '#8F1239', '#5B21B6', '#FFF7E6']
      });

      const sideBurstTimer = window.setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#D4AF37', '#F5C451', '#E11D48']
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#D4AF37', '#F5C451', '#E11D48']
        });
      }, 350);
      timersRef.current.push(sideBurstTimer);
    }, 1800);
    timersRef.current.push(finishTimer);
  };

  const handleOfferSweet = () => {
    soundManager.playBell(987.77, 1.2);
    setSweetOffered(true);
    confetti({
      particleCount: 30,
      spread: 60,
      colors: ['#F5C451', '#FEF08A']
    });
  };

  const handleReset = () => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
    setStep('input');
    setTilakApplied(false);
    setSweetOffered(false);
    setIsTyingAnimation(false);
  };

  const handleShare = async () => {
    const text = `🎉 I just tied a digital Rakhi for ${siblingName} on RakhiVerse! Celebrate our eternal bond: ${window.location.href}`;
    if (navigator.share) {
      await navigator.share({
        title: 'RakhiVerse Celebration',
        text: text,
        url: window.location.href,
      }).catch(() => {});
    } else if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text);
        dispatchToast('Celebration link copied!');
      } catch {
        dispatchToast('Could not copy the celebration message.');
      }
    } else {
      dispatchToast('Sharing is unavailable on this device.');
    }
  };

  return (
    <section id="tie-rakhi" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Title */}
      <div className="text-center space-y-3 max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center space-x-2 px-4 py-1 rounded-full bg-[#8F1239]/30 border border-[#D4AF37]/30 text-xs font-mono tracking-widest text-[#F5C451] uppercase">
          <Sparkles className="w-3.5 h-3.5 text-[#F5C451]" />
          <span>SACRED SIBLING RITUAL</span>
        </div>

        <h2 className="font-decorative text-3xl sm:text-5xl font-extrabold tracking-wide text-[#FFF7E6]">
          LET’S TIE A <span className="gold-gradient-text">RAKHI</span>
        </h2>

        <p className="text-sm sm:text-base text-[#FFF7E6]/80 max-w-xl mx-auto leading-relaxed">
          Follow the timeless traditional ritual. Apply the auspicious Tilak, tie the handcrafted sacred thread, and seal your lifelong promise with sweets.
        </p>
      </div>

      {/* Main Interactive Ritual Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Interactive Ritual Stage / Wrist & Thali */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center">
          <div className="w-full glass-gold-card rounded-3xl p-6 sm:p-10 relative overflow-hidden flex flex-col items-center justify-center min-h-[460px] border border-[#D4AF37]/30 shadow-2xl">
            {/* Background Aura Glow */}
            <div className="absolute inset-0 bg-radial from-[#8F1239]/20 via-transparent to-transparent pointer-events-none" />

            {/* Step 1: Input State Visual Preview */}
            {step === 'input' && (
              <div className="flex flex-col items-center text-center space-y-6 animate-in fade-in duration-500">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-[#D4AF37]/20 rounded-full blur-xl group-hover:bg-[#D4AF37]/40 transition-all" />
                  <RakhiIllustration
                    type={selectedRakhi.patternType}
                    size={300}
                    glow={true}
                    interactive={true}
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
                    Selected Design: {selectedRakhi.tag}
                  </span>
                  <h3 className="font-serif-luxury text-xl font-bold text-[#FFF7E6]">
                    {selectedRakhi.name}
                  </h3>
                  <p className="text-xs text-[#FFF7E6]/70 max-w-md mx-auto">
                    {selectedRakhi.description}
                  </p>
                </div>
              </div>
            )}

            {/* Step 2: Tilak & Ritual Stage */}
            {step === 'tilak' && (
              <div className="w-full flex flex-col items-center space-y-8 animate-in zoom-in-95 duration-500">
                {/* Traditional Pooja Thali UI */}
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-[#D4AF37] via-[#AA7A1E] to-[#F5C451] p-2 shadow-[0_0_40px_rgba(212,175,55,0.4)] flex items-center justify-center">
                  {/* Brass Plate Details */}
                  <div className="w-full h-full rounded-full bg-[#1F0A14] border-4 border-[#D4AF37]/40 flex flex-col items-center justify-center relative p-4">
                    {/* Diya in Center */}
                    <div className="absolute top-6 flex flex-col items-center">
                      <div className="w-6 h-8 bg-gradient-to-t from-[#EA580C] via-[#FBBF24] to-[#FFF7E6] rounded-full animate-diya blur-[1px] shadow-[0_0_20px_#F59E0B]" />
                      <div className="w-10 h-4 bg-[#78350F] rounded-b-full border-t border-[#D4AF37]" />
                      <span className="text-[9px] font-mono text-[#F5C451]/80 mt-1">Akhand Jyot</span>
                    </div>

                    {/* Left: Roli Kumkum Bowl */}
                    <button
                      onClick={handleApplyTilak}
                      className={`absolute left-8 bottom-12 p-3 rounded-full border transition-all ${
                        tilakApplied
                          ? 'bg-[#8F1239] border-[#FFF7E6] shadow-[0_0_20px_#E11D48]'
                          : 'bg-[#4C0519] border-[#D4AF37]/50 hover:scale-110 hover:border-[#D4AF37]'
                      }`}
                      title="Click to apply Roli Tilak"
                    >
                      <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-xs font-bold shadow-inner text-white">
                        {tilakApplied ? '✓' : '🔴'}
                      </div>
                      <span className="text-[10px] block mt-1 text-[#FFF7E6] font-medium">Roli Kumkum</span>
                    </button>

                    {/* Right: Akshat (Auspicious Rice) Bowl */}
                    <div className="absolute right-8 bottom-12 p-3 rounded-full bg-[#18181B] border border-[#D4AF37]/40 text-center">
                      <div className="w-8 h-8 rounded-full bg-[#FEF08A]/90 flex items-center justify-center text-xs font-bold text-[#713F12]">
                        🌾
                      </div>
                      <span className="text-[10px] block mt-1 text-[#FFF7E6]/80 font-medium">Akshat</span>
                    </div>

                    {/* Sibling Avatar with Tilak mark */}
                    <div className="mt-8 flex flex-col items-center">
                      <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#8F1239] to-[#3B0715] border-2 border-[#D4AF37] flex items-center justify-center shadow-lg">
                        <UserCheck className="w-8 h-8 text-[#FFF7E6]" />
                        {tilakApplied && (
                          <div className="absolute top-2 w-2.5 h-4 bg-red-600 rounded-t-sm rounded-b-md shadow-[0_0_10px_#EF4444] animate-ping" style={{ animationIterationCount: 2 }} />
                        )}
                        {tilakApplied && (
                          <div className="absolute top-2 w-2 h-3.5 bg-red-600 rounded-t-sm rounded-b-md shadow-[0_0_8px_#EF4444]" />
                        )}
                      </div>
                      <span className="text-xs font-serif-luxury font-bold text-[#F5C451] mt-1">
                        {siblingName}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Ritual Instruction & Action */}
                <div className="text-center space-y-4 max-w-sm">
                  {!tilakApplied ? (
                    <button
                      onClick={handleApplyTilak}
                      className="px-6 py-3 rounded-full bg-gradient-to-r from-[#8F1239] to-[#E11D48] text-[#FFF7E6] font-bold text-xs sm:text-sm tracking-wider uppercase shadow-[0_0_20px_rgba(225,29,72,0.5)] hover:scale-105 transition-all flex items-center justify-center space-x-2 mx-auto"
                    >
                      <Flame className="w-4 h-4 text-amber-300" />
                      <span>Step 1: Apply Sacred Tilak</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleTieRakhi}
                      disabled={isTyingAnimation}
                      className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#8F1239] via-[#D4AF37] to-[#8F1239] text-[#0A0508] font-bold text-sm tracking-wider uppercase shadow-[0_0_30px_rgba(212,175,55,0.6)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-2 mx-auto"
                    >
                      <Heart className="w-4 h-4 fill-[#0A0508]" />
                      <span>{isTyingAnimation ? 'Tying Rakhi...' : 'Step 2: Tie The Rakhi Now'}</span>
                    </button>
                  )}
                  <p className="text-xs text-[#FFF7E6]/70">
                    {!tilakApplied
                      ? 'Tap "Apply Sacred Tilak" to place the auspicious kumkum on your sibling\'s forehead.'
                      : 'Tilak applied with prayers! Now tie the sacred Rakhi to seal the bond.'}
                  </p>
                </div>
              </div>
            )}

            {/* Step 3: Tied State / Success Celebration Card */}
            {step === 'tied' && (
              <div className="w-full flex flex-col items-center text-center space-y-6 animate-in zoom-in-90 duration-700">
                {/* Rakhi on Sacred Wrist Card */}
                <div className="relative py-2">
                  <div className="absolute -inset-6 bg-[#D4AF37]/25 rounded-full blur-2xl animate-pulse" />
                  <RakhiIllustration
                    type={selectedRakhi.patternType}
                    size={320}
                    glow={true}
                  />
                </div>

                <div className="space-y-2">
                  <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Rakhi Tied With Love ❤️</span>
                  </div>

                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-extrabold text-[#FFF7E6]">
                    Bond Sealed Forever!
                  </h3>

                  <p className="text-xs sm:text-sm text-[#FFF7E6]/85 max-w-md mx-auto leading-relaxed">
                    <strong>{yourName}</strong> has lovingly tied the sacred <strong>{selectedRakhi.name}</strong> on <strong>{siblingName}</strong>’s wrist with prayers of protection, joy, and lifelong togetherness.
                  </p>
                </div>

                {/* Sweet Offering & Actions */}
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  {!sweetOffered ? (
                    <button
                      onClick={handleOfferSweet}
                      className="px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-neutral-950 font-bold text-xs uppercase tracking-wider shadow-lg hover:scale-105 transition-all flex items-center space-x-1.5"
                    >
                      <span>🍬 Offer Virtual Kaju Katli</span>
                    </button>
                  ) : (
                    <span className="px-4 py-2 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F5C451] text-xs font-medium flex items-center space-x-1.5">
                      <span>✨ Sweet Celebrated! Happy Rakhi!</span>
                    </span>
                  )}

                  <button
                    onClick={handleShare}
                    className="px-5 py-2.5 rounded-full bg-[#1A0811] hover:bg-[#8F1239]/40 border border-[#D4AF37]/40 text-[#FFF7E6] text-xs font-medium tracking-wide flex items-center space-x-1.5 transition-all"
                  >
                    <Share2 className="w-3.5 h-3.5 text-[#F5C451]" />
                    <span>Share Celebration</span>
                  </button>

                  <button
                    onClick={handleReset}
                    className="px-4 py-2.5 rounded-full bg-transparent hover:bg-white/5 text-[#FFF7E6]/60 hover:text-[#FFF7E6] text-xs transition-all flex items-center space-x-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Tie Another</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Customization Form & Design Selector */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-gold-card p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/30 shadow-2xl space-y-6">
            <div className="space-y-1 border-b border-[#D4AF37]/20 pb-4">
              <h3 className="font-serif-luxury font-bold text-xl text-[#FFF7E6] flex items-center space-x-2">
                <Award className="w-5 h-5 text-[#F5C451]" />
                <span>Customize Your Ritual</span>
              </h3>
              <p className="text-xs text-[#FFF7E6]/70">
                Personalize names and pick your favorite Rakhi design.
              </p>
            </div>

            <form onSubmit={handleStartRitual} className="space-y-4">
              {/* Your Name Input */}
              <div className="space-y-1.5">
                <label htmlFor="your-name-input" className="block text-xs font-medium text-[#F5C451] tracking-wider uppercase">
                  Your Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#FFF7E6]/40">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    id="your-name-input"
                    type="text"
                    required
                    value={yourName}
                    onChange={(e) => setYourName(e.target.value)}
                    placeholder="e.g. Aarav / Priya"
                    className="w-full pl-10 pr-4 py-3 bg-[#0A0508]/80 border border-[#D4AF37]/30 rounded-xl text-sm text-[#FFF7E6] placeholder-[#FFF7E6]/30 focus:outline-none focus:border-[#F5C451] focus:ring-1 focus:ring-[#F5C451] transition-all"
                  />
                </div>
              </div>

              {/* Sibling Name Input */}
              <div className="space-y-1.5">
                <label htmlFor="sibling-name-input" className="block text-xs font-medium text-[#F5C451] tracking-wider uppercase">
                  Sibling's Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#FFF7E6]/40">
                    <Heart className="w-4 h-4" />
                  </div>
                  <input
                    id="sibling-name-input"
                    type="text"
                    required
                    value={siblingName}
                    onChange={(e) => setSiblingName(e.target.value)}
                    placeholder="e.g. Diya / Rohan"
                    className="w-full pl-10 pr-4 py-3 bg-[#0A0508]/80 border border-[#D4AF37]/30 rounded-xl text-sm text-[#FFF7E6] placeholder-[#FFF7E6]/30 focus:outline-none focus:border-[#F5C451] focus:ring-1 focus:ring-[#F5C451] transition-all"
                  />
                </div>
              </div>

              {/* Rakhi Design Quick Selector */}
              <div className="space-y-2 pt-1">
                <label className="block text-xs font-medium text-[#F5C451] tracking-wider uppercase">
                  Choose Sacred Rakhi Design
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {RAKHI_DESIGNS.map((rakhi) => {
                    const isSelected = selectedRakhiId === rakhi.id;
                    return (
                      <button
                        key={rakhi.id}
                        type="button"
                        onClick={() => {
                          setSelectedRakhiId(rakhi.id);
                          soundManager.playBell(880, 0.5);
                        }}
                        className={`p-2 rounded-xl text-left border transition-all flex flex-col items-center justify-center space-y-1 text-center ${
                          isSelected
                            ? 'bg-[#8F1239]/50 border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.4)] scale-[1.02] ring-1 ring-[#D4AF37]'
                            : 'bg-[#14080E]/60 border-[#D4AF37]/20 hover:border-[#D4AF37]/50 hover:bg-[#8F1239]/20'
                        }`}
                      >
                        <RakhiIllustration type={rakhi.patternType} size={60} glow={false} />
                        <span className="text-[11px] font-medium text-[#FFF7E6] line-clamp-1">
                          {rakhi.name.split('&')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit / Begin Ritual Button */}
              {step === 'input' && (
                <button
                  type="submit"
                  id="begin-ritual-btn"
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#8F1239] via-[#D4AF37] to-[#8F1239] text-[#0A0508] font-serif-luxury font-bold text-sm tracking-wider uppercase shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(245,196,81,0.7)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
                >
                  <Sparkles className="w-4 h-4 fill-[#0A0508]" />
                  <span>Begin Digital Ritual</span>
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
