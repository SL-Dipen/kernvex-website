import { useState } from 'react';
import { PageHero, Section, SectionHead, CTABand, CapCard, StatusBadge, Notice } from '../components/Ui.jsx';
import { CAPABILITIES, CAP_GROUPS } from '../data/capabilities.js';
import { STATUS } from '../data/capabilityStatus.js';

export default function Manufacturing() {
  const [g, setG] = useState('all');
  const list = CAPABILITIES.filter((c) => g === 'all' || c.group === g);
  return (
    <>
      <PageHero crumbs={[['Manufacturing']]} eyebrow="Manufacturing Capabilities" title="Manufacturing & industrial solutions" kind="cnc" n={2}
        text="Fifteen process areas, from precision machining and fabrication to composites, electronics and renewable-energy components." />
      <Section>
        <SectionHead eyebrow="Capabilities" title="Explore by process" />
        <div className="chips" role="tablist">
          {Object.entries(CAP_GROUPS).map(([k, v]) => (
            <button key={k} className={`chip ${g === k ? 'on' : ''}`} onClick={() => setG(k)}>{v}</button>
          ))}
        </div>
        <div className="grid g3 anim-in" key={g}>
          {list.map((c, i) => <CapCard key={c.slug} cap={c} delay={(i % 3) * 60} />)}
        </div>
        <div className="legend">
          <strong>Capability status</strong>
          {Object.keys(STATUS).map((k) => <StatusBadge key={k} status={k} />)}
        </div>
        <Notice>Each capability will be labelled In-house, Partner-supported or Planned once KERNVEX confirms its verified list. Until then every process shows “Status to be confirmed”.</Notice>
      </Section>
      <CTABand />
    </>
  );
}
