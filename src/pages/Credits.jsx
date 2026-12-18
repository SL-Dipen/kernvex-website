import { PageHero, Section, SectionHead, Notice } from '../components/Ui.jsx';
import { IMAGES, imgUrl } from '../data/imageRegister.js';

/** Image register (brief §13 / Appendix D): source, credit, licence and placement for every image. */
export default function Credits() {
  const rows = [];
  const seen = new Set();
  Object.entries(IMAGES).forEach(([kind, list]) => list.forEach((e) => {
    if (seen.has(e.id)) return;
    seen.add(e.id);
    rows.push({ kind, ...e });
  }));
  return (
    <>
      <PageHero crumbs={[['Image register']]} eyebrow="Image register" title="Image sources & credits" kind="facility"
        text="Every illustrative photograph on this site, with its source, photographer, licence and where it is used." />
      <Section>
        <SectionHead eyebrow={`${rows.length} images`} title="Register" />
        <div className="table-wrap">
          <table className="spec credits">
            <thead><tr><th>Preview</th><th>Placement</th><th>Description</th><th>Photographer</th><th>Source / licence</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td><img src={imgUrl(r, 200)} alt="" loading="lazy" /></td>
                  <td>{r.kind}</td>
                  <td>{r.alt}</td>
                  <td>{r.credit}</td>
                  <td><a href={r.page} target="_blank" rel="noreferrer">Unsplash</a> · Unsplash Licence</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Notice>All images are free Unsplash photos used as illustrative references only. They do not show KERNVEX facilities, employees, machinery, products or projects. They will be replaced with genuine KERNVEX photographs, and each licence will be checked again before publication.</Notice>
      </Section>
    </>
  );
}
