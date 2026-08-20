import React from 'react';

interface RakhiIllustrationProps {
  type: 'ruby' | 'rudraksha' | 'floral' | 'minimal' | 'sapphire' | 'pearl' | string;
  size?: number | string;
  className?: string;
  glow?: boolean;
  interactive?: boolean;
}

export const RakhiIllustration: React.FC<RakhiIllustrationProps> = ({
  type = 'ruby',
  size = 280,
  className = '',
  glow = true,
  interactive = false
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${glow ? 'animate-pulse-glow' : ''} ${className}`}
      style={{ width: typeof size === 'number' ? `${size}px` : size, height: typeof size === 'number' ? `${size * 0.45}px` : 'auto' }}
    >
      <svg
        viewBox="0 0 600 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full drop-shadow-2xl transition-transform duration-500 ${interactive ? 'hover:scale-105' : ''}`}
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="gold-foil" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF7E6" />
            <stop offset="30%" stopColor="#F5C451" />
            <stop offset="70%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#AA7A1E" />
          </linearGradient>

          <linearGradient id="ruby-gem" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FB7185" />
            <stop offset="40%" stopColor="#E11D48" />
            <stop offset="80%" stopColor="#881337" />
            <stop offset="100%" stopColor="#4C0519" />
          </linearGradient>

          <linearGradient id="sapphire-gem" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="40%" stopColor="#2563EB" />
            <stop offset="80%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          <linearGradient id="pearl-gem" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#FDF2F8" />
            <stop offset="80%" stopColor="#F472B6" />
            <stop offset="100%" stopColor="#DB2777" />
          </linearGradient>

          <linearGradient id="crimson-thread" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8F1239" stopOpacity="0.2" />
            <stop offset="25%" stopColor="#E11D48" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="75%" stopColor="#E11D48" />
            <stop offset="100%" stopColor="#8F1239" stopOpacity="0.2" />
          </linearGradient>

          <linearGradient id="gold-thread" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.2" />
            <stop offset="30%" stopColor="#F5C451" />
            <stop offset="70%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.2" />
          </linearGradient>

          <filter id="gold-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* THREADS (LEFT & RIGHT) */}
        {/* Main Silk Wave Thread Left */}
        <path
          d="M 10 120 Q 80 80, 150 120 T 260 120"
          stroke="url(#crimson-thread)"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 10 120 Q 80 150, 150 120 T 260 120"
          stroke="url(#gold-thread)"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Left Pearl/Gold Beads */}
        <circle cx="70" cy="115" r="7" fill="url(#gold-foil)" />
        <circle cx="120" cy="122" r="5" fill="#881337" />
        <circle cx="170" cy="118" r="9" fill="url(#gold-foil)" stroke="#AA7A1E" strokeWidth="1.5" />
        <circle cx="210" cy="120" r="6" fill="#F5C451" />

        {/* Main Silk Wave Thread Right */}
        <path
          d="M 340 120 Q 420 80, 480 120 T 590 120"
          stroke="url(#crimson-thread)"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 340 120 Q 420 150, 480 120 T 590 120"
          stroke="url(#gold-thread)"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Right Pearl/Gold Beads */}
        <circle cx="390" cy="120" r="6" fill="#F5C451" />
        <circle cx="430" cy="118" r="9" fill="url(#gold-foil)" stroke="#AA7A1E" strokeWidth="1.5" />
        <circle cx="480" cy="122" r="5" fill="#881337" />
        <circle cx="530" cy="115" r="7" fill="url(#gold-foil)" />

        {/* CENTER MEDALLION ACCORDING TO TYPE */}
        <g transform="translate(300, 120)">
          {type === 'ruby' && (
            <>
              {/* Outer Radiance Petals */}
              <circle r="72" fill="url(#gold-foil)" opacity="0.15" />
              {/* 16 Golden Sun Rays */}
              {[...Array(16)].map((_, i) => (
                <g key={i} transform={`rotate(${i * 22.5})`}>
                  <path d="M 0 -70 L 6 -52 L -6 -52 Z" fill="url(#gold-foil)" />
                  <circle cx="0" cy="-60" r="2.5" fill="#E11D48" />
                </g>
              ))}
              {/* Outer Golden Ring */}
              <circle r="52" fill="url(#gold-foil)" stroke="#AA7A1E" strokeWidth="2" />
              {/* Filigree Inner Ring */}
              <circle r="46" fill="#4C0519" stroke="url(#gold-foil)" strokeWidth="3" strokeDasharray="4 2" />
              {/* 8 Inner Petals with Ruby accents */}
              {[...Array(8)].map((_, i) => (
                <g key={i} transform={`rotate(${i * 45})`}>
                  <path d="M 0 -42 Q 10 -30 0 -18 Q -10 -30 0 -42" fill="url(#gold-foil)" />
                  <circle cx="0" cy="-30" r="3" fill="#FB7185" />
                </g>
              ))}
              {/* Center Golden Gem Mount */}
              <circle r="26" fill="url(#gold-foil)" stroke="#FFF7E6" strokeWidth="1.5" />
              {/* Radiant Faceted Ruby */}
              <circle r="20" fill="url(#ruby-gem)" />
              {/* Diamond cut highlight */}
              <path d="M -8 -10 L 0 -16 L 8 -10 L 10 0 L 4 10 L -4 10 L -10 0 Z" fill="#FFF" opacity="0.35" />
              <circle cx="-5" cy="-6" r="3.5" fill="#FFF" opacity="0.75" />
            </>
          )}

          {type === 'rudraksha' && (
            <>
              {/* Spiritual Aura */}
              <circle r="70" fill="#EA580C" opacity="0.2" />
              {[...Array(12)].map((_, i) => (
                <g key={i} transform={`rotate(${i * 30})`}>
                  <path d="M 0 -65 Q 8 -50 0 -38 Q -8 -50 0 -65" fill="url(#gold-foil)" />
                  <circle cx="0" cy="-56" r="3" fill="#C2410C" />
                </g>
              ))}
              {/* Sacred Ring */}
              <circle r="48" fill="#7C2D12" stroke="url(#gold-foil)" strokeWidth="3.5" />
              <circle r="40" fill="#C2410C" stroke="#FDE047" strokeWidth="1.5" strokeDasharray="3 3" />
              {/* Rudraksha 5 Mukhi Textured Core */}
              <circle r="28" fill="#451A03" stroke="url(#gold-foil)" strokeWidth="2" />
              <path d="M -22 0 Q 0 -10 22 0" stroke="#78350F" strokeWidth="2" />
              <path d="M -15 -18 Q 0 0 15 18" stroke="#78350F" strokeWidth="2" />
              <path d="M -15 18 Q 0 0 15 -18" stroke="#78350F" strokeWidth="2" />
              <circle cx="0" cy="0" r="10" fill="url(#gold-foil)" />
              <circle cx="0" cy="0" r="5" fill="#DC2626" />
            </>
          )}

          {type === 'floral' && (
            <>
              {/* Saffron & Marigold Petals */}
              <circle r="68" fill="#FEF08A" opacity="0.25" />
              {[...Array(12)].map((_, i) => (
                <g key={i} transform={`rotate(${i * 30})`}>
                  <ellipse cx="0" cy="-46" rx="9" ry="18" fill="#F59E0B" stroke="#D97706" strokeWidth="1" />
                  <ellipse cx="0" cy="-44" rx="5" ry="12" fill="#FDE047" />
                </g>
              ))}
              {/* Secondary Layer of Orange Petals */}
              {[...Array(8)].map((_, i) => (
                <g key={i} transform={`rotate(${i * 45 + 22.5})`}>
                  <ellipse cx="0" cy="-30" rx="8" ry="14" fill="#EA580C" stroke="url(#gold-foil)" strokeWidth="1" />
                </g>
              ))}
              {/* Center Pearl Core */}
              <circle r="22" fill="url(#gold-foil)" />
              <circle r="16" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2" />
              <circle cx="-4" cy="-4" r="3" fill="#FFF" opacity="0.9" />
            </>
          )}

          {type === 'minimal' && (
            <>
              {/* Modern Geometric Silhouette */}
              <circle r="66" fill="url(#gold-foil)" opacity="0.1" />
              {/* Hexagon & Diamond Sacred Geometry */}
              <polygon points="0,-58 50,-29 50,29 0,58 -50,29 -50,-29" stroke="url(#gold-foil)" strokeWidth="2.5" fill="none" />
              <polygon points="0,-48 41,-24 41,24 0,48 -41,24 -41,-24" fill="#18181B" stroke="url(#gold-foil)" strokeWidth="1.5" />
              {/* Rotated Diamond */}
              <polygon points="0,-36 36,0 0,36 -36,0" fill="url(#gold-foil)" />
              <polygon points="0,-24 24,0 0,24 -24,0" fill="#09090B" stroke="#FFF7E6" strokeWidth="1" />
              <circle cx="0" cy="0" r="8" fill="url(#gold-foil)" />
              <circle cx="0" cy="0" r="3" fill="#FFF7E6" />
            </>
          )}

          {type === 'sapphire' && (
            <>
              {/* Royal Sapphire Sunburst */}
              <circle r="72" fill="#1E40AF" opacity="0.2" />
              {[...Array(16)].map((_, i) => (
                <g key={i} transform={`rotate(${i * 22.5})`}>
                  <path d="M 0 -68 L 5 -50 L -5 -50 Z" fill="url(#gold-foil)" />
                  <circle cx="0" cy="-58" r="2" fill="#93C5FD" />
                </g>
              ))}
              <circle r="52" fill="url(#gold-foil)" stroke="#B45309" strokeWidth="2" />
              <circle r="44" fill="#0F172A" stroke="url(#gold-foil)" strokeWidth="2" strokeDasharray="3 3" />
              {/* Sapphire Gemstone */}
              <circle r="26" fill="url(#gold-foil)" />
              <circle r="20" fill="url(#sapphire-gem)" stroke="#93C5FD" strokeWidth="1" />
              <polygon points="0,-16 14,-5 9,14 -9,14 -14,-5" fill="#60A5FA" opacity="0.35" />
              <circle cx="-5" cy="-6" r="3.5" fill="#FFF" opacity="0.85" />
            </>
          )}

          {type === 'pearl' && (
            <>
              {/* Celestial Rose Pearl & Petals */}
              <circle r="70" fill="#F472B6" opacity="0.18" />
              {[...Array(8)].map((_, i) => (
                <g key={i} transform={`rotate(${i * 45})`}>
                  <circle cx="0" cy="-45" r="10" fill="#FFF1F2" stroke="url(#gold-foil)" strokeWidth="1.5" />
                  <circle cx="0" cy="-45" r="4" fill="#F43F5E" />
                </g>
              ))}
              <circle r="40" fill="url(#gold-foil)" stroke="#F43F5E" strokeWidth="1" />
              <circle r="32" fill="#881337" stroke="#FFF7E6" strokeWidth="1.5" />
              <circle r="20" fill="url(#pearl-gem)" />
              <circle cx="-5" cy="-5" r="4" fill="#FFF" opacity="0.9" />
            </>
          )}
        </g>
      </svg>
    </div>
  );
};
