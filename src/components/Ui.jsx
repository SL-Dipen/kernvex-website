import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import Visual from './Visual.jsx';
import Reveal from './Reveal.jsx';
import { STATUS } from '../data/capabilityStatus.js';

export function Btn({ to, href, variant = 'primary', icon = 'arrow', children, ...p }) {
  const cls = `btn btn-${variant}`;
  const inner = (<><span>{children}</span>{icon && <Icon name={icon} size={18} />}</>);
  if (to) return <Link to={to} className={cls} {...p}>{inner}</Link>;
  if (href) return <a href={href} className={cls} {...p}>{inner}</a>;
  return <button className={cls} {...p}>{inner}</button>;
}

export function SectionHead({ eyebrow, title, text, center = false, light = false }) {
  return (
    <Reveal className={`sec-head ${center ? 'center' : ''} ${light ? 'light' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p className="lead">{text}</p>}
    </Reveal>
  );
}

export function Section({ children, tone = '', className = '', id }) {
  return (
    <section id={id} className={`section ${tone} ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}

export function PageHero({ eyebrow, title, text, crumbs = [], kind = 'hero', n = 0, children }) {
  return (
    <header className="page-hero">
      <div className="hero-media">
        <Visual kind={kind} n={n} ratio="auto" className="page-hero-bg kenburns" badge={false} eager sizes="100vw" />
      </div>
      <div className="page-hero-shade" />
      <div className="container page-hero-inner">
        <nav className="crumbs rise" style={{ '--d': '0ms' }} aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map(([label, to]) => (
            <span key={label}><i>/</i>{to ? <Link to={to}>{label}</Link> : label}</span>
          ))}
        </nav>
        {eyebrow && <span className="eyebrow rise" style={{ '--d': '80ms' }}>{eyebrow}</span>}
        <h1 className="rise" style={{ '--d': '160ms' }}>{title}</h1>
        {text && <p className="lead rise" style={{ '--d': '260ms' }}>{text}</p>}
        {children && <div className="rise" style={{ '--d': '360ms' }}>{children}</div>}
      </div>
      <span className="hero-credit">Illustrative image</span>
    </header>
  );
}

export function StatusBadge({ status = 'tbc' }) {
  const s = STATUS[status];
  return <span className={`badge badge-${s.tone}`}>{s.label}</span>;
}

export function CTABand({ title = 'Have a requirement? Let’s engineer it.', text = 'Share your drawings and specifications and get a reference number for your enquiry straight away.', ctaTo = '/request-quotation' }) {
  return (
    <section className="cta-band">
      <Visual kind="weld" n={1} ratio="auto" className="cta-bg" badge={false} sizes="100vw" />
      <div className="cta-shade" />
      <div className="container cta-inner">
        <Reveal>
          <span className="eyebrow light">Request for quotation</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </Reveal>
        <Reveal delay={120} className="cta-actions">
          <Btn to={ctaTo}>Request a Quote</Btn>
          <Btn to="/contact" variant="ghost" icon="mail">Contact us</Btn>
        </Reveal>
      </div>
    </section>
  );
}

export function CheckList({ items }) {
  return (
    <ul className="checklist">
      {items.map((t) => (
        <li key={t}><Icon name="check" size={18} stroke={2.2} /><span>{t}</span></li>
      ))}
    </ul>
  );
}

export function Notice({ children }) {
  return <div className="notice"><Icon name="shield" size={20} /><div>{children}</div></div>;
}

/** Image-led overlay card for a manufacturing capability. */
export function CapCard({ cap, delay = 0 }) {
  return (
    <Reveal delay={delay} className="cap-wrap">
      <Link to={`/manufacturing/${cap.slug}`} className="cap-card">
        <Visual kind={cap.kind} n={0} label={cap.name} ratio="4/5" sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw" />
        <div className="cap-body">
          <span className="cap-ic"><Icon name={cap.icon} size={18} /></span>
          <h3>{cap.name}</h3>
          <p>{cap.summary}</p>
          <span className="more">Explore <Icon name="arrow" size={16} /></span>
        </div>
      </Link>
    </Reveal>
  );
}

export function ProductCard({ p, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <Link to={`/products/${p.slug}`} className="card product-card">
        <div className="pc-media"><Visual kind={p.kind} n={1} label={p.name} ratio="4/3" /></div>
        <div className="card-body">
          <div className="row between"><span className="code">{p.code}</span><span className="badge badge-neutral">Sample</span></div>
          <h3>{p.name}</h3>
          <p>{p.category}</p>
          <span className="more">View details <Icon name="arrow" size={16} /></span>
        </div>
      </Link>
    </Reveal>
  );
}
