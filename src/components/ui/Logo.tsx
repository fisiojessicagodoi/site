import React from 'react';

type LogoProps = {
  className?: string;
  size?: number;
  strokeWidth?: number;
  title?: string;
};

/** Símbolo da marca: portal acolhedor com a lótus (meio flor, meio broto), em uma linha só. */
export const SIMBOLO_PATH =
  'M40.2 124 C39 116 38.4 104 39 92 C43 62 62 47 85 47 C108 47 127 62 131 92 C133 102 133 114 132 128 C132 142 120 148 106 146 C96 144 89 136 85 124 C74 124 54 116 50 94 C56 90 78 100 85 124 C78 108 74 86 79 79 C82 75 88 75 91 79 C96 86 92 108 85 124 C92 100 114 90 120 94 C116 116 96 124 85 124 C81 136 74 144 64 146 C55 147.5 46 145.5 41.5 136';

const Logo: React.FC<LogoProps> = ({ className = '', size = 40, strokeWidth, title = 'Jéssica Godoi · Fisioterapia' }) => {
  const sw = strokeWidth ?? (size < 32 ? 4.4 : size < 64 ? 3.4 : size < 140 ? 2.6 : 2.2);
  return (
    <svg
      viewBox="18 30 134 130"
      width={size}
      height={(size * 130) / 134}
      className={className}
      role="img"
      aria-label={title}
    >
      <path
        d={SIMBOLO_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Logo;
