import { useState } from 'react';
import { PageHero, Section, SectionHead, Btn, Notice } from '../components/Ui.jsx';
import { Field } from '../components/Forms.jsx';
import { emailOk, makeRef, saveLocal } from '../components/formUtils.js';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import { CONTACT } from '../config/brand.js';

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', phone: '', subject: '', message: '', consent: false });
  const [err, setErr] = useState({});
  const [done, setDone] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (!f.name.trim()) x.name = 'Please enter your name';
    if (!emailOk(f.email)) x.email = 'Enter a valid email';
    if (!f.message.trim()) x.message = 'Please enter a message';
    if (!f.consent) x.consent = 'Consent is required';
    setErr(x);
    if (Object.keys(x).length) return;
    const ref = makeRef('KVX-CON');
    saveLocal('kvx_contacts', { ref, ...f, at: new Date().toISOString() });
    setDone(ref);
  };

  return (
    <>
      <PageHero crumbs={[['Contact']]} eyebrow="Contact Us" title="Let’s talk engineering" kind="facility"
        text="Reach the KERNVEX team for general questions. For product or service pricing, use the RFQ portal." />
      <Section>
        <div className="split top">
          <Reveal>
            <SectionHead eyebrow="Get in touch" title="Contact details" />
            <ul className="contact-list">
              <li><Icon name="mail" /><div><strong>Email</strong><span>{CONTACT.email}</span></div></li>
              <li><Icon name="phone" /><div><strong>Phone</strong><span>{CONTACT.phone}</span></div></li>
              <li><Icon name="pin" /><div><strong>Address</strong><span>{CONTACT.address}</span></div></li>
            </ul>
            <div className="map-ph"><div className="ph-grid" /><Icon name="pin" size={36} stroke={1.3} /><span>Map location — to be added once the address is confirmed</span></div>
            <Btn to="/request-quotation" variant="outline">Need a quotation? Use the RFQ portal</Btn>
            <Notice>Contact details are placeholders pending KERNVEX approval.</Notice>
          </Reveal>
          <Reveal delay={100} className="card pad form-card">
            {done ? (
              <div className="success"><Icon name="check" size={34} stroke={2.4} /><h3>Message received</h3><p>Your reference: <strong>{done}</strong></p><p className="muted small">Demo only — nothing was sent to a server.</p><Btn variant="outline" icon={null} onClick={() => { setDone(null); setF({ name: '', email: '', phone: '', subject: '', message: '', consent: false }); }}>Send another</Btn></div>
            ) : (
              <form onSubmit={submit} noValidate className="form">
                <h3>Send a message</h3>
                <Field label="Full name" required error={err.name}><input value={f.name} onChange={set('name')} /></Field>
                <div className="row2">
                  <Field label="Email" required error={err.email}><input type="email" value={f.email} onChange={set('email')} /></Field>
                  <Field label="Phone"><input value={f.phone} onChange={set('phone')} /></Field>
                </div>
                <Field label="Subject"><input value={f.subject} onChange={set('subject')} /></Field>
                <Field label="Message" required error={err.message}><textarea rows="5" value={f.message} onChange={set('message')} /></Field>
                <label className={`consent ${err.consent ? 'has-error' : ''}`}><input type="checkbox" checked={f.consent} onChange={set('consent')} /><span>I agree to KERNVEX contacting me about this enquiry.</span></label>
                {err.consent && <small className="err">{err.consent}</small>}
                <Btn type="submit" icon="arrow">Send message</Btn>
              </form>
            )}
          </Reveal>
        </div>
      </Section>
    </>
  );
}
