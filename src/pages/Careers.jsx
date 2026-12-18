import { useState } from 'react';
import { PageHero, Section, SectionHead, Btn, Notice } from '../components/Ui.jsx';
import { Field, FileDrop } from '../components/Forms.jsx';
import { emailOk, makeRef, saveLocal } from '../components/formUtils.js';
import { Select } from '../components/Pickers.jsx';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';

const AREAS = ['Engineering', 'Manufacturing / Production', 'Quality', 'Project Management', 'Sales & Business Development', 'Other'];

export default function Careers() {
  const [f, setF] = useState({ name: '', email: '', phone: '', area: '', message: '', consent: false });
  const [files, setFiles] = useState([]);
  const [err, setErr] = useState({});
  const [done, setDone] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (!f.name.trim()) x.name = 'Please enter your name';
    if (!emailOk(f.email)) x.email = 'Enter a valid email';
    if (!f.area) x.area = 'Select an area';
    if (!f.consent) x.consent = 'Consent is required';
    setErr(x);
    if (Object.keys(x).length) return;
    const ref = makeRef('KVX-CAR');
    saveLocal('kvx_careers', { ref, ...f, files: files.map((a) => a.name), at: new Date().toISOString() });
    setDone(ref);
  };

  return (
    <>
      <PageHero crumbs={[['Careers']]} eyebrow="Careers" title="Build your career with KERNVEX" kind="engineering"
        text="Join a team where engineering becomes art. Vacancies are listed here as they open." />
      <Section>
        <div className="split top">
          <Reveal>
            <SectionHead eyebrow="Openings" title="Current vacancies" />
            <div className="empty-state small"><Icon name="briefcase" size={30} /><h3>No vacancies listed right now</h3><p>Send a general application and we will keep your profile on file.</p></div>
          </Reveal>
          <Reveal delay={100} className="card pad form-card">
            {done ? (
              <div className="success"><Icon name="check" size={34} stroke={2.4} /><h3>Application received</h3><p>Your reference: <strong>{done}</strong></p><p className="muted small">Demo only — nothing was sent to a server.</p><Btn variant="outline" icon={null} onClick={() => { setDone(null); setF({ name: '', email: '', phone: '', area: '', message: '', consent: false }); setFiles([]); }}>Submit another</Btn></div>
            ) : (
              <form onSubmit={submit} noValidate className="form">
                <h3>Recruitment enquiry</h3>
                <Field label="Full name" required error={err.name}><input value={f.name} onChange={set('name')} /></Field>
                <div className="row2">
                  <Field label="Email" required error={err.email}><input type="email" value={f.email} onChange={set('email')} /></Field>
                  <Field label="Phone"><input value={f.phone} onChange={set('phone')} /></Field>
                </div>
                <Field as="div" label="Area of interest" required error={err.area}><Select label="Area of interest" value={f.area} onChange={(v) => setF((p) => ({ ...p, area: v }))} options={AREAS} invalid={!!err.area} /></Field>
                <Field label="Message"><textarea rows="4" value={f.message} onChange={set('message')} /></Field>
                <Field label="Resume / CV" full><FileDrop files={files} setFiles={setFiles} /></Field>
                <label className={`consent ${err.consent ? 'has-error' : ''}`}><input type="checkbox" checked={f.consent} onChange={set('consent')} /><span>I consent to KERNVEX storing my details for recruitment purposes.</span></label>
                {err.consent && <small className="err">{err.consent}</small>}
                <Btn type="submit" icon="arrow">Submit application</Btn>
              </form>
            )}
          </Reveal>
        </div>
      </Section>
    </>
  );
}
