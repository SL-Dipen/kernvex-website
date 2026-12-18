import { Link } from 'react-router-dom';
import Logo from '../components/Logo.jsx';
import Visual from '../components/Visual.jsx';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import { Btn, Section, SectionHead, CTABand, CapCard, ProductCard } from '../components/Ui.jsx';
import { DIVISIONS } from '../data/divisions.js';
import { CAPABILITIES } from '../data/capabilities.js';
import { PRODUCTS } from '../data/products.js';
import { INDUSTRIES } from '../data/industries.js';
import { BRAND } from '../config/brand.js';

// Appendix D homepage plan: four division cards in this order.
const FOUR = ['management', 'engineering', 'manufacturing', 'renewable'];
const PILLARS = [
  ['cad', 'Engineering excellence', 'Design, validation and documentation handled with rigour.'],
  ['gear', 'Manufacturing strength', 'A broad process base, from precision machining to composites and electronics.'],
  ['bolt', 'Innovation', 'Product development across mechanical, electrical and renewable systems.'],
  ['shield', 'Reliability', 'Process discipline, inspection and clear communication.'],
  ['briefcase', 'Professionalism', 'One accountable partner, from consultancy to delivery.'],
];
const STEPS = [
  ['Enquire', 'Share drawings, specifications and quantities through the RFQ portal.'],
  ['Engineer', 'Feasibility, design review and process planning.'],
  ['Manufacture', 'Production through the right process, in-house or with partners.'],
  ['Deliver', 'Inspection, documentation, commissioning and handover.'],
];

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero-media">
          <Visual kind="hero" n={0} ratio="auto" className="hero-bg kenburns" badge={false} eager sizes="100vw" />
        </div>
        <div className="hero-shade" />
        <div className="container hero-in">
          <div className="hero-copy">
            <span className="eyebrow light rise" style={{ '--d': '0ms' }}>Engineering · Manufacturing · Consultancy</span>
            <h1 className="rise" style={{ '--d': '120ms' }}>Where engineering<br /><em>becomes art.</em></h1>
            <p className="lead rise" style={{ '--d': '260ms' }}>{BRAND.positioning}</p>
            <div className="hero-actions rise" style={{ '--d': '380ms' }}>
              <Btn to="/manufacturing">Explore Capabilities</Btn>
              <Btn to="/request-quotation" variant="ghost" icon="upload">Request a Quote</Btn>
            </div>
          </div>
          <div className="hero-logo rise" style={{ '--d': '500ms' }}><Logo onDark height={76} /></div>
        </div>
        <div className="container hero-stats rise" style={{ '--d': '620ms' }}>
          <div><strong>6</strong><span>Business divisions</span></div>
          <div><strong>15</strong><span>Manufacturing processes</span></div>
          <div><strong>Global</strong><span>Domestic & international customers</span></div>
          <div className="hide-sm"><strong>RFQ</strong><span>Reference-tracked enquiries</span></div>
        </div>
        <span className="hero-credit">Illustrative image</span>
      </section>

      {/* ---------- CAPABILITY TICKER ---------- */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...CAPABILITIES, ...CAPABILITIES].map((c, i) => (
            <span key={i}><Icon name={c.icon} size={16} />{c.name}</span>
          ))}
        </div>
      </div>

      {/* ---------- INTRO ---------- */}
      <Section>
        <div className="split intro">
          <Reveal>
            <span className="eyebrow">01 — Who we are</span>
            <h2 className="display">One partner, from <span className="grad">idea to installation.</span></h2>
            <p className="lead">{BRAND.name} brings management and engineering consultancy, project management, manufacturing, renewable energy and trading together under one brand, with one standard of work.</p>
            <div className="intro-links">
              <Link to="/about">About KERNVEX <Icon name="arrow" size={16} /></Link>
              <Link to="/board-of-directors">Board of Directors <Icon name="arrow" size={16} /></Link>
            </div>
          </Reveal>
          <Reveal delay={150} className="collage">
            <Visual kind="engineering" n={0} ratio="4/5" className="c1" />
            <Visual kind="cnc" n={1} ratio="1/1" className="c2" />
            <div className="c-tag"><Icon name="globe" size={18} /> Serving domestic & international customers</div>
          </Reveal>
        </div>
      </Section>

      {/* ---------- DIVISIONS ---------- */}
      <Section tone="tone-soft">
        <SectionHead eyebrow="02 — What we do" title="Four pillars of capability" text="From advisory and engineering to manufacturing and renewable energy, one organisation across the whole project lifecycle." />
        <div className="tiles">
          {FOUR.map((id, i) => {
            const d = DIVISIONS.find((x) => x.id === id);
            const to = id === 'manufacturing' ? '/manufacturing' : `/${d.slug}`;
            return (
              <Reveal key={id} delay={i * 90} className={`tile-wrap t${i}`}>
                <Link to={to} className="tile">
                  <Visual kind={d.image.kind} n={0} label={d.image.label} ratio="auto" sizes="(max-width: 640px) 100vw, 50vw" />
                  <div className="tile-body">
                    <span className="tile-n">0{i + 1}</span>
                    <h3>{d.title}</h3>
                    <p>{d.short}</p>
                    <span className="tile-go"><Icon name="arrow" size={18} /></span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="trading-strip">
          <Visual kind="trading" n={0} ratio="1/1" badge={false} className="ts-img" />
          <div><strong>Trading, Import & Export</strong><span>Sourcing engineering goods, supplying industrial components and supporting procurement, at home and abroad.</span></div>
          <Btn to="/request-quotation?category=Trading%20%2F%20Sourcing" variant="outline">Sourcing enquiry</Btn>
        </Reveal>
      </Section>

      {/* ---------- CAPABILITIES ---------- */}
      <Section>
        <div className="head-row">
          <SectionHead eyebrow="03 — Manufacturing" title="Process-specific capability" text="Every process has its own page, with an overview, process flow, applications and a direct enquiry button." />
          <Reveal className="hide-sm"><Btn to="/manufacturing" variant="outline">All 15 capabilities</Btn></Reveal>
        </div>
        <div className="grid g4">
          {CAPABILITIES.slice(0, 8).map((c, i) => <CapCard key={c.slug} cap={c} delay={(i % 4) * 70} />)}
        </div>
        <div className="center-row show-sm"><Btn to="/manufacturing" variant="outline">All 15 capabilities</Btn></div>
      </Section>

      {/* ---------- PROCESS ---------- */}
      <Section tone="tone-dark">
        <SectionHead light eyebrow="04 — How we work" title="From enquiry to delivery" />
        <ol className="timeline">
          {STEPS.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 110}>
              <span className="tl-dot">{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* ---------- PRODUCTS ---------- */}
      <Section>
        <div className="head-row">
          <SectionHead eyebrow="05 — Products" title="Featured products" text="Each product has its own page with code, specifications, datasheet and a one-click RFQ. These are sample listings for the demo." />
          <Reveal className="hide-sm"><Btn to="/products" variant="outline">Browse catalogue</Btn></Reveal>
        </div>
        <div className="grid g4">
          {PRODUCTS.filter((p) => p.featured).map((p, i) => <ProductCard key={p.slug} p={p} delay={i * 70} />)}
        </div>
      </Section>

      {/* ---------- RENEWABLE BAND ---------- */}
      <section className="band">
        <Visual kind="hybrid" n={0} ratio="auto" className="band-bg" badge={false} sizes="100vw" />
        <div className="band-shade" />
        <div className="container band-in">
          <Reveal className="band-copy">
            <span className="eyebrow light">06 — Renewable energy</span>
            <h2>Wind, solar and hybrid power, engineered to last.</h2>
            <p>Vertical axis wind turbines, solar and solar-wind hybrid systems, from product development to installation consultancy and commissioning support.</p>
            <Btn to="/renewable-energy" variant="ghost">Explore renewable energy</Btn>
          </Reveal>
        </div>
        <span className="hero-credit">Illustrative image</span>
      </section>

      {/* ---------- QUALITY & DELIVERY (Appendix D) ---------- */}
      <Section>
        <div className="split">
          <Reveal className="stack-imgs">
            <Visual kind="quality" n={0} ratio="4/3" />
            <Visual kind="assembly" n={0} ratio="4/3" className="offset" />
          </Reveal>
          <Reveal delay={120}>
            <span className="eyebrow">07 — Quality & delivery</span>
            <h2>Quality you can verify.</h2>
            <p className="lead">Inspection, assembly and project delivery will be shown here with genuine KERNVEX photographs once approved. We will claim only processes, equipment and certifications that are real and verified.</p>
            <div className="pill-row">
              <span><Icon name="ruler" size={16} /> Dimensional inspection</span>
              <span><Icon name="wrench" size={16} /> Assembly</span>
              <span><Icon name="plan" size={16} /> Project delivery</span>
            </div>
            <Btn to="/quality-infrastructure" variant="outline">Quality & infrastructure</Btn>
          </Reveal>
        </div>
      </Section>

      {/* ---------- PILLARS ---------- */}
      <Section tone="tone-soft">
        <SectionHead center eyebrow="The KERNVEX standard" title="Built on five commitments" />
        <div className="pillars">
          {PILLARS.map(([ic, t, d], i) => (
            <Reveal key={t} delay={i * 70} className="pillar">
              <span className="pillar-ic"><Icon name={ic} size={24} /></span><h3>{t}</h3><p>{d}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- INDUSTRIES ---------- */}
      <Section>
        <SectionHead eyebrow="08 — Industries" title="Who we serve" />
        <div className="grid g3">
          {INDUSTRIES.map((x, i) => (
            <Reveal key={x.name} delay={(i % 3) * 70} className="mini">
              <div className="card-icon"><Icon name={x.icon} size={20} /></div>
              <div><h3>{x.name}</h3><p>{x.text}</p></div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand />
    </>
  );
}
