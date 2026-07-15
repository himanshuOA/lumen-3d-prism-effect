import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageWrap from '../components/PageWrap';
import Reveal from '../components/Reveal';

const plans = [
  {
    name: 'Starter', price: '₹1,999', period: 'per month',
    d: 'For founders running one Shopify store who just want a straight answer, daily.',
    f: ['1 store connected', 'Unlimited WhatsApp questions', 'Daily summary at 9am', 'Shopify + Razorpay'],
  },
  {
    name: 'Growth', price: '₹5,999', period: 'per month',
    d: 'For teams selling across channels who need the full Indian stack in one thread.',
    f: ['Up to 3 stores', 'Everything in Starter', 'Shiprocket, Blinkit, Meesho, Unicommerce', 'Weekly founder digest', 'Priority response time'],
    mark: 'Most founders',
  },
  {
    name: 'Scale', price: 'On request', period: 'talk to us',
    d: 'For multi-brand operators and agencies managing several D2C businesses.',
    f: ['Unlimited stores', 'Everything in Growth', 'Team seats on WhatsApp', 'Dedicated onboarding'],
  },
];

export default function Pricing() {
  const [active, setActive] = useState(1);

  return (
    <PageWrap>
      <section style={{ paddingTop: '22vh', paddingBottom: '8vh' }}>
        <div className="container">
          <Reveal><p className="label label-accent" style={{ marginBottom: 26 }}>04 / Access</p></Reveal>
          <h1 className="display d-xl jam">
            <Reveal delay={0.1}><span>Priced Like</span></Reveal>
            <Reveal delay={0.2}><span className="thin">A Tool. Not</span></Reveal>
            <Reveal delay={0.3}><span>An <em>Analyst</em>.</span></Reveal>
          </h1>
          <Reveal delay={0.45}>
            <p className="lead" style={{ maxWidth: 440, marginTop: 40 }}>
              No setup fee. No seat limits. Cancel from WhatsApp any time — just type "cancel".
              Nothing is hidden behind a demo call.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section hairline-top">
        <div className="container">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.07}>
              <div
                onMouseEnter={() => setActive(i)}
                style={{
                  borderTop: '1px solid var(--border)',
                  borderBottom: i === plans.length - 1 ? '1px solid var(--border)' : 'none',
                  padding: '44px 0',
                  transition: 'background .5s var(--ease)',
                  background: active === i ? 'rgba(245,166,35,0.03)' : 'transparent',
                }}>
                <div style={{ display: 'grid', gridTemplateColumns: '60px 1.1fr 1fr auto', gap: 34, alignItems: 'start' }} className="plan-row">
                  <span className="idx-num" style={{ color: active === i ? 'var(--accent)' : 'var(--text-muted)' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap' }}>
                      <h3 className="display" style={{
                        fontSize: 'clamp(30px, 3.6vw, 52px)', fontWeight: 300,
                        color: active === i ? 'var(--accent)' : 'var(--text-primary)',
                        transition: 'color .35s var(--ease)'
                      }}>{p.name}</h3>
                      {p.mark && <span className="label" style={{ color: 'var(--success)', fontSize: 9 }}>{p.mark}</span>}
                    </div>
                    <p style={{ maxWidth: 300, marginTop: 14, color: 'var(--text-muted)' }}>{p.d}</p>
                  </div>

                  <div style={{ display: 'grid', gap: 9 }}>
                    {p.f.map(f => (
                      <span key={f} style={{ display: 'flex', gap: 12, fontSize: 13.5, color: 'var(--text-secondary)' }}>
                        <span className="idx-num" style={{ color: 'var(--border)' }}>—</span>{f}
                      </span>
                    ))}
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div className="display" style={{ fontSize: 'clamp(26px, 3vw, 42px)', fontWeight: 200 }}>{p.price}</div>
                    <p className="label" style={{ marginTop: 10 }}>{p.period}</p>
                    <div style={{ marginTop: 22 }}>
                      <Link to="/waitlist" className="slash-link" style={{ fontSize: 17 }}>
                        Seek Admission <span className="sl">/</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="display d-lg jam" style={{ maxWidth: 800 }}>
              <span>Admission Is</span>
              <span className="thin">Reviewed Selectively.</span>
              <span>We Are Onboarding <em>Slowly</em>.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="lead" style={{ maxWidth: 430, marginTop: 34 }}>
              Lumen should answer well before it answers fast. We take on a small number of
              founders at a time so every answer is one you can actually act on.
            </p>
          </Reveal>
        </div>
      </section>

      <style>{`
        @media (max-width: 1000px) {
          .plan-row { grid-template-columns: 40px 1fr !important; gap: 18px !important; }
          .plan-row > div:nth-child(3), .plan-row > div:nth-child(4) { grid-column: 2; }
          .plan-row > div:nth-child(4) { text-align: left !important; }
        }
      `}</style>
    </PageWrap>
  );
}
