import { useState } from 'react';
import Visual from '../components/Visual.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { PageHero, Section, SectionHead, CTABand, Btn, CheckList, Notice } from '../components/Ui.jsx';
import { Accordion, Mosaic, Glance } from '../components/Rich.jsx';

const RFQ = '/request-quotation?category=Project%20Management';

// Illustrative project plan (start/length in weeks over a 24-week window) — not a real project.
const PHASES = [
  { name: 'Feasibility', start: 0, len: 3, icon: 'search', text: 'Scope, constraints, budget envelope and go/no-go recommendation.' },
  { name: 'Planning & scheduling', start: 2, len: 4, icon: 'plan', text: 'Work breakdown, schedule, resource plan and risk register.' },
  { name: 'Vendor development', start: 5, len: 6, icon: 'globe', text: 'Identify, qualify and onboard suppliers; align specifications.' },
  { name: 'Procurement & tracking', start: 8, len: 7, icon: 'briefcase', text: 'Order follow-up, inspections and delivery coordination.' },
  { name: 'Installation', start: 14, len: 5, icon: 'wrench', text: 'Machinery installation and production-line set-up on site.' },
  { name: 'Commissioning', start: 18, len: 4, icon: 'bolt', text: 'Start-up, trials, performance checks and punch-list closure.' },
  { name: 'Handover', start: 21, len: 3, icon: 'file', text: 'Documentation, training and formal handover to operations.' },
];
const WEEKS = 24;

const SERVICES = [
  { kind: 'planning', n: 0, title: 'Feasibility, planning & resourcing', text: 'A sound plan before work begins: what will be delivered, when, by whom and at what cost.',
    points: ['Project feasibility studies', 'Planning and scheduling', 'Resource planning', 'Risk identification'] },
  { kind: 'site', n: 3, title: 'Vendor development & coordination', text: 'The right suppliers, aligned to the same specifications and schedule.',
    points: ['Vendor identification and qualification', 'Specification alignment', 'Order follow-up', 'Interface coordination'] },
  { kind: 'install', n: 0, title: 'Machinery installation & production lines', text: 'Coordinated installation of equipment and development of production lines.',
    points: ['Installation planning', 'Site readiness checks', 'Line layout coordination', 'Contractor coordination'] },
  { kind: 'install', n: 2, title: 'Monitoring, commissioning & handover', text: 'Visible progress, controlled start-up and a complete handover.',
    points: ['Progress monitoring', 'Commissioning support', 'Handover packages', 'Project documentation'] },
];

const REPORTS = [
  ['chart', 'Progress reports', 'Regular status against schedule, cost and scope.'],
  ['shield', 'Risk & issue log', 'Open risks, owners and mitigations, kept current.'],
  ['plan', 'Milestone reviews', 'Formal checkpoints before moving to the next phase.'],
  ['check', 'Commissioning records', 'Test results, punch lists and sign-offs.'],
  ['file', 'Handover dossier', 'Drawings, manuals, certificates and as-built records.'],
];

const FAQ = [
  ['What size of project can you support?', 'Scope is agreed per project, from a single machine installation to a multi-vendor production line. Tell us about yours through the enquiry form.'],
  ['Do you work with our existing vendors?', 'Yes. We can coordinate your current suppliers, help develop new ones, or combine both.'],
  ['Can KERNVEX also supply engineering or equipment?', 'Yes. Project management can be combined with engineering consultancy, manufacturing and trading support where that helps the project.'],
  ['How will we know how the project is going?', 'Through agreed reporting: progress reports, a risk and issue log and milestone reviews, at a frequency set at the start.'],
];

