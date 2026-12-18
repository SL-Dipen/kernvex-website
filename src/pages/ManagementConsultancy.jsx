import Visual from '../components/Visual.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { PageHero, Section, SectionHead, CTABand, Btn, CheckList, Notice } from '../components/Ui.jsx';
import { Accordion, Mosaic, Glance } from '../components/Rich.jsx';

const RFQ = '/request-quotation?category=Management%20Consultancy';

// Services from brief §4A, with descriptive copy (no claims, figures or client names).
const SERVICES = [
  ['chart', 'Business planning & strategy', 'Clarify direction, priorities and the plan to get there, grounded in your market and operating realities.', ['Strategic review', 'Business plan', 'Priority roadmap']],
  ['globe', 'Business development advisory', 'Identify growth opportunities, target segments and partners, at home and in export markets.', ['Market & segment review', 'Go-to-market options', 'Partner shortlists']],
  ['gear', 'Operational & industrial management', 'Strengthen how plants, workshops and supply operations are run day to day.', ['Operations review', 'KPI framework', 'Management routines']],
  ['bolt', 'Process & productivity improvement', 'Remove waste and bottlenecks to raise throughput, quality and consistency.', ['Process mapping', 'Bottleneck analysis', 'Improvement plan']],
  ['user', 'Organisational development', 'Shape roles, structures and capabilities to fit where the business is heading.', ['Structure review', 'Role definitions', 'Capability gaps']],
  ['plan', 'Project planning & execution support', 'Turn strategy into scoped, scheduled and resourced initiatives.', ['Initiative charters', 'Schedules', 'Progress tracking']],
  ['shield', 'Technical & management assistance', 'Hands-on support where technical depth and management discipline are both needed.', ['On-site support', 'Interim assistance', 'Reviews & audits']],
];

const CHALLENGES = [
  ['Output has plateaued despite demand', 'Map the process end to end, find the true constraint and plan targeted improvements.'],
  ['Growth plans lack a clear route', 'Translate ambitions into a prioritised plan with owners, milestones and measures.'],
  ['Operations depend on a few key people', 'Define roles, routines and documentation so performance does not hinge on individuals.'],
  ['New markets or partners feel risky', 'Assess options, requirements and partners before committing resources.'],
];

const MODELS = [
  { name: 'Diagnostic assessment', icon: 'search', tag: 'Start here', text: 'A focused review of a business area, ending in findings and a prioritised action plan.', points: ['Site visit and interviews', 'Data and process review', 'Findings report', 'Prioritised recommendations'] },
  { name: 'Advisory partnership', icon: 'briefcase', tag: 'Ongoing', text: 'Regular strategic and operational guidance alongside your leadership team.', points: ['Scheduled reviews', 'Decision support', 'KPI tracking', 'Leadership sessions'], featured: true },
  { name: 'Implementation support', icon: 'wrench', tag: 'Hands-on', text: 'Practical help putting agreed improvements into place and making them stick.', points: ['Change planning', 'On-site facilitation', 'Training and routines', 'Progress reporting'] },
];

const FAQ = [
  ['What kinds of organisations do you advise?', 'Industrial and engineering organisations: OEMs, manufacturers, engineering firms, renewable-energy companies, EPC contractors and procurement teams, in India and internationally.'],
  ['How does an engagement usually start?', 'Most start with a short conversation and a diagnostic assessment. That gives both sides a shared, evidence-based view before agreeing any wider scope.'],
  ['Can you combine advice with engineering or manufacturing support?', 'Yes. Because KERNVEX also provides engineering consultancy, project management and manufacturing, recommendations can be carried through into technical and production work.'],
  ['How is pricing set?', 'Each engagement is scoped to the requirement. Share your situation through the enquiry form and we will propose a scope, timeline and fee.'],
];

