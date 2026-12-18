import { useState } from 'react';
import Icon from './Icon.jsx';
import Visual from './Visual.jsx';
import Reveal from './Reveal.jsx';

/** FAQ accordion: one item open at a time, animated height. */
export function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="accordion">
      {items.map(([q, a], i) => (
        <Reveal key={q} delay={i * 50} className={`acc-item ${open === i ? 'open' : ''}`}>
          <button type="button" className="acc-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{q}</span>
            <span className="acc-ic"><Icon name="chevron" size={18} /></span>
          </button>
          <div className="acc-a" role="region"><div><p>{a}</p></div></div>
        </Reveal>
      ))}
    </div>
  );
}

/** Asymmetric photo mosaic (5 slots). `shots` = [[kind, n, label], ...] */
export function Mosaic({ shots }) {
  return (
    <div className="mosaic">
      {shots.map(([kind, n, label], i) => (
        <Reveal key={`${kind}${n}`} delay={i * 70} className={`m${i}`}>
          <Visual kind={kind} n={n} label={label} ratio="auto" sizes="(max-width: 640px) 100vw, 50vw" />
          <span className="m-cap">{label}</span>
        </Reveal>
      ))}
    </div>
  );
}

/** Compact "at a glance" facts row shown in page heroes. */
export function Glance({ items }) {
  return (
    <div className="glance">
      {items.map(([ic, t]) => <span key={t}><Icon name={ic} size={16} />{t}</span>)}
    </div>
  );
}

/** Document-style list of typical deliverables. */
export function DocList({ items }) {
  return (
    <div className="doclist">
      {items.map(([t, d], i) => (
        <Reveal key={t} delay={(i % 3) * 60} className="doc">
          <span className="doc-ic"><Icon name="file" size={20} /></span>
          <div><strong>{t}</strong><span>{d}</span></div>
        </Reveal>
      ))}
    </div>
  );
}
