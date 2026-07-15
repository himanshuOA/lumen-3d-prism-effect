import { useState } from 'react';
import { motion } from 'framer-motion';
import PageWrap from '../components/PageWrap';
import Reveal from '../components/Reveal';

export default function Waitlist() {
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: '', store: '', city: '', whatsapp: '', context: '' });

  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <PageWrap>
      <section style={{ paddingTop: '22vh', paddingBottom: '6vh' }}>
        <div className="container">
          <Reveal><p className="label label-accent" style={{ marginBottom: 26 }}>05 / Admission</p></Reveal>
          <h1 className="display d-xl jam">
            <Reveal delay={0.1}><span>Tell Us About</span></Reveal>
            <Reveal delay={0.2}><span className="thin">Your Store.</span></Reveal>
          </h1>
          <Reveal delay={0.35}>
            <p className="lead" style={{ maxWidth: 440, marginTop: 40 }}>
              We're onboarding a small first batch of Indian D2C founders.
              No spam. No demo call. Just a message on WhatsApp when it's your turn.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section hairline-top">
        <div className="container">
          {sent ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ padding: '10vh 0' }}>
              <p className="label label-accent" style={{ marginBottom: 26 }}>Received</p>
              <h2 className="display d-lg jam">
                <span>You're On</span>
                <span className="thin">The List,</span>
                <span><em>{f.name.split(' ')[0] || 'Founder'}</em>.</span>
              </h2>
              <p className="lead" style={{ maxWidth: 420, marginTop: 34 }}>
                We'll reach out on WhatsApp at {f.whatsapp || 'your number'} when it's your turn.
                Admission is reviewed selectively and responses may take a little time.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={submit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 50 }} className="form-grid">
                <Field n="01" label="Full Name" value={f.name} onChange={v => setF({ ...f, name: v })} placeholder="Priya Sharma" required />
                <Field n="02" label="Store / Website" value={f.store} onChange={v => setF({ ...f, store: v })} placeholder="rainclothing.in" required />
                <Field n="03" label="City" value={f.city} onChange={v => setF({ ...f, city: v })} placeholder="Jaipur" required />
                <Field n="04" label="WhatsApp Number" value={f.whatsapp} onChange={v => setF({ ...f, whatsapp: v })} placeholder="+91 98xxxxxxx0" required />
              </div>

              <div style={{ marginTop: 50 }}>
                <Field n="05" label="Context For Admission" area
                  value={f.context} onChange={v => setF({ ...f, context: v })}
                  placeholder="I run a bedding D2C brand doing ~₹8L/month across Shopify and Meesho…" />
              </div>

              <div style={{
                marginTop: 60, paddingTop: 30, borderTop: '1px solid var(--border)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
                flexWrap: 'wrap', gap: 26
              }}>
                <p style={{ maxWidth: 380, color: 'var(--text-muted)', fontSize: 13 }}>
                  I understand that admission is reviewed selectively and responses may take time.
                  Lumen reads business data only from the stores I choose to connect.
                </p>
                <button type="submit" className="slash-link" style={{ cursor: 'pointer' }}>
                  Submit Admission <span className="sl">/</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <style>{`@media (max-width: 760px) { .form-grid { grid-template-columns: 1fr !important; gap: 34px !important; } }`}</style>
    </PageWrap>
  );
}

function Field({ n, label, value, onChange, placeholder, required, area }) {
  return (
    <div className="field">
      <span style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
        <span className="idx-num">{n}</span>
        <span className="label">{label}</span>
      </span>
      {area ? (
        <textarea rows={3} value={value} placeholder={placeholder}
          onChange={e => onChange(e.target.value)} />
      ) : (
        <input required={required} value={value} placeholder={placeholder}
          onChange={e => onChange(e.target.value)} />
      )}
    </div>
  );
}
