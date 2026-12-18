import Visual from '../components/Visual.jsx';
import Reveal from '../components/Reveal.jsx';
import { PageHero, Section, SectionHead, CTABand, Notice } from '../components/Ui.jsx';
import { TBC } from '../config/brand.js';

const DIRECTORS = ['Kankipati Sowjanya', 'Jinal Aditya Patel'];

export default function Directors() {
  return (
    <>
      <PageHero crumbs={[['About', '/about'], ['Board of Directors']]} eyebrow="Leadership" title="Board of Directors" kind="consulting"
        text="The leadership guiding KERNVEX’s strategy and standards." />
      <Section>
        <SectionHead eyebrow="Our directors" title="Leadership" />
        <div className="grid g2 directors">
          {DIRECTORS.map((n, i) => (
            <Reveal key={n} delay={i * 100} className="card director">
              <Visual kind="person" label="Approved portrait to be supplied" ratio="4/5" badge={false} />
              <div className="card-body">
                <h3>{n}</h3>
                <span className="role">Designation: {TBC}</span>
                <p className="muted">Biography: {TBC}.</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Notice>Designations, biographies and portraits are placeholders. They will be added only after KERNVEX approves them — nothing here is invented.</Notice>
      </Section>
      <CTABand />
    </>
  );
}
