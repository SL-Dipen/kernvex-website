import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Visual from '../components/Visual.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { PageHero, Section, SectionHead, CTABand, Btn, ProductCard, CheckList, Notice } from '../components/Ui.jsx';
import { PRODUCTS } from '../data/products.js';
import NotFound from './NotFound.jsx';

const VIEWS = ['Overall view', 'Detail view', 'In application'];

export default function ProductDetail() {
  const { slug } = useParams();
  const p = PRODUCTS.find((x) => x.slug === slug);
  const [v, setV] = useState(0);
  if (!p) return <NotFound />;
  const related = PRODUCTS.filter((x) => x.category === p.category && x.slug !== p.slug);
  const more = (related.length ? related : PRODUCTS.filter((x) => x.slug !== p.slug)).slice(0, 4);

  return (
    <>
      <PageHero crumbs={[['Products', '/products'], [p.name]]} eyebrow={p.category} title={p.name} kind={p.kind} text={`Product code: ${p.code}`} />
      <Section>
        <div className="split prod">
          <Reveal>
            <Visual kind={p.kind} n={v} label={`${p.name} — ${VIEWS[v]}`} ratio="4/3" big />
            <div className="thumbs">
              {VIEWS.map((t, i) => (
                <button key={t} className={i === v ? 'on' : ''} onClick={() => setV(i)} aria-label={t}>
                  <Visual kind={p.kind} n={i} label="" ratio="1/1" badge={false} sizes="120px" />
                  <span>{t}</span>
                </button>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100} className="prod-info">
            <span className="badge badge-neutral">Sample listing</span>
            <h2>{p.name}</h2>
            <p className="code">{p.code}</p>
            <p>{p.description}</p>
            <div className="hero-actions">
              <Btn to={`/request-quotation?product=${encodeURIComponent(p.name)}&code=${p.code}`}>Request a Quotation</Btn>
              <Btn variant="outline" icon="download" type="button" onClick={() => alert('Demo: approved datasheets/drawings will be downloadable here.')}>Datasheet</Btn>
            </div>
            <h4 className="sub">Specifications</h4>
            <table className="spec">
              <tbody>
                <tr><th>Product code</th><td>{p.code}</td></tr>
                <tr><th>Category</th><td>{p.category}</td></tr>
                {Object.entries(p.specs).map(([k, val]) => <tr key={k}><th>{k}</th><td>{val}</td></tr>)}
              </tbody>
            </table>
            <h4 className="sub">Applications</h4>
            <CheckList items={p.applications} />
            <p className="muted small">Related process: <Link to={`/manufacturing/${p.capability}`}>view capability →</Link></p>
          </Reveal>
        </div>
        <Notice>Specifications are placeholders pending KERNVEX-approved technical data. Datasheets and drawings appear here only where approved.</Notice>
      </Section>
      <Section tone="tone-soft">
        <SectionHead eyebrow="Related" title="More products" />
        <div className="grid g4">{more.map((x, i) => <ProductCard key={x.slug} p={x} delay={i * 60} />)}</div>
      </Section>
      <CTABand />
    </>
  );
}
