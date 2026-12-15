interface BrandMarkProps {
  size?: number;
  decorative?: boolean;
}

export function BrandMark({ size = 40, decorative = true }: BrandMarkProps) {
  return (
    <img
      src="/branding/dq-logo-icon.png"
      width={size}
      height={size}
      alt={decorative ? '' : 'Digital Quetta official emblem'}
      aria-hidden={decorative ? true : undefined}
      decoding="async"
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.22),
        objectFit: 'cover',
        flexShrink: 0,
        display: 'block',
        border: '1px solid rgba(255, 255, 255, 0.16)',
      }}
    />
  );
}
