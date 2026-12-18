import { useEffect, useRef, useState } from 'react';
import { pickImage, imgUrl } from '../data/imageRegister.js';
import Icon from './Icon.jsx';

const KINDS = {
  consulting: ['chart', 210], engineering: ['cad', 215], project: ['plan', 205], cnc: ['gear', 212],
  vmc: ['spindle', 218], laser: ['laser', 222], sheet: ['sheet', 208], roll: ['roll', 214],
  tube: ['tube', 220], diecast: ['cast', 205], injection: ['mould', 216], powder: ['spray', 224],
  gfrp: ['layers', 200], pcb: ['chip', 150], electrical: ['bolt', 226], magnet: ['magnet', 230],
  assembly: ['wrench', 210], weld: ['weld', 218], wind: ['wind', 195], solar: ['bolt', 40], hybrid: ['wind', 195],
  trading: ['globe', 208], hero: ['gear', 214], quality: ['ruler', 212], person: ['user', 215], facility: ['shield', 210],
};

/**
 * Image slot. Uses the illustrative photo registered for `kind` (index `n`), served responsively
 * from Unsplash in modern formats and lazy-loaded. If no photo is registered (e.g. director
 * portraits) or the image fails, renders a branded placeholder instead.
 */
export default function Visual({ kind = 'hero', n = 0, label = '', ratio = '16/10', className = '', badge = true, big = false, eager = false, sizes = '(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw' }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);
  // If the image finished loading before React attached onLoad (cache), reveal it immediately.
  useEffect(() => { if (imgRef.current?.complete && imgRef.current.naturalWidth) setLoaded(true); }, []);
  const entry = pickImage(kind, n);
  const [icon, hue] = KINDS[kind] || KINDS.hero;
  const showImg = entry && !failed;
  const alt = label || entry?.alt || '';

  return (
    <div className={`visual ${className} ${loaded ? 'is-loaded' : ''}`} style={{ aspectRatio: ratio, '--h': hue }} data-kind={kind}>
      {showImg ? (
        <img
          ref={imgRef}
          src={imgUrl(entry, 1600)}
          srcSet={entry.src ? undefined : [640, 1024, 1600, 2400].map((w) => `${imgUrl(entry, w)} ${w}w`).join(', ')}
          sizes={sizes}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchpriority={eager ? 'high' : undefined}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="ph" role="img" aria-label={label ? `Placeholder: ${label}` : 'Placeholder image'}>
          <div className="ph-grid" />
          <div className="ph-glow" />
          <Icon name={icon} size={big ? 84 : 54} stroke={1.1} className="ph-icon" />
          {label && <span className="ph-label">{label}</span>}
        </div>
      )}
      {badge && <span className="visual-badge" title="Illustrative stock image — not a KERNVEX facility, product or project">Illustrative</span>}
    </div>
  );
}
