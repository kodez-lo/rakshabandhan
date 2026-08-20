import React, { useEffect, useState } from 'react';
import { ArrowDown, Gift, Heart, PenTool, Sparkles } from 'lucide-react';

const steps = [
  { id: 'hero', label: 'Begin', icon: Sparkles },
  { id: 'tie-rakhi', label: 'Tie', icon: Heart },
  { id: 'wish-generator', label: 'Write', icon: PenTool },
  { id: 'gift-reveal', label: 'Reveal', icon: Gift },
];

export const JourneyRail: React.FC = () => {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    steps.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <aside className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2" aria-label="Experience progress">
      <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#0A0508]/55 backdrop-blur-xl p-2 shadow-[0_20px_50px_rgba(0,0,0,.45)]">
        {steps.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => go(id)}
              aria-label={`Go to ${label}`}
              aria-current={isActive ? 'step' : undefined}
              className={`group flex items-center gap-2 rounded-xl px-2.5 py-2 transition-all ${isActive ? 'bg-[#8F1239]/45 text-[#FFF7E6]' : 'text-[#FFF7E6]/45 hover:text-[#F5C451] hover:bg-white/5'}`}
            >
              <span className={`text-[9px] font-mono uppercase tracking-wider transition-all ${isActive ? 'w-12 opacity-100' : 'w-0 opacity-0 overflow-hidden'}`}>{label}</span>
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#F5C451]' : ''}`} />
            </button>
          );
        })}
      </div>
      <ArrowDown className="w-3.5 h-3.5 text-[#F5C451]/35 mr-3 animate-bounce" />
    </aside>
  );
};
