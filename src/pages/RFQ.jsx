import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { PageHero, Section, Btn, Notice } from '../components/Ui.jsx';
import { Field, FileDrop } from '../components/Forms.jsx';
import { emailOk, makeRef, saveLocal } from '../components/formUtils.js';
import { Select, DatePicker } from '../components/Pickers.jsx';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';

const INDUSTRIES = ['OEM / Industrial manufacturing', 'Engineering firm', 'Renewable energy', 'Infrastructure / EPC', 'Procurement organisation', 'Automotive', 'Electrical / Electronics', 'Other'];
const CATEGORIES = ['Management Consultancy', 'Engineering Consultancy', 'Project Management', 'CNC Machining', 'VMC Machining', 'Laser Cutting', 'Sheet-Metal Processing', 'Roll Forming', 'Tube Cutting & Bending', 'Aluminium Die Casting', 'Injection Moulding', 'Powder Coating', 'GFRP Manufacturing', 'PCB Manufacturing & Assembly', 'Electrical & Electronics', 'Industrial Magnets', 'Mechanical Assembly', 'Industrial Fabrication & Welding', 'Renewable Energy', 'Trading / Sourcing', 'Other'];
const CODES = ['+91 India', '+1 USA / Canada', '+44 UK', '+49 Germany', '+971 UAE', '+65 Singapore', '+61 Australia', '+81 Japan', '+86 China', 'Other'];
const COUNTRIES = ['India', 'United States', 'United Kingdom', 'Germany', 'United Arab Emirates', 'Singapore', 'Australia', 'Japan', 'China', 'Other'];

const empty = (cat, product) => ({
  company: '', contact: '', email: '', code: '+91 India', phone: '', country: '', industry: '',
  category: cat || '', product: product || '', quantity: '', material: '', requirements: '', date: '', remarks: '',
  consent: false, website: '', // `website` = honeypot (spam protection demo)
});

