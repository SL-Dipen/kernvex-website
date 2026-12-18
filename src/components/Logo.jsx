import { BRAND } from '../config/brand.js';

/**
 * KERNVEX logo — faithful SVG rendition of the supplied artwork:
 * bold wordmark, blue orbital sweep with star, blue accents, tagline.
 * Swap-point: replace this component's body with <img src="/logo.svg"> once the
 * master logo file is supplied. `onDark` gives the dark-background variant.
 */
export default function Logo({ onDark = false, tagline = true, height = 44 }) {
  const ink = onDark ? '#ffffff' : '#0a0a0a';
  return (
    <svg
      className="logo"
      height={height}
      viewBox="0 0 330 100"
      role="img"
      aria-label={`${BRAND.name} — ${BRAND.tagline}`}
    >
      <defs>
        <linearGradient id={`sw${onDark}`} x1="0" x2="1">
          <stop offset="0" stopColor="#1d6dff" />
          <stop offset="1" stopColor="#7fb0ff" />
        </linearGradient>
      </defs>
      {/* orbital sweep + star */}
      <path d="M118 44C170 20 240 10 300 14" stroke={`url(#sw${onDark})`} strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M300 14l8-9 1 9 8 3-8 3-1 9-8-9-9-3z" fill="#1d6dff" transform="translate(-6 -2)" />
      {/* wordmark, skewed for the italic-industrial feel of the supplied logo */}
      <g transform="skewX(-8) translate(14 0)">
        <text x="0" y="72" fontFamily="Manrope, Inter, sans-serif" fontWeight="800" fontSize="52" letterSpacing="1" fill={ink}>
          KERN<tspan fill={ink}>VEX</tspan>
        </text>
        <rect x="6" y="52" width="26" height="5" fill="#1d6dff" />
        <rect x="238" y="54" width="30" height="5" fill="#1d6dff" transform="rotate(-0)" />
      </g>
      {tagline && (
        <g fill={onDark ? '#c7d2e6' : '#1a1f2b'}>
          <rect x="6" y="92" width="38" height="1.6" fill="#1d6dff" />
          <text x="54" y="96" fontFamily="Inter, sans-serif" fontWeight="500" fontSize="8.4" letterSpacing="3.4">
            WHERE ENGINEERING BECOMES ART
          </text>
          <rect x="284" y="92" width="38" height="1.6" fill="#1d6dff" />
        </g>
      )}
    </svg>
  );
}
