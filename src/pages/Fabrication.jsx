import { PageHero, Section, SectionHead, CTABand, CapCard } from '../components/Ui.jsx';
import Visual from '../components/Visual.jsx';
import Reveal from '../components/Reveal.jsx';
import { CAPABILITIES, FABRICATION_SLUGS } from '../data/capabilities.js';

export default function Fabrication() {
  const list = FABRICATION_SLUGS.map((s) => CAPABILITIES.find((c) => c.slug === s));
  return (
    <>
      <PageHero crumbs={[['Fabrication & Precision Engineering']]} eyebrow="Fabrication & Precision Engineering" title="Machining, fabrication and metal processing" kind="weld"
        text="Precision machining, sheet-metal and structural fabrication, aluminium components and surface finishing." />
      <Section>
        <div className="split">
          <Reveal>
            <SectionHead eyebrow="Overview" title="From raw material to finished component" />
            <p>Precision engineering and metal processing under one roof of capability: CNC and VMC machining, laser cutting, bending and forming, aluminium die casting, welding and fabrication, and powder-coated finishing.</p>
            <p className="muted">Machinery, tolerances and capacities will be published only once verified and approved by KERNVEX.</p>
          </Reveal>
          <Reveal delay={100}><Visual kind="weld" n={2} label="Welding and fabrication" ratio="4/3" big /></Reveal>
        </div>
      </Section>
      <Section tone="tone-soft">
        <SectionHead eyebrow="Processes" title="Fabrication & precision capabilities" />
        <div className="grid g4">{list.map((c, i) => <CapCard key={c.slug} cap={c} delay={(i % 4) * 60} />)}</div>
      </Section>
      <CTABand />
    </>
  );
}