export default function RFQ() {
  const [sp] = useSearchParams();
  const cat = CATEGORIES.includes(sp.get('category')) ? sp.get('category') : sp.get('category') ? 'Other' : '';
  const prod = sp.get('product') ? `${sp.get('product')}${sp.get('code') ? ` (${sp.get('code')})` : ''}` : '';
  const [f, setF] = useState(() => empty(cat, prod));
  const [files, setFiles] = useState([]);
  const [err, setErr] = useState({});
  const [done, setDone] = useState(null);
  const setV = (k) => (v) => setF((p) => ({ ...p, [k]: v }));
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const validate = () => {
    const x = {};
    if (!f.company.trim()) x.company = 'Company name is required';
    if (!f.contact.trim()) x.contact = 'Contact person is required';
    if (!emailOk(f.email)) x.email = 'Enter a valid business email';
    if (!/^[0-9\s-]{6,15}$/.test(f.phone.trim())) x.phone = 'Enter a valid phone number';
    if (!f.country) x.country = 'Select a country';
    if (!f.industry) x.industry = 'Select an industry';
    if (!f.category) x.category = 'Select a category';
    if (!f.quantity.trim()) x.quantity = 'Enter a quantity';
    if (!f.requirements.trim()) x.requirements = 'Describe your technical requirements';
    if (!f.consent) x.consent = 'Privacy consent is required to submit';
    return x;
  };

  const submit = (e) => {
    e.preventDefault();
    if (f.website) return; // bot
    const x = validate();
    setErr(x);
    if (Object.keys(x).length) { document.querySelector('.has-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    const ref = makeRef('KVX-RFQ');
    const { website, ...data } = f;
    saveLocal('kvx_rfqs', { ref, ...data, files: files.map((a) => ({ name: a.name, size: a.size })), at: new Date().toISOString() });
    setDone({ ref, data, files });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (done) {
    const d = done.data;
    return (
      <>
        <PageHero crumbs={[['Request for Quotation']]} eyebrow="Submission confirmed" title="Thank you — enquiry received" kind="trading" />
        <Section>
          <Reveal className="card pad confirm">
            <div className="success"><Icon name="check" size={38} stroke={2.4} /></div>
            <p className="lead">Your reference number</p>
            <div className="refno">{done.ref}</div>
            <p className="muted">An acknowledgement would be emailed to <strong>{d.email}</strong> and a notification sent to KERNVEX’s designated address. Please quote this number in any follow-up.</p>
            <table className="spec">
              <tbody>
                <tr><th>Company</th><td>{d.company}</td></tr><tr><th>Contact</th><td>{d.contact}</td></tr>
                <tr><th>Category</th><td>{d.category}</td></tr><tr><th>Quantity</th><td>{d.quantity}</td></tr>
                <tr><th>Attachments</th><td>{done.files.length ? done.files.map((a) => a.name).join(', ') : 'None'}</td></tr>
              </tbody>
            </table>
            <div className="hero-actions"><Btn to="/" variant="outline" icon={null}>Back to home</Btn><Btn icon={null} onClick={() => { setDone(null); setF(empty()); setFiles([]); }}>Submit another RFQ</Btn></div>
            <Notice>Demo: no email was sent and nothing left your browser. The record is held in local browser storage only.</Notice>
          </Reveal>
        </Section>
      </>
    );
  }

  return (
    <>
      <PageHero crumbs={[['Request for Quotation']]} eyebrow="RFQ portal" title="Request a quotation" kind="assembly"
        text="Submit product and service enquiries with drawings and specifications. Every enquiry receives a unique reference number." />
      <Section>
        <div className="rfq">
          <form className="card pad form" onSubmit={submit} noValidate>
            <h3>1 · Company & contact</h3>
            <div className="row2">
              <Field label="Company name" required error={err.company}><input value={f.company} onChange={set('company')} autoComplete="organization" /></Field>
              <Field label="Contact person" required error={err.contact}><input value={f.contact} onChange={set('contact')} autoComplete="name" /></Field>
            </div>
            <Field label="Business email" required error={err.email}><input type="email" value={f.email} onChange={set('email')} autoComplete="email" /></Field>
            <div className="row2 phone">
              <Field as="div" label="Country code"><Select label="Country code" value={f.code} onChange={setV('code')} options={CODES} /></Field>
              <Field label="Phone" required error={err.phone}><input inputMode="tel" value={f.phone} onChange={set('phone')} autoComplete="tel-national" /></Field>
            </div>
            <div className="row2">
              <Field as="div" label="Country" required error={err.country}><Select label="Country" value={f.country} onChange={setV('country')} options={COUNTRIES} invalid={!!err.country} /></Field>
              <Field as="div" label="Industry" required error={err.industry}><Select label="Industry" value={f.industry} onChange={setV('industry')} options={INDUSTRIES} invalid={!!err.industry} /></Field>
            </div>

            <h3>2 · Requirement</h3>
            <div className="row2">
              <Field as="div" label="Product / service category" required error={err.category}><Select label="Product / service category" value={f.category} onChange={setV('category')} options={CATEGORIES} invalid={!!err.category} /></Field>
              <Field label="Quantity" required error={err.quantity}><input value={f.quantity} onChange={set('quantity')} placeholder="e.g. 500 pcs / monthly" /></Field>
            </div>
            {f.product && <Field label="Product of interest"><input value={f.product} onChange={set('product')} /></Field>}
            <Field label="Material / specifications"><input value={f.material} onChange={set('material')} /></Field>
            <Field label="Technical requirements" required error={err.requirements}><textarea rows="4" value={f.requirements} onChange={set('requirements')} /></Field>
            <Field as="div" label="Target delivery date"><DatePicker label="Target delivery date" value={f.date} onChange={setV('date')} /></Field>
            <Field label="Remarks"><textarea rows="3" value={f.remarks} onChange={set('remarks')} /></Field>

            <h3>3 · Drawings & documents</h3>
            <FileDrop files={files} setFiles={setFiles} />

            {/* honeypot — hidden from humans */}
            <div className="hp" aria-hidden="true"><label>Website<input tabIndex="-1" autoComplete="off" value={f.website} onChange={set('website')} /></label></div>

            <label className={`consent ${err.consent ? 'has-error' : ''}`}>
              <input type="checkbox" checked={f.consent} onChange={set('consent')} />
              <span>I consent to KERNVEX processing these details and files to respond to my enquiry, in line with its privacy policy.</span>
            </label>
            {err.consent && <small className="err" role="alert">{err.consent}</small>}
            <Btn type="submit" icon="arrow">Submit RFQ</Btn>
          </form>

          <aside className="rfq-side">
            <div className="card pad">
              <h3>What happens next</h3>
              <ol className="flow">
                <li><span>1</span>You receive a unique reference number</li>
                <li><span>2</span>An acknowledgement is emailed to you</li>
                <li><span>3</span>KERNVEX reviews your drawings and requirements</li>
                <li><span>4</span>You receive a quotation or clarification request</li>
              </ol>
            </div>
            <div className="card pad"><h3>Need help?</h3><p className="muted">Questions before you submit? <Link to="/contact">Contact the team</Link>.</p></div>
          </aside>
        </div>
      </Section>
    </>
  );
}
