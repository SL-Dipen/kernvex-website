import Visual from '../components/Visual.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { PageHero, Section, SectionHead, CTABand, Btn, Notice } from '../components/Ui.jsx';
import { DIVISIONS } from '../data/divisions.js';
import { BRAND } from '../config/brand.js';

const VALUES = [
  ['cad', 'Engineering integrity', 'Decisions grounded in sound technical judgement.'],
  ['shield', 'Reliability', 'Dependable communication, delivery and follow-through.'],
  ['bolt', 'Innovation', 'Practical improvement in products, processes and systems.'],
  ['globe', 'Partnership', 'Long-term relationships with domestic and international customers.'],
];

export default function About() {
  return (
    <>
      <PageHero crumbs={[['About']]} eyebrow="About KERNVEX" title="Where engineering becomes art." kind="facility"
        text="An engineering, manufacturing, industrial solutions and consultancy organisation serving domestic and international customers." />
      <Section>
        <div className="split">
          <Reveal>
            <SectionHead eyebrow="Company overview" title="One partner across the project lifecycle" />
            <p>{BRAND.name} brings together management and engineering consultancy, project management, manufacturing, renewable energy solutions and trading under a single brand — so customers can move from concept to delivery with a consistent standard of work.</p>
            <p>We work with OEMs, industrial manufacturers, engineering firms, renewable energy companies, infrastructure and EPC organisations, procurement teams and international partners.</p>
            <Btn to="/request-quotation">Request a Quote</Btn>
          </Reveal>
          <Reveal delay={120}><Visual kind="consulting" n={2} label="Engineering collaboration" ratio="4/3" /></Reveal>
        </div>
      </Section>
      <Section tone="tone-soft">
        <div className="grid g2">
          <Reveal className="card pad"><span className="eyebrow">Vision</span><h3>Our vision</h3><p>To be a trusted international name in engineering and manufacturing, known for craftsmanship, technical depth and reliable delivery.</p></Reveal>
          <Reveal delay={90} className="card pad"><span className="eyebrow">Mission</span><h3>Our mission</h3><p>To deliver engineering, manufacturing and consultancy solutions that help industrial customers build, improve and scale with confidence.</p></Reveal>
        </div>
        <Notice>Vision and mission statements above are draft wording for review — to be approved by KERNVEX before publication.</Notice>
      </Section>
      <Section>
        <SectionHead eyebrow="Values & philosophy" title="How we work" text="Engineering is a discipline; done well, it is also a craft. That is the idea behind our tagline." />
        <div className="grid g4">
          {VALUES.map(([ic, t, d], i) => (
            <Reveal key={t} delay={i * 70} className="card pad center-text">
              <div className="card-icon c"><Icon name={ic} size={22} /></div><h3>{t}</h3><p>{d}</p>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section tone="tone-dark">
        <SectionHead light eyebrow="Business activities" title="Six divisions" />
        <div className="grid g3">
          {DIVISIONS.map((d, i) => (
            <Reveal key={d.id} delay={(i % 3) * 70} className="mini dark">
              <div className="card-icon"><Icon name={d.icon} size={20} /></div>
              <div><h3>{d.title}</h3><p>{d.short}</p></div>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTABand />
    </>
  );
}
