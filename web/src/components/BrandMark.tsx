interface BrandMarkProps {
  size?: number;
}

export function BrandMark({ size = 40 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      style={{ borderRadius: Math.round(size * 0.25), flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="dqCrestBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0A192F" />
          <stop offset="100%" stopColor="#173A67" />
        </linearGradient>
        <linearGradient id="dqGoldSun" x1="26" y1="8" x2="38" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#dqCrestBg)" />
      <rect x="1" y="1" width="62" height="62" rx="15" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
      <circle cx="32" cy="14" r="4" fill="url(#dqGoldSun)" />
      <path
        d="M21 16.5C27.2 11.8 36.8 11.8 43 16.5"
        stroke="#FDE68A"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path d="M9 50L22 29L33 43L44 31L55 50H9Z" fill="#1D5B9B" />
      <path d="M13 50L32 20L51 50H13Z" fill="#FFFFFF" />
      <path d="M24 50L32 36L40 50H24Z" fill="#EAF2FB" />
      <rect x="13" y="51.5" width="38" height="2.5" rx="1.25" fill="#D97706" />
    </svg>
  );
}
