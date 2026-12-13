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
      style={{ borderRadius: 12, flexShrink: 0 }}
    >
      <rect width="64" height="64" rx="16" fill="#0B1F3A" />
      <path d="M10 50L22 29L32 42L44 30L54 50H10Z" fill="#3B82C4" />
      <path d="M14 50L32 18L50 50H14Z" fill="#FFFFFF" />
      <path
        d="M21 15C27.5 10.5 36.5 10.5 43 15"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="32" cy="13" r="3" fill="#D97706" />
    </svg>
  );
}