export default function ProjectManagement() {
  const [hover, setHover] = useState(null);

  return (
    <>
      <PageHero crumbs={[['Solutions'], ['Project Management']]} eyebrow="Project Management" kind="site" n={0}
        title="Industrial projects, delivered with control."
        text="Planning, vendor coordination, installation and commissioning support that keeps industrial projects on schedule and fully documented.">
        <Glance items={[['plan', '7 project phases'], ['globe', 'Multi-vendor coordination'], ['file', 'Complete handover']]} />
        <div className="hero-actions"><Btn to={RFQ}>Discuss your project</Btn><Btn href="#plan" variant="ghost" icon="chevron">See how we plan</Btn></div>
      </PageHero>

      {/* Gantt */}
      <Section id="plan">
        <SectionHead eyebrow="How a project runs" title="One plan, every phase in view" text="An illustrative project timeline. Hover over or tap a phase to see what happens in it." />
        <Reveal className="gantt">
          <div className="g-scale">
            <span />
            <div>{Array.from({ length: WEEKS / 4 }, (_, i) => <i key={i}>Wk {i * 4 + 1}</i>)}</div>
          </div>
          {PHASES.map((p, i) => (
            <div key={p.name} className={`g-row ${hover === i ? 'hot' : ''} ${hover !== null && hover !== i ? 'dim' : ''}`}
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} tabIndex={0}>
              <span className="g-name"><Icon name={p.icon} size={16} />{p.name}</span>
              <div className="g-track">
                <span className="g-bar" style={{ left: `${(p.start / WEEKS) * 100}%`, width: `${(p.len / WEEKS) * 100}%`, '--i': i }} />
              </div>
            </div>
          ))}
          <div className="g-detail" aria-live="polite">
            {hover === null
              ? <span className="muted">Hover over or tap a phase to see its detail.</span>
              : <><strong>{PHASES[hover].name}</strong><span>{PHASES[hover].text}</span></>}
          </div>
        </Reveal>
        <p className="muted small">Indicative example only. Actual phases and durations are set for each project.</p>
      </Section>

      {/* Services zig-zag */}
      <Section tone="tone-soft">
        <SectionHead eyebrow="Services" title="What we manage" />
        <div className="zigzag">
          {SERVICES.map((s, i) => (
            <div key={s.title} className={`zz ${i % 2 ? 'rev' : ''}`}>
              <Reveal><Visual kind={s.kind} n={s.n} label={s.title} ratio="16/10" sizes="(max-width: 960px) 100vw, 50vw" /></Reveal>
              <Reveal delay={100} className="zz-copy">
                <span className="zz-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <CheckList items={s.points} />
              </Reveal>
            </div>
          ))}
        </div>
      </Section>

      {/* Governance */}
      <Section tone="tone-dark">
        <SectionHead light eyebrow="Governance & reporting" title="Full visibility, from kick-off to handover" />
        <div className="reports">
          {REPORTS.map(([ic, t, d], i) => (
            <Reveal key={t} delay={i * 70} className="report">
              <span className="report-ic"><Icon name={ic} size={22} /></span>
              <h3>{t}</h3><p>{d}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Gallery */}
      <Section>
        <SectionHead eyebrow="In practice" title="On site and in the plan" />
        <Mosaic shots={[['site', 2, 'Industrial site works'], ['planning', 1, 'Project planning board'], ['install', 0, 'Equipment commissioning'], ['site', 1, 'Plan review on site'], ['install', 1, 'Production hall']]} />
        <Notice>Photographs are illustrative stock images, not KERNVEX projects or sites.</Notice>
      </Section>

      {/* FAQ */}
      <Section tone="tone-soft">
        <div className="split top faq-split">
          <Reveal>
            <span className="eyebrow">FAQ</span>
            <h2>Project questions.</h2>
            <p className="lead">Share your scope, site location and timeline to get a tailored proposal.</p>
            <Btn to={RFQ}>Request a proposal</Btn>
          </Reveal>
          <Accordion items={FAQ} />
        </div>
      </Section>

      <CTABand title="Planning an installation or new line?" text="Tell us the scope and timeline. We’ll propose how to plan, coordinate and deliver it." ctaTo={RFQ} />
    </>
  );
}
