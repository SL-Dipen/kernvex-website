import Visual from '../components/Visual.jsx';
import Reveal from '../components/Reveal.jsx';
import { PageHero, Section, SectionHead, CTABand, Notice } from '../components/Ui.jsx';

export default function Projects() {
  return (
    <>
      <PageHero crumbs={[['Projects & Applications']]} eyebrow="Projects & Applications" title="Approved project references" kind="project"
        text="Only genuine, approved projects with client permission will be listed here." />
      <Section>
        <SectionHead eyebrow="Showcase" title="Projects" />
        <div className="empty-state">
          <Reveal><Visual kind="project" label="Project showcase" ratio="16/9" /></Reveal>
          <h3>Project references will appear here</h3>
          <p>Once KERNVEX supplies genuine project photographs and customer permissions, each project will show its brief, scope, images and outcome.</p>
        </div>
        <h4 className="sub">How a project card will look (layout preview)</h4>
        <div className="grid g3">
          {[1, 2, 3].map((n) => (
            <Reveal key={n} delay={n * 60} className="card ghost">
              <Visual kind="project" label="Sample layout" ratio="16/10" />
              <div className="card-body"><span className="badge badge-neutral">Layout sample</span><h3>Project title</h3><p>Client, industry, scope and outcome.</p></div>
            </Reveal>
          ))}
        </div>
        <Notice>No customer names or project references are shown because none have been supplied or approved.</Notice>
      </Section>
      <CTABand />
    </>
  );
}