export default function ManagementConsultancy() {
  return (
    <>
      <PageHero crumbs={[['Solutions'], ['Management Consultancy']]} eyebrow="Management & Business Consultancy" kind="strategy" n={0}
        title="Strategy that holds up on the shop floor."
        text="Business advisory and operational consultancy for industrial and engineering organisations, from plans and priorities to productivity and people.">
        <Glance items={[['chart', '7 advisory services'], ['briefcase', '3 engagement models'], ['globe', 'Domestic & international']]} />
        <div className="hero-actions"><Btn to={RFQ}>Discuss your challenge</Btn><Btn href="#models" variant="ghost" icon="chevron">Engagement models</Btn></div>
      </PageHero>

      {/* Editorial intro */}
      <Section>
        <div className="split">
          <Reveal>
            <span className="eyebrow">Our perspective</span>
            <p className="statement">“Good strategy is only as strong as the operations that carry it out. We work across both.”</p>
            <p className="lead">KERNVEX combines business advisory with hands-on industrial understanding, so plans are practical and recommendations can be implemented by the people who run the work.</p>
            <CheckList items={['Industrial and engineering focus', 'Evidence-based recommendations', 'Support from planning through to execution']} />
          </Reveal>
          <Reveal delay={120} className="duo">
            <Visual kind="analytics" n={0} ratio="4/3" />
            <Visual kind="operations" n={0} ratio="4/3" className="duo-b" />
          </Reveal>
        </div>
      </Section>

      {/* Services */}
      <Section tone="tone-soft">
        <SectionHead eyebrow="Advisory services" title="Seven ways we help" text="Choose a single service or combine them into one engagement." />
        <div className="svc-grid">
          {SERVICES.map(([ic, t, d, outs], i) => (
            <Reveal key={t} delay={(i % 3) * 70} className={`svc ${i === 0 ? 'svc-wide' : ''}`}>
              <div className="svc-top"><span className="svc-ic"><Icon name={ic} size={22} /></span><span className="svc-n">{String(i + 1).padStart(2, '0')}</span></div>
              <h3>{t}</h3>
              <p>{d}</p>
              <div className="svc-out">{outs.map((o) => <span key={o}>{o}</span>)}</div>
              {i === 0 && <Icon name="chart" size={220} stroke={1} className="svc-mark" />}
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Challenges */}
      <Section tone="tone-dark">
        <SectionHead light eyebrow="Where we help" title="Common challenges, practical responses" />
        <div className="challenges">
          {CHALLENGES.map(([c, r], i) => (
            <Reveal key={c} delay={i * 80} className="ch-row">
              <div className="ch-c"><span>Challenge</span><h3>{c}</h3></div>
              <Icon name="arrow" size={22} className="ch-arrow" />
              <div className="ch-r"><span>Our response</span><p>{r}</p></div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Engagement models */}
      <Section id="models">
        <SectionHead center eyebrow="Engagement models" title="Work with us the way that suits you" text="Each engagement is scoped to your requirement and confirmed before work begins." />
        <div className="models">
          {MODELS.map((m, i) => (
            <Reveal key={m.name} delay={i * 90} className={`model ${m.featured ? 'featured' : ''}`}>
              <span className="model-tag">{m.tag}</span>
              <span className="model-ic"><Icon name={m.icon} size={26} /></span>
              <h3>{m.name}</h3>
              <p>{m.text}</p>
              <ul>{m.points.map((p) => <li key={p}><Icon name="check" size={16} stroke={2.4} />{p}</li>)}</ul>
              <Btn to={RFQ} variant={m.featured ? 'primary' : 'outline'}>Enquire</Btn>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Gallery */}
      <Section tone="tone-soft">
        <SectionHead eyebrow="In practice" title="Workshops, reviews and planning" />
        <Mosaic shots={[['strategy', 0, 'Strategy presentation'], ['strategy', 3, 'Process mapping'], ['analytics', 1, 'Performance review'], ['strategy', 2, 'Planning workshop'], ['partnership', 0, 'Partnership agreement']]} />
        <Notice>Photographs are illustrative stock images, not KERNVEX staff or clients.</Notice>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="split top faq-split">
          <Reveal>
            <span className="eyebrow">FAQ</span>
            <h2>Questions, answered.</h2>
            <p className="lead">Can’t find what you need? Our team will respond to your enquiry directly.</p>
            <Btn to="/contact" variant="outline" icon="mail">Contact the team</Btn>
          </Reveal>
          <Accordion items={FAQ} />
        </div>
      </Section>

      <CTABand title="Ready to sharpen your operations?" text="Tell us about your business and the challenge you want to solve." ctaTo={RFQ} />
    </>
  );
}
