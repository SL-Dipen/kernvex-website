import Visual from '../components/Visual.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { PageHero, Section, SectionHead, CTABand, CheckList, Btn, Notice } from '../components/Ui.jsx';
import { DIVISIONS } from '../data/divisions.js';

const BLOCKS = [
  { icon: 'wind', kind: 'wind', title: 'Wind', text: 'Vertical Axis Wind Turbines and small wind power systems.', label: 'Wind turbine' },
  { icon: 'bolt', kind: 'solar', title: 'Solar', text: 'Solar power systems for commercial and industrial settings.', label: 'Solar PV installation' },
  { icon: 'layers', kind: 'hybrid', title: 'Hybrid', text: 'Solar-wind hybrid solutions combining both sources on one site.', label: 'Solar-wind hybrid' },
];

export default function Renewable() {
  const d = DIVISIONS.find((x) => x.id === 'renewable');
  return (
    <>
      <PageHero crumbs={[['Renewable Energy']]} eyebrow="Renewable Energy" title="Wind, solar and hybrid energy solutions" kind="wind"
        text="Product development, components, project planning, installation consultancy and system integration.">
        <div className="hero-actions"><Btn to="/request-quotation?category=Renewable%20Energy">Enquire about renewable energy</Btn></div>
      </PageHero>
      <Section>
        <SectionHead eyebrow="Solutions" title="Three routes to clean power" />
        <div className="grid g3">
          {BLOCKS.map((b, i) => (
            <Reveal key={b.title} delay={i * 80} className="card">
              <Visual kind={b.kind} label={b.label} ratio="4/3" />
              <div className="card-body"><div className="card-icon"><Icon name={b.icon} /></div><h3>{b.title}</h3><p>{b.text}</p></div>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section tone="tone-soft">
        <div className="split">
          <Reveal><SectionHead eyebrow="Scope" title="What we support" /><CheckList items={d.items} /></Reveal>
          <Reveal delay={100}><Visual kind="solar" n={1} label="Rooftop solar installation" ratio="4/3" big /></Reveal>
        </div>
        <Notice>Photographs on this page are illustrative industry images, not actual KERNVEX installations. Real installations will be shown only with approval.</Notice>
      </Section>
      <CTABand />
    </>
  );
}
