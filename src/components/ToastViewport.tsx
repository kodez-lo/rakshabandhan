import React, { useEffect, useState } from 'react';
import { Check, Sparkles, X } from 'lucide-react';

export const ToastViewport: React.FC = () => {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let timer: number | undefined;
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (!detail) return;
      setMessage(detail);
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => setMessage(null), 2800);
    };
    window.addEventListener('rakhiverse-toast', handler);
    return () => {
      window.removeEventListener('rakhiverse-toast', handler);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  if (!message) return null;

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[120] w-[calc(100%-2rem)] max-w-sm" role="status" aria-live="polite">
      <div className="flex items-center gap-3 rounded-2xl border border-[#D4AF37]/35 bg-[#12070D]/92 backdrop-blur-2xl px-4 py-3 shadow-[0_20px_60px_rgba(0,0,0,.6),0_0_30px_rgba(212,175,55,.12)]">
        <span className="grid place-items-center w-8 h-8 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/25">
          <Check className="w-4 h-4 text-[#F5C451]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-[#FFF7E6] truncate">{message}</p>
          <p className="text-[9px] text-[#FFF7E6]/45 uppercase tracking-[.16em]">RakhiVerse</p>
        </div>
        <button type="button" onClick={() => setMessage(null)} aria-label="Dismiss notification" className="p-1.5 text-[#FFF7E6]/40 hover:text-[#FFF7E6]">
          <X className="w-3.5 h-3.5" />
        </button>
        <Sparkles className="absolute -top-2 -right-2 w-4 h-4 text-[#F5C451]" />
      </div>
    </div>
  );
};
