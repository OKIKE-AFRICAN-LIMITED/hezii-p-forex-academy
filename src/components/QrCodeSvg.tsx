interface QrCodeSvgProps {
  value: string;
  size?: number;
}

/**
 * Deterministic SVG QR-matrix visual for Event Attendance Tickets & Certificate Verification.
 */
export function QrCodeSvg({ value, size = 128 }: QrCodeSvgProps) {
  const cells = 21;
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinder = (r: number, c: number) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= cells - 7;
    const inBottomLeft = r >= cells - 7 && c < 7;
    return inTopLeft || inTopRight || inBottomLeft;
  };

  const finderFilled = (r: number, c: number) => {
    const lr = r >= cells - 7 ? r - (cells - 7) : r;
    const lc = c >= cells - 7 ? c - (cells - 7) : c;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  const rects: { r: number; c: number }[] = [];
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      if (isFinder(r, c)) {
        if (finderFilled(r, c)) rects.push({ r, c });
      } else {
        const seed = Math.imul(hash ^ (r * 31 + c * 17), 2654435761) >>> 0;
        if (seed % 3 !== 0) rects.push({ r, c });
      }
    }
  }

  const cellSize = size / (cells + 2);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`QR Code for ${value}`}
      className="bg-white rounded-[3px] border border-[#DCE4DE]"
    >
      <rect width={size} height={size} fill="#FFFFFF" />
      {rects.map(({ r, c }) => (
        <rect
          key={`${r}-${c}`}
          x={(c + 1) * cellSize}
          y={(r + 1) * cellSize}
          width={cellSize + 0.15}
          height={cellSize + 0.15}
          fill="#062C1E"
        />
      ))}
    </svg>
  );
}
