// A simple flat illustration used when a product has no photo yet.
import type { Category } from "@/data/products";

type Props = {
  art: Category["art"];
  colour?: string;
  label: string;
};

const WHITE = "#ffffff";

export function ProductArt({ art, colour = "#3a3a3a", label }: Props) {
  return (
    <svg
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
      className="block h-full w-full"
    >
      <rect width="400" height="400" fill={colour} />
      <ellipse cx="200" cy="334" rx="112" ry="14" fill="#000" opacity="0.18" />
      {art === "bottle" && (
        <g>
          <rect x="168" y="78" width="64" height="44" rx="8" fill="#151515" opacity="0.85" />
          <rect x="184" y="120" width="32" height="26" fill={WHITE} opacity="0.75" />
          <rect x="118" y="144" width="164" height="186" rx="26" fill={WHITE} opacity="0.92" />
          <rect x="148" y="212" width="104" height="52" rx="4" fill={colour} opacity="0.55" />
          <rect x="132" y="158" width="18" height="150" rx="9" fill={WHITE} opacity="0.6" />
        </g>
      )}
      {art === "jar" && (
        <g>
          <rect x="128" y="104" width="34" height="62" rx="10" fill="#151515" opacity="0.85" />
          <rect x="136" y="164" width="18" height="18" fill={WHITE} opacity="0.75" />
          <rect x="112" y="180" width="66" height="150" rx="16" fill={WHITE} opacity="0.92" />
          <rect x="196" y="214" width="106" height="30" rx="8" fill="#151515" opacity="0.85" />
          <rect x="190" y="240" width="118" height="90" rx="18" fill={WHITE} opacity="0.92" />
          <rect x="214" y="268" width="70" height="30" rx="4" fill={colour} opacity="0.55" />
        </g>
      )}
      {art === "candle" && (
        <g>
          <path d="M200 96 C214 120 222 136 214 154 C208 166 192 166 186 154 C178 136 188 120 200 96 Z" fill="#ffd36b" />
          <rect x="198" y="160" width="4" height="22" fill="#151515" />
          <rect x="126" y="176" width="148" height="154" rx="16" fill={WHITE} opacity="0.92" />
          <rect x="126" y="176" width="148" height="22" rx="11" fill={WHITE} opacity="0.7" />
          <rect x="150" y="236" width="100" height="44" rx="4" fill={colour} opacity="0.55" />
        </g>
      )}
      {art === "box" && (
        <g>
          <rect x="112" y="196" width="176" height="134" rx="6" fill={WHITE} opacity="0.92" />
          <rect x="100" y="166" width="200" height="40" rx="6" fill={WHITE} />
          <rect x="190" y="166" width="20" height="164" fill="#151515" opacity="0.85" />
          <ellipse cx="174" cy="150" rx="30" ry="18" fill="none" stroke="#151515" strokeOpacity="0.85" strokeWidth="12" />
          <ellipse cx="226" cy="150" rx="30" ry="18" fill="none" stroke="#151515" strokeOpacity="0.85" strokeWidth="12" />
        </g>
      )}
    </svg>
  );
}
