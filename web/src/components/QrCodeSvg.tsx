import { useMemo } from 'react';
import { generateQrMatrix } from '../utils/qrCode';

interface QrCodeSvgProps {
  value: string;
  size?: number;
  label?: string;
}

export function QrCodeSvg({ value, size = 188, label = 'QR Code for Digital Quetta App' }: QrCodeSvgProps) {
  const matrix = useMemo(() => generateQrMatrix(value), [value]);
  const quiet = 4;
  const dim = matrix.length + quiet * 2;

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 14,
        background: '#ffffff',
        borderRadius: 18,
        border: '1px solid var(--border-subtle)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${dim} ${dim}`}
        role="img"
        aria-label={label}
        shapeRendering="crispEdges"
      >
        <rect width={dim} height={dim} fill="#ffffff" />
        {matrix.map((row, r) =>
          row.map((dark, c) =>
            dark ? (
              <rect
                key={`${r}-${c}`}
                x={c + quiet}
                y={r + quiet}
                width={1}
                height={1}
                fill="#0b1f3a"
              />
            ) : null,
          ),
        )}
      </svg>
    </div>
  );
}
