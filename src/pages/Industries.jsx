import Visual from '../components/Visual.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { PageHero, Section, SectionHead, CTABand, Notice } from '../components/Ui.jsx';
import { INDUSTRIES } from '../data/industries.js';

export default function Industries() {
  return (
    <>
      <PageHero crumbs={[['Industries Served']]} eyebrow="Industries Served" title="Serving industry segments worldwide" kind="trading"
        text="Customers across manufacturing, engineering, renewable energy, infrastructure and procurement." />
      <Section>
        <SectionHead eyebrow="Segments" title="Who we work with" />
        <div className="grid g3">
          {INDUSTRIES.map((x, i) => (
            <Reveal key={x.name} delay={(i % 3) * 70} className="card">
              <Visual kind={x.kind} n={i} label={x.name} ratio="16/10" />
              <div className="card-body"><div className="card-icon"><Icon name={x.icon} /></div><h3>{x.name}</h3><p>{x.text}</p></div>
            </Reveal>
          ))}
        </div>
        <Notice>Application examples and customer references will be added only where genuine and approved.</Notice>
      </Section>
      <CTABand />
    </>
  );
}
