import { BRAND } from '../config/brand.js';

/**
 * KERNVEX logo — the supplied master artwork (brand/kernvex-logo-master.jpg), not redrawn.
 *  - /logo.png       : master with the white background removed (for light backgrounds)
 *  - /logo-light.png : dark-background variant; black lettering shown white, blue sweep/star/accents unchanged
 * Both are 1363×273 (≈5:1). Replace with an SVG/transparent master when KERNVEX supplies one.
 */
export default function Logo({ onDark = false, height = 44 }) {
  return (
    <img
      className="logo"
      src={onDark ? '/logo-light.png' : '/logo.png'}
      alt={`${BRAND.name} — ${BRAND.tagline}`}
      height={height}
      width={Math.round(height * (1363 / 273))}
      decoding="async"
      style={{ '--logo-h': `${height}px` }}
    />
  );
}
