import Visual from '../components/Visual.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { PageHero, Section, SectionHead, CTABand, Notice } from '../components/Ui.jsx';
import { TBC } from '../config/brand.js';

const AREAS = [
  ['ruler', 'Inspection & measurement', 'Dimensional inspection and measuring tools'],
  ['shield', 'Quality processes', 'Documented inspection and process controls'],
  ['gear', 'Facilities & equipment', 'Machinery and infrastructure'],
  ['file', 'Certifications', 'Valid certificates and registrations'],
];

export default function Quality() {
  return (
    <>
      <PageHero crumbs={[['Quality & Infrastructure']]} eyebrow="Quality & Infrastructure" title="Quality you can verify" kind="quality" n={1}
        text="This page will present only verified processes, facilities, equipment and certifications." />
      <Section>
        <SectionHead eyebrow="Framework" title="What this page will show" />
        <div className="grid g4">
          {AREAS.map(([ic, t, d], i) => (
            <Reveal key={t} delay={i * 70} className="card pad">
              <div className="card-icon"><Icon name={ic} size={22} /></div>
              <h3>{t}</h3><p>{d}</p><span className="badge badge-neutral">{TBC}</span>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section tone="tone-soft">
        <SectionHead eyebrow="Gallery" title="Inspection & measurement" />
        <div className="grid g3">
          {['Calipers and micrometers', 'Inspection bench', 'Dimensional measurement'].map((l, i) => (
            <Reveal key={l} delay={i * 80}><Visual kind="quality" n={i} label={l} ratio="3/2" /></Reveal>
          ))}
        </div>
        <Notice>No certificate, accreditation or equipment is claimed. Items appear here only if valid, available and approved by KERNVEX.</Notice>
      </Section>
      <CTABand />
    </>
  );
}
