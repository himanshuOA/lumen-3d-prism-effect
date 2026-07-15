import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageWrap from '../components/PageWrap';
import Reveal from '../components/Reveal';

const steps = [
  { t: 'Connect your stores', d: 'Link Shopify, Razorpay and Shiprocket in a few taps. Lumen reads your real data. Nothing is typed in by hand.' },
  { t: 'Say hello on WhatsApp', d: 'Lumen messages you from a business number. No app to download. No dashboard login to remember.' },
  { t: 'Ask in plain language', d: 'Ask the way you would ask a smart employee. English, Hindi, Hinglish — whichever you think in.' },
  { t: 'Get a straight answer', d: 'Lumen pulls the real number and explains what it means. It never invents data it does not have.' },
  { t: 'Act on one suggestion', d: 'Every answer ends with a single specific next step. Not ten metrics to interpret yourself.' },
];

const exchanges = [
  { q: 'What were my best selling products last 30 days?', a: 'Your best seller was the Savannah Bedding Set — ₹53,986 revenue from just 2 units. Your highest volume product was the Personalised Pillow at 15 units. Want me to check if you have enough stock to last the month?' },
  { q: 'Is my ad spend working?', a: 'Yes. Every ₹100 spent on Meta brought back ₹340 in sales this week, up from ₹260 last week. Your Diwali creative is carrying most of it. Want me to break it down by creative?' },
  { q: 'Kal kitna order aaya?', a: 'Kal 34 orders aaye, ₹1.2L ka revenue — pichhle Mangalwar se 18% zyada. Sabse zyada Personalised Pillow bika. Stock check karun?' },
];

export default function HowItWorks() {
  return (
    <PageWrap>
      <section style={{ paddingTop: '22vh', paddingBottom: '8vh' }}>
        <div className="container">
          <Reveal><p className="label label-accent" style={{ marginBottom: 26 }}>02 / The Method</p></Reveal>
          <h1 className="display d-xl jam">
            <Reveal delay={0.1}><span>Not A Dashboard.</span></Reveal>
            <Reveal delay={0.2}><span className="thin">Not A Report.</span></Reveal>
            <Reveal delay={0.3}><span>A <em>Conversation</em>.</span></Reveal>
          </h1>
          <Reveal delay={0.45}>
            <p className="lead" style={{ maxWidth: 460, marginTop: 40 }}>
              Five steps between "I have no idea what's happening" and knowing exactly
              what your business did today.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section hairline-top">
        <div className="container">
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.05}>
              <div style={{ borderTop: i === 0 ? 'none' : '1px solid var(--border)', padding: '34px 0' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 1fr', gap: 30, alignItems: 'baseline' }} className="step-row">
                  <span className="idx-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="display" style={{ fontSize: 'clamp(24px, 2.8vw, 40px)', fontWeight: 300 }}>{s.t}</h3>
                  <p style={{ maxWidth: 380 }}>{s.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
          <div className="rule" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="display d-lg jam" style={{ marginBottom: 20, maxWidth: 760 }}>
              <span>Real Questions.</span>
              <span className="thin">Real Numbers.</span>
              <span><em>No Invention</em>.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="lead" style={{ maxWidth: 420, marginBottom: 60 }}>
              Lumen is honest about what it doesn't know. It would rather say so than
              make up a number that sounds right.
            </p>
          </Reveal>

          <div style={{ display: 'grid', gap: 1, background: 'var(--border)' }}>
            {exchanges.map((e, i) => (
              <Reveal key={e.q} delay={i * 0.06}>
                <div style={{ background: 'var(--bg)', padding: '40px 0' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 50 }} className="ex-grid">
                    <div>
                      <p className="label" style={{ marginBottom: 16 }}>Founder asks</p>
                      <p className="display" style={{
                        fontSize: 'clamp(21px, 2.4vw, 32px)', fontWeight: 300,
                        color: 'var(--accent)', lineHeight: 1.25
                      }}>{e.q}</p>
                    </div>
                    <div>
                      <p className="label" style={{ marginBottom: 16 }}>Lumen answers</p>
                      <p className="lead">{e.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section hairline-top">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 30 }}>
          <Reveal>
            <h2 className="display d-md jam" style={{ maxWidth: 560 }}>
              <span>Ready When</span>
              <span className="thin">You Are.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/waitlist" className="slash-link">Seek Admission <span className="sl">/</span></Link>
          </Reveal>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .step-row { grid-template-columns: 40px 1fr !important; gap: 16px !important; }
          .step-row p { grid-column: 2; margin-top: 10px; }
          .ex-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
      `}</style>
    </PageWrap>
  );
}
