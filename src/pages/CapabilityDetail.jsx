import { Link, useParams } from 'react-router-dom';
import Visual from '../components/Visual.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { PageHero, Section, SectionHead, CTABand, CheckList, StatusBadge, Btn, CapCard } from '../components/Ui.jsx';
import { CAPABILITIES } from '../data/capabilities.js';
import { PRODUCTS } from '../data/products.js';
import { INDUSTRIES } from '../data/industries.js';
import { TBC } from '../config/brand.js';
import NotFound from './NotFound.jsx';

export default function CapabilityDetail() {
  const { slug } = useParams();
  const cap = CAPABILITIES.find((c) => c.slug === slug);
  if (!cap) return <NotFound />;
  const related = CAPABILITIES.filter((c) => c.group === cap.group && c.slug !== cap.slug);
  const more = related.length ? related : CAPABILITIES.filter((c) => c.slug !== cap.slug).slice(0, 3);
  const products = PRODUCTS.filter((p) => p.capability === cap.slug);

  return (
    <>
      <PageHero crumbs={[['Manufacturing', '/manufacturing'], [cap.name]]} eyebrow="Manufacturing capability" title={cap.name} text={cap.summary} kind={cap.kind}>
        <div className="hero-actions">
          <Btn to={`/request-quotation?category=${encodeURIComponent(cap.name)}`}>Enquire about {cap.name}</Btn>
          <StatusBadge status="tbc" />
        </div>
      </PageHero>

      <Section>
        <div className="split">
          <Reveal>
            <SectionHead eyebrow="Process overview" title={`About ${cap.name}`} text={cap.overview} />
            <h4 className="sub">Process flow</h4>
            <ol className="flow">
              {cap.process.map((s, i) => <li key={s}><span>{i + 1}</span>{s}</li>)}
            </ol>
          </Reveal>
          <Reveal delay={120}><Visual kind={cap.kind} n={1} label={cap.visuals[0]} ratio="4/3" big /></Reveal>
        </div>
      </Section>

      <Section tone="tone-soft">
        <SectionHead eyebrow="Gallery" title="Process visuals" />
        <div className="grid g3">
          {cap.visuals.map((v, i) => <Reveal key={v} delay={i * 80}><Visual kind={cap.kind} n={i} label={v} ratio="3/2" /></Reveal>)}
        </div>
      </Section>

      <Section>
        <div className="grid g3">
          <Reveal className="card pad"><Icon name="layers" /><h3>Materials handled</h3><p className="muted">{TBC}.</p></Reveal>
          <Reveal delay={80} className="card pad"><Icon name="ruler" /><h3>Tolerances & capacity</h3><p className="muted">Shown only where approved — {TBC.toLowerCase()}.</p></Reveal>
          <Reveal delay={160} className="card pad"><Icon name="gear" /><h3>Machinery & equipment</h3><p className="muted">Listed only if verified — {TBC.toLowerCase()}.</p></Reveal>
        </div>
      </Section>

      <Section tone="tone-soft">
        <div className="split">
          <Reveal>
            <SectionHead eyebrow="Applications" title="Industries served" />
            <CheckList items={INDUSTRIES.slice(0, 4).map((i) => i.name)} />
          </Reveal>
          <Reveal delay={100}>
            <SectionHead eyebrow="Sample components" title="Related products" />
            {products.length ? (
              <ul className="rel-list">
                {products.map((p) => <li key={p.slug}><Link to={`/products/${p.slug}`}>{p.name} <span>{p.code}</span></Link></li>)}
              </ul>
            ) : <p className="muted">Sample components will be added from approved product data.</p>}
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Related" title="More capabilities" />
        <div className="grid g3">{more.slice(0, 3).map((c, i) => <CapCard key={c.slug} cap={c} delay={i * 70} />)}</div>
      </Section>
      <CTABand title={`Need ${cap.name}?`} text="Send your drawings and requirements through the RFQ portal." ctaTo={`/request-quotation?category=${encodeURIComponent(cap.name)}`} />
    </>
  );
}
