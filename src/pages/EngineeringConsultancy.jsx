import { useState } from 'react';
import { Link } from 'react-router-dom';
import Visual from '../components/Visual.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { PageHero, Section, SectionHead, CTABand, Btn, Notice } from '../components/Ui.jsx';
import { Accordion, Mosaic, Glance, DocList } from '../components/Rich.jsx';
import { CAPABILITIES } from '../data/capabilities.js';

const RFQ = '/request-quotation?category=Engineering%20Consultancy';

// Interactive design lifecycle. Each stage maps to services in brief §4B.
const STAGES = [
  { key: 'Concept', icon: 'search', kind: 'strategy', n: 4, title: 'Concept & feasibility',
    text: 'We test the idea before money is committed: requirements, constraints, options and a technical feasibility view.',
    points: ['Requirement capture', 'Option studies', 'Technical feasibility study', 'Risk and cost drivers'] },
  { key: 'Design', icon: 'cad', kind: 'drawing', n: 3, title: 'Engineering design & development',
    text: 'Mechanical design and product development, from layout to detailed parts and assemblies.',
    points: ['Concept and detailed design', 'Assembly and part modelling', 'Material and process selection', 'Design reviews'] },
  { key: 'Document', icon: 'file', kind: 'drawing', n: 1, title: 'Drawings & technical documentation',
    text: 'Clear, manufacturable drawings and documents that suppliers and shop floors can work from.',
    points: ['General arrangement & detail drawings', 'Bills of materials', 'Specifications', 'Revision control'] },
  { key: 'Prototype', icon: 'layers', kind: 'prototype', n: 0, title: 'Prototyping',
    text: 'Physical prototypes to check form, fit and function before tooling or volume production.',
    points: ['Prototype planning', 'Rapid prototypes', 'Fit and assembly checks', 'Design feedback loop'] },
  { key: 'Validate', icon: 'ruler', kind: 'testing', n: 0, title: 'Validation & testing',
    text: 'Structured testing that shows the design meets its requirements, with results recorded.',
    points: ['Test planning', 'Functional and performance testing', 'Inspection', 'Test reports'] },
  { key: 'Industrialise', icon: 'gear', kind: 'cnc', n: 2, title: 'Design optimisation & process development',
    text: 'Optimise the design for manufacture and define how it will be produced consistently.',
    points: ['Design for manufacture & assembly', 'Process development', 'Cost optimisation', 'Supplier readiness'] },
  { key: 'Commission', icon: 'wrench', kind: 'install', n: 0, title: 'Installation, commissioning & maintenance',
    text: 'Support through installation, start-up, inspection and ongoing maintenance planning.',
    points: ['Installation guidance', 'Commissioning support', 'Inspection', 'Maintenance consultancy'] },
];

const DISCIPLINES = [
  ['cad', 'Mechanical design'], ['layers', 'Product development'], ['file', 'Technical documentation'], ['gear', 'Design for manufacture'],
  ['ruler', 'Tolerance & fit'], ['search', 'Feasibility studies'], ['bolt', 'Electrical integration'], ['wind', 'Renewable-energy systems'],
];

const DELIVERABLES = [
  ['Feasibility report', 'Options, constraints, risks and a recommendation'],
  ['3D models & assemblies', 'Native or neutral formats, as agreed'],
  ['Manufacturing drawings', 'General arrangement, detail and fabrication drawings'],
  ['Bill of materials', 'Structured parts list with materials and quantities'],
  ['Test & validation report', 'Test plan, method, results and conclusions'],
  ['Installation & O&M guidance', 'Installation, commissioning and maintenance notes'],
];

const FAQ = [
  ['Can you work from our existing drawings or a sample part?', 'Yes. We can start from sketches, legacy drawings, a physical sample or a full specification, and develop it to the level of detail you need.'],
  ['What file formats do you deliver?', 'Formats are agreed per project, typically PDF drawings plus native or neutral CAD files (such as STEP) and spreadsheets for BOMs.'],
  ['Do you only design, or can you also manufacture?', 'Both are available. Designs can move straight into KERNVEX’s manufacturing capabilities or to your preferred suppliers.'],
  ['How do you protect our intellectual property?', 'Confidentiality terms can be agreed before any drawings or data are shared, and IP ownership is set out in the engagement terms.'],
];

