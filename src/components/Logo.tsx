import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'light' | 'dark' | 'full';
  showText?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  variant = 'full',
  showText = true,
  className = ''
}) => {
  const sizeMap = {
    sm: 'w-10 h-10',
    md: 'w-13 h-13',
    lg: 'w-20 h-20',
    xl: 'w-28 h-28',
  };

  const textMap = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-xl',
    xl: 'text-2xl',
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* SVG Emblem matching the school's official crest */}
      <div className={`relative shrink-0 ${sizeMap[size]}`}>
        <svg viewBox="0 0 300 300" className="w-full h-full drop-shadow-sm">
          {/* Outer circle frame */}
          <circle cx="150" cy="150" r="142" fill="#FFFFFF" stroke="#084C24" strokeWidth="4" strokeDasharray="3 3" opacity="0.25" />
          <circle cx="150" cy="150" r="136" fill="#FFFFFF" stroke="#084C24" strokeWidth="4" />

          {/* Top Curved Text: CENTRO INFANTIL E COLÉGIO */}
          <path id="top-curve" d="M 40,150 A 110,110 0 1,1 260,150" fill="none" />
          <text fill="#084C24" fontSize="18" fontWeight="800" letterSpacing="3.2" fontFamily="'Outfit', sans-serif">
            <textPath href="#top-curve" startOffset="50%" textAnchor="middle">
              CENTRO INFANTIL E COLÉGIO
            </textPath>
          </text>

          {/* Bottom Curved Text: O PARAÍSO */}
          <path id="bottom-curve" d="M 255,160 A 108,108 0 0,1 45,160" fill="none" />
          <text fill="#084C24" fontSize="23" fontWeight="900" letterSpacing="4.5" fontFamily="'Outfit', sans-serif">
            <textPath href="#bottom-curve" startOffset="50%" textAnchor="middle">
              O PARAÍSO
            </textPath>
          </text>

          {/* Sun in upper-left quadrant with rays (Amarelo do logo #E9EA12) */}
          <g transform="translate(70, 75)">
            {/* Sun rays */}
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => (
              <line
                key={i}
                x1="40"
                y1="40"
                x2={40 + 34 * Math.cos((deg * Math.PI) / 180)}
                y2={40 + 34 * Math.sin((deg * Math.PI) / 180)}
                stroke="#E9EA12"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            ))}
            <circle cx="40" cy="40" r="26" fill="#E9EA12" stroke="#d5d60f" strokeWidth="2" />
            <circle cx="40" cy="40" r="21" fill="#FEFEE6" />
          </g>

          {/* Lush Green Canopy Tree representing Wisdom and Growth (Darker Green #084C24) */}
          <path
            d="M 125,180 C 120,165 110,145 95,140 C 80,135 85,115 100,110 C 95,95 110,80 130,85 C 140,75 160,72 175,82 C 190,75 210,80 215,95 C 230,100 235,120 225,135 C 240,145 235,165 215,170 C 205,172 195,168 190,162 C 180,175 160,182 145,178 Z"
            fill="#084C24"
            stroke="#042611"
            strokeWidth="2"
          />
          {/* Secondary foliage highlights */}
          <path
            d="M 115,135 C 105,130 110,115 120,112 C 118,102 130,92 142,96 C 150,88 165,86 175,94 C 185,90 198,95 200,105 C 210,110 212,125 205,135 C 195,145 180,135 170,140 C 155,130 130,140 115,135 Z"
            fill="#0B5F2E"
            opacity="0.9"
          />

          {/* Tree Trunk */}
          <path
            d="M 155,145 Q 160,175 162,210 L 148,210 Q 146,175 145,145 Z"
            fill="#78350F"
          />

          {/* Boy Silhouette (left) */}
          <g fill="#1E293B">
            {/* Head */}
            <circle cx="118" cy="165" r="11" />
            {/* Body looking up towards the tree */}
            <path d="M 112,176 C 107,185 104,198 105,215 L 115,215 C 116,203 118,195 122,185 C 127,188 132,180 128,176 Z" />
          </g>

          {/* Girl Silhouette (right, jumping/reaching joyfully) */}
          <g fill="#1E293B">
            {/* Head */}
            <circle cx="184" cy="162" r="10" />
            {/* Ponytail */}
            <path d="M 191,162 C 197,160 198,168 193,170 Z" />
            {/* Dress / Body in joyful motion */}
            <path d="M 180,172 C 176,182 170,195 166,212 L 180,212 C 185,200 192,192 196,180 C 194,175 187,172 180,172 Z" />
            {/* Extended leg in motion */}
            <path d="M 188,198 L 202,204 L 198,208 L 186,203 Z" />
          </g>
        </svg>
      </div>

      {/* Brand Text labels */}
      {showText && (
        <div className="flex flex-col justify-center">
          <span className={`font-medium tracking-tight text-slate-800 ${textMap[size]} leading-tight text-xs sm:text-sm`}>
            Centro Infantil e Colégio
          </span>
          <span className="font-extrabold tracking-wider text-[#084C24] uppercase font-serif text-base sm:text-lg leading-none mt-0.5">
            O Paraíso
          </span>
          <span className="text-[10px] font-medium text-slate-500 tracking-wider uppercase mt-0.5 hidden sm:block">
            Matola &bull; Maputo &bull; Moçambique
          </span>
        </div>
      )}
    </div>
  );
};
