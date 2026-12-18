import { useMemo, useState } from 'react';
import { PageHero, Section, SectionHead, CTABand, ProductCard, Notice } from '../components/Ui.jsx';
import Icon from '../components/Icon.jsx';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products.js';

export default function Products() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const list = useMemo(() => PRODUCTS.filter((p) =>
    (cat === 'All' || p.category === cat) &&
    (`${p.name} ${p.code} ${p.category}`.toLowerCase().includes(q.toLowerCase()))), [cat, q]);
  return (
    <>
      <PageHero crumbs={[['Products & Components']]} eyebrow="Product catalogue" title="Products & components" kind="assembly"
        text="Every product has its own page with specifications, datasheet and a one-click quotation request. No online checkout." />
      <Section>
        <div className="toolbar">
          <div className="chips">
            {['All', ...PRODUCT_CATEGORIES].map((c) => <button key={c} className={`chip ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>{c}</button>)}
          </div>
          <label className="search"><Icon name="search" size={18} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products or codes" aria-label="Search products" /></label>
        </div>
        {list.length ? (
          <div className="grid g4 anim-in" key={cat + q}>{list.map((p, i) => <ProductCard key={p.slug} p={p} delay={(i % 4) * 50} />)}</div>
        ) : <p className="empty">No products match your search.</p>}
        <Notice>Sample listings — product names, codes and specifications are placeholders. Real products, photographs and datasheets will be added from KERNVEX-approved data.</Notice>
      </Section>
      <CTABand />
    </>
  );
}