export default function EngineeringConsultancy() {
  const [stage, setStage] = useState(0);
  const s = STAGES[stage];

  return (
    <>
      <PageHero crumbs={[['Solutions'], ['Engineering Consultancy']]} eyebrow="Engineering Consultancy" kind="drawing" n={0}
        title="From first sketch to factory floor."
        text="Engineering design, development and technical consultancy that turns ideas into products and processes that can be built, tested and maintained.">
        <Glance items={[['cad', '7-stage design lifecycle'], ['file', 'Manufacturable documentation'], ['gear', 'Linked to 15 processes']]} />
        <div className="hero-actions"><Btn to={RFQ}>Start an engineering enquiry</Btn><Btn href="#lifecycle" variant="ghost" icon="chevron">Explore the lifecycle</Btn></div>
      </PageHero>

      {/* Lifecycle tabs */}
      <Section className="blueprint" id="lifecycle">
        <SectionHead light eyebrow="Design lifecycle" title="Engineering support at every stage" text="Select a stage to see what it covers. Engage us for one stage or the whole journey." />
        <div className="lc-tabs" role="tablist">
          {STAGES.map((st, i) => (
            <button key={st.key} role="tab" aria-selected={stage === i} className={`lc-tab ${stage === i ? 'on' : ''} ${i < stage ? 'done' : ''}`} onClick={() => setStage(i)}>
              <span className="lc-dot">{i + 1}</span><span className="lc-label">{st.key}</span>
            </button>
          ))}
          <span className="lc-progress" style={{ width: `${(stage / (STAGES.length - 1)) * 100}%` }} />
        </div>
        <div className="lc-panel anim-in" key={stage} role="tabpanel">
          <Visual kind={s.kind} n={s.n} label={s.title} ratio="4/3" sizes="(max-width: 960px) 100vw, 50vw" />
          <div>
            <span className="lc-step">Stage {stage + 1} of {STAGES.length}</span>
            <h3><Icon name={s.icon} size={24} /> {s.title}</h3>
            <p>{s.text}</p>
            <ul className="lc-points">{s.points.map((p) => <li key={p}><Icon name="check" size={16} stroke={2.4} />{p}</li>)}</ul>
            <div className="lc-nav">
              <button type="button" onClick={() => setStage(Math.max(0, stage - 1))} disabled={stage === 0} aria-label="Previous stage"><Icon name="chevron" size={18} className="rot90" /></button>
              <button type="button" onClick={() => setStage(Math.min(STAGES.length - 1, stage + 1))} disabled={stage === STAGES.length - 1} aria-label="Next stage"><Icon name="chevron" size={18} className="rot-90" /></button>
            </div>
          </div>
        </div>
      </Section>

      {/* Disciplines */}
      <Section>
        <div className="split">
          <Reveal>
            <SectionHead eyebrow="Disciplines" title="Breadth across mechanical, electrical and energy systems" />
            <div className="disc-grid">
              {DISCIPLINES.map(([ic, t]) => <span key={t} className="disc"><Icon name={ic} size={18} />{t}</span>)}
            </div>
            <p className="muted small">Specific software, standards and certifications will be listed once confirmed by KERNVEX.</p>
          </Reveal>
          <Reveal delay={120} className="duo">
            <Visual kind="prototype" n={1} ratio="4/3" />
            <Visual kind="testing" n={1} ratio="4/3" className="duo-b" />
          </Reveal>
        </div>
      </Section>

      {/* Deliverables */}
      <Section tone="tone-soft">
        <SectionHead eyebrow="Deliverables" title="What you receive" text="Typical outputs. The exact set is agreed for each project." />
        <DocList items={DELIVERABLES} />
      </Section>

      {/* Design → manufacturing bridge */}
      <Section>
        <div className="bridge">
          <Reveal className="bridge-copy">
            <span className="eyebrow">Design to production</span>
            <h2>Designed with manufacturing in mind.</h2>
            <p className="lead">Because KERNVEX also manufactures, designs are reviewed against real process capability, so fewer surprises reach the shop floor.</p>
            <Btn to="/manufacturing" variant="outline">View manufacturing capabilities</Btn>
          </Reveal>
          <Reveal delay={100} className="bridge-chips">
            {CAPABILITIES.map((c) => <Link key={c.slug} to={`/manufacturing/${c.slug}`}><Icon name={c.icon} size={15} />{c.name}</Link>)}
          </Reveal>
        </div>
      </Section>

      {/* Gallery */}
      <Section tone="tone-soft">
        <SectionHead eyebrow="In practice" title="Design, prototype, test" />
        <Mosaic shots={[['drawing', 0, 'Drafting and detailing'], ['prototype', 0, 'Rapid prototyping'], ['engineering', 0, 'Parts against drawings'], ['testing', 2, 'Electronic testing'], ['drawing', 2, 'Drawing review']]} />
        <Notice>Photographs are illustrative stock images, not KERNVEX projects or facilities.</Notice>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="split top faq-split">
          <Reveal>
            <span className="eyebrow">FAQ</span>
            <h2>Engineering questions.</h2>
            <p className="lead">Have drawings ready? Attach them to an RFQ for a faster response.</p>
            <Btn to={RFQ} icon="upload">Send drawings</Btn>
          </Reveal>
          <Accordion items={FAQ} />
        </div>
      </Section>

      <CTABand title="Have a design challenge?" text="Share sketches, drawings or a sample. We’ll respond with a proposed engineering scope." ctaTo={RFQ} />
    </>
  );
}
