import Visual from '../components/Visual.jsx';
import Reveal from '../components/Reveal.jsx';
import { PageHero, Section, SectionHead, CTABand, CheckList, Btn } from '../components/Ui.jsx';
import { DIVISIONS, SERVICE_PAGES } from '../data/divisions.js';

export default function ServicePage({ slug }) {
  const page = SERVICE_PAGES[slug];
  const div = DIVISIONS.find((d) => d.id === page.division);
  return (
    <>
      <PageHero crumbs={[[page.eyebrow]]} eyebrow={page.eyebrow} title={div.title} text={page.intro} kind={div.image.kind} n={2}>
        <div className="hero-actions"><Btn to={`/request-quotation?category=${encodeURIComponent(div.title)}`}>Enquire about this service</Btn></div>
      </PageHero>
      <Section>
        <div className="split">
          <Reveal>
            <SectionHead eyebrow="Scope of service" title="What we offer" />
            <CheckList items={div.items} />
          </Reveal>
          <Reveal delay={120}><Visual kind={page.gallery[0].kind} n={1} label={page.gallery[0].label} ratio="4/5" big /></Reveal>
        </div>
      </Section>
      <Section tone="tone-soft">
        <SectionHead eyebrow="How we engage" title="A clear, staged approach" center />
        <ol className="steps">
          {page.workflow.map((s, i) => (
            <Reveal as="li" key={s} delay={i * 80}><span className="step-n">{String(i + 1).padStart(2, '0')}</span><h3>{s}</h3></Reveal>
          ))}
        </ol>
      </Section>
      <Section>
        <SectionHead eyebrow="In practice" title="Gallery" />
        <div className="grid g3">
          {page.gallery.map((g, i) => (
            <Reveal key={g.label} delay={i * 80}><Visual kind={g.kind} n={i} label={g.label} ratio="3/2" /></Reveal>
          ))}
        </div>
      </Section>
      <CTABand />
    </>
  );
}
