import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Gift, RotateCcw, Share2, CheckCircle2 } from 'lucide-react';
import { soundManager } from '../utils/audio';
import { useVideos } from '../context/VideoContext';
import { dispatchToast, readProfile } from '../utils/storage';

export const GiftReveal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [profile, setProfile] = useState<{ yourName?: string; siblingName?: string; message?: string }>({});
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const { giftVideo, giftPoster } = useVideos();

  useEffect(() => {
    const loadProfile = () => setProfile(readProfile());
    loadProfile();
    window.addEventListener('rakhiverse-profile-updated', loadProfile);
    return () => window.removeEventListener('rakhiverse-profile-updated', loadProfile);
  }, []);

  const siblingName = profile.siblingName?.trim() || 'your sibling';
  const senderName = profile.yourName?.trim() || 'someone who loves you';
  const finalMessage =
    profile.message?.trim() ||
    `May our bond grow stronger with every laugh, every memory and every year.`;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    setVideoLoaded(false);
    video.load();
    video.play().catch(() => {});
  }, [giftVideo]);

  useEffect(() => () => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  const handleOpenGift = () => {
    if (isOpen || isOpening) return;
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
    setIsOpening(true);
    soundManager.playGiftUnlock();

    const openTimer = window.setTimeout(() => {
      setIsOpen(true);
      setIsOpening(false);

      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.55 },
        colors: ['#D4AF37', '#F5C451', '#8F1239', '#5B21B6', '#FFF7E6'],
      });

      const burstTimer = window.setTimeout(() => {
        confetti({
          particleCount: 80,
          angle: 60,
          spread: 70,
          origin: { x: 0.1, y: 0.6 },
          colors: ['#F5C451', '#E11D48', '#FFF7E6'],
        });
        confetti({
          particleCount: 80,
          angle: 120,
          spread: 70,
          origin: { x: 0.9, y: 0.6 },
          colors: ['#F5C451', '#E11D48', '#FFF7E6'],
        });
      }, 300);
      timersRef.current.push(burstTimer);
    }, 1200);
    timersRef.current.push(openTimer);
  };

  const handleReset = () => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
    soundManager.playBell(659.25, 0.8);
    setIsOpen(false);
    setIsOpening(false);
  };

  const handleShareSurprise = async () => {
    const text = `🎁 Happy Raksha Bandhan, ${siblingName}! ${finalMessage} — ${senderName} • RakhiVerse`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Raksha Bandhan for ${siblingName}`,
          text,
          url: window.location.href,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        dispatchToast('Surprise message copied!');
      } else {
        dispatchToast('Sharing is unavailable on this device.');
      }
    } catch {
      // User cancelled sharing; no action needed.
    }
  };

  return (
    <section
      id="gift-reveal"
      className="relative min-h-[100svh] py-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center overflow-hidden"
      aria-labelledby="gift-title"
    >
      <div className="absolute inset-0 z-0 overflow-hidden film-grain">
        <img src={giftPoster} alt="" aria-hidden="true" className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${videoLoaded ? 'opacity-0' : 'opacity-100'}`} />
        <video
          ref={videoRef}
          key={giftVideo}
          src={giftVideo}
          poster={giftPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setVideoLoaded(true)}
          onCanPlay={() => setVideoLoaded(true)}
          onError={() => setVideoLoaded(false)}
          className={`relative w-full h-full object-cover object-center transition-opacity duration-1000 ${videoLoaded ? 'opacity-50' : 'opacity-0'}`}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,5,8,.72)_70%,#0A0508_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0508] via-[#0A0508]/15 to-[#0A0508]" />
      </div>

      <div className="relative z-10 max-w-4xl w-full mx-auto text-center space-y-8 flex flex-col items-center">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#8F1239]/45 border border-[#D4AF37]/45 text-xs font-mono tracking-widest text-[#F5C451] uppercase">
            <Gift className="w-3.5 h-3.5" />
            <span>THE FINAL REVEAL</span>
          </div>

          <h2 id="gift-title" className="font-decorative text-4xl sm:text-6xl font-extrabold tracking-wide text-[#FFF7E6]">
            ONE LAST <span className="gold-gradient-text">SURPRISE...</span>
          </h2>

          <p className="text-sm sm:text-lg text-[#FFF7E6]/90 max-w-lg mx-auto font-light">
            {!isOpen
              ? `A little surprise for ${siblingName}. Tap the gift when you're ready.`
              : `A token of love from ${senderName}, made especially for ${siblingName}.`}
          </p>
        </div>

        <div className="relative w-full py-6 flex flex-col items-center justify-center min-h-[390px]">
          {!isOpen ? (
            <div
              onClick={handleOpenGift}
              id="interactive-gift-box"
              role="button"
              tabIndex={0}
              aria-label="Open the RakhiVerse gift"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenGift();
                }
              }}
              className={`relative cursor-pointer group select-none transition-all duration-700 ${isOpening ? 'scale-110 rotate-2 gift-opening' : 'hover:scale-105 animate-float-slow'}`}
            >
              <div className="absolute -inset-14 bg-[radial-gradient(circle,rgba(245,196,81,.34),rgba(143,18,57,.18),transparent_68%)] rounded-full blur-2xl group-hover:opacity-100 transition-opacity" />

              <div className="relative w-48 h-44 sm:w-60 sm:h-52 gift-box-shell">
                <div className="gift-light absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full bg-[#FFF7E6] blur-3xl pointer-events-none" />

                <div className="absolute bottom-0 inset-x-0 h-36 sm:h-44 rounded-b-2xl rounded-t-lg bg-gradient-to-br from-[#A41345] via-[#640A27] to-[#25030D] border-2 border-[#D4AF37] shadow-[0_30px_70px_rgba(0,0,0,.85),inset_0_2px_15px_rgba(255,247,230,.18)] overflow-hidden">
                  <div className="gift-ribbon absolute inset-x-0 top-1/2 -translate-y-1/2 h-8 bg-gradient-to-r from-[#AA7A1E] via-[#F5C451] to-[#AA7A1E] border-y border-[#FFF7E6]/40 shadow-[0_0_18px_rgba(245,196,81,.35)]" />
                  <div className="gift-ribbon absolute inset-y-0 left-1/2 -translate-x-1/2 w-9 bg-gradient-to-b from-[#AA7A1E] via-[#F5C451] to-[#AA7A1E] border-x border-[#FFF7E6]/40" />
                  <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_20%,rgba(255,247,230,.12)_40%,transparent_60%)] bg-[length:220%_100%] group-hover:animate-[shimmer-sweep_2.2s_linear_infinite]" />
                  <div className="absolute inset-x-8 bottom-5 h-8 rounded-full bg-black/25 blur-xl" />
                </div>

                <div className="gift-lid absolute top-1 left-[-3%] w-[106%] h-12 sm:h-14 rounded-xl bg-gradient-to-br from-[#B8174F] via-[#7C0D30] to-[#360512] border-2 border-[#D4AF37] shadow-[0_15px_35px_rgba(0,0,0,.55)] z-20">
                  <div className="gift-ribbon absolute inset-y-0 left-1/2 -translate-x-1/2 w-9 bg-gradient-to-b from-[#FFF7E6] via-[#F5C451] to-[#D4AF37] border-x border-[#AA7A1E]/80" />
                </div>

                <div className="absolute z-30 -top-5 left-1/2 -translate-x-1/2 w-24 h-14">
                  <div className="absolute left-0 top-2 w-12 h-10 rounded-[60%_40%_60%_40%] bg-gradient-to-br from-[#FFF7E6] via-[#F5C451] to-[#D4AF37] border border-[#AA7A1E] -rotate-12 shadow-xl" />
                  <div className="absolute right-0 top-2 w-12 h-10 rounded-[40%_60%_40%_60%] bg-gradient-to-bl from-[#FFF7E6] via-[#F5C451] to-[#D4AF37] border border-[#AA7A1E] rotate-12 shadow-xl" />
                  <div className="absolute left-1/2 top-4 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-tr from-[#D4AF37] via-[#FFF7E6] to-[#F5C451] border border-[#AA7A1E] shadow-xl flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-[#8F1239]" />
                  </div>
                </div>

                <div className="absolute z-10 left-1/2 top-[62%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#0A0508]/85 border-2 border-[#D4AF37] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <Gift className="w-7 h-7 text-[#F5C451]" />
                </div>
              </div>

              <div className="mt-8">
                <span className="px-5 py-2 rounded-full bg-[#1A0811]/90 border border-[#D4AF37]/50 text-xs font-mono text-[#F5C451] tracking-widest uppercase shadow-xl inline-flex items-center gap-2 group-hover:border-[#F5C451]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isOpening ? 'UNLOCKING MAGIC...' : 'TAP TO UNWRAP'}</span>
                </span>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-2xl glass-gold-card p-6 sm:p-10 rounded-3xl border-2 border-[#D4AF37]/80 shadow-[0_30px_90px_rgba(212,175,55,.35)] space-y-7 animate-in zoom-in-95 duration-700 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,196,81,.18),transparent_45%)] pointer-events-none" />

              <div className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Surprise unlocked</span>
              </div>

              <div className="relative z-10 space-y-3">
                <div className="text-4xl">🎁</div>
                <h3 className="font-decorative text-3xl sm:text-4xl font-extrabold gold-gradient-text">
                  Happy Raksha Bandhan, {siblingName}! ❤️
                </h3>
                <p className="font-serif-luxury text-sm sm:text-base text-[#FFF7E6]/90 max-w-lg mx-auto leading-relaxed">
                  “{finalMessage}”
                </p>
              </div>

              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  ['🍫', 'Sweet Memories', 'Always'],
                  ['🪔', 'Warm Blessings', 'Forever'],
                  ['🪢', 'One Unbreakable Bond', 'Together'],
                  ['💌', 'A Promise', 'For Life'],
                ].map(([icon, title, sub]) => (
                  <div key={title} className="p-3.5 rounded-2xl bg-[#0A0508]/70 border border-[#D4AF37]/30 text-center space-y-1.5">
                    <span className="text-2xl block" aria-hidden="true">{icon}</span>
                    <span className="text-xs font-bold text-[#FFF7E6] block">{title}</span>
                    <span className="text-[10px] text-[#D4AF37] block">{sub}</span>
                  </div>
                ))}
              </div>

              <div className="relative z-10 pt-4 border-t border-[#D4AF37]/30 flex flex-wrap justify-center gap-3">
                <button onClick={handleShareSurprise} className="px-6 py-3 rounded-full bg-gradient-to-r from-[#8F1239] via-[#D4AF37] to-[#8F1239] text-[#0A0508] font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(212,175,55,.4)] hover:scale-105 transition-all flex items-center gap-2">
                  <Share2 className="w-4 h-4" /> Share Surprise
                </button>
                <button onClick={handleReset} className="px-5 py-3 rounded-full bg-[#1A0811] hover:bg-[#8F1239]/40 border border-[#D4AF37]/40 text-[#FFF7E6] text-xs font-medium tracking-wide flex items-center gap-2 transition-all">
                  <RotateCcw className="w-4 h-4 text-[#D4AF37]" /> Unwrap Again
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
