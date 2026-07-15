import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageWrap from '../components/PageWrap';
import Reveal from '../components/Reveal';

const integrations = [
  { n: 'Razorpay', status: 'Live', cat: 'Payments', d: 'Settlement timing, payment success rates, and where money is actually stuck. Read from source, never re-entered.', ask: '"Kitna paisa settle hone wala hai is hafte?"' },
  { n: 'Shopify', status: 'Live', cat: 'Storefront', d: 'Orders, products, inventory, customers. The base layer everything else is measured against.', ask: '"What were my best sellers last 30 days?"' },
  { n: 'Shiprocket', status: 'Live', cat: 'Logistics', d: 'RTO rates, delivery delays, courier performance broken down by pincode.', ask: '"Which courier is costing me the most in returns?"' },
  { n: 'Blinkit', status: 'Forming', cat: 'Quick commerce', d: 'Dark-store sell-through and stock-out windows, in near real time. Conditions are being refined prior to release.', ask: '"Am I out of stock anywhere right now?"' },
  { n: 'Meesho', status: 'Forming', cat: 'Marketplace', d: 'Marketplace volume placed next to your D2C numbers. One picture, not two tabs.', ask: '"D2C vs marketplace — where is growth coming from?"' },
  { n: 'Unicommerce', status: 'Forming', cat: 'Order management', d: 'Multi-channel fulfilment status without switching between five logins.', ask: '"Kitne orders pending hain across channels?"' },
];

export default function Stack() {
  const [active, setActive] = useState(0);
  const it = integrations[active];

  return (
    <PageWrap>
      <section style={{ paddingTop: '22vh', paddingBottom: '8vh' }}>
        <div className="container">
          <Reveal><p className="label label-accent" style={{ marginBottom: 26 }}>03 / The Stack</p></Reveal>
          <h1 className="display d-xl jam">
            <Reveal delay={0.1}><span>The Stack</span></Reveal>
            <Reveal delay={0.2}><span className="thin">Built Elsewhere</span></Reveal>
            <Reveal delay={0.3}><span><em>Does Not Fit</em>.</span></Reveal>
          </h1>
          <Reveal delay={0.45}>
            <p className="lead" style={{ maxWidth: 480, marginTop: 40 }}>
              Triple Whale was made for Shopify and Meta. Indian founders run on Razorpay,
              Shiprocket, Blinkit, Meesho, Unicommerce. We built Lumen to speak all of it
              fluently — because no US-built tool ever will.
            </p>
          </Reveal>
        </div>
      </section>

      {/* numbered index + detail */}
      <section className="section hairline-top">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 70 }} className="stack-grid">
            <div>
              {integrations.map((x, i) => (
                <button key={x.n}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    borderTop: '1px solid var(--border)', padding: '20px 0',
                    borderBottom: i === integrations.length - 1 ? '1px solid var(--border)' : 'none'
                  }}>
                  <span style={{ display: 'flex', alignItems: 'baseline', gap: 20 }}>
                    <span className="idx-num" style={{ color: active === i ? 'var(--accent)' : 'var(--text-muted)' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="display" style={{
                      fontSize: 'clamp(24px, 3vw, 42px)', fontWeight: 300, flex: 1,
                      color: active === i ? 'var(--accent)' : 'var(--text-primary)',
                      transition: 'color .35s var(--ease)',
                    }}>{x.n}</span>
                    <span className="label" style={{
                      fontSize: 9,
                      color: x.status === 'Live' ? 'var(--success)' : 'var(--text-muted)'
                    }}>{x.status}</span>
                  </span>
                </button>
              ))}
            </div>

            <div>
              <motion.div key={active}
                initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                style={{ position: 'sticky', top: 130 }}>
                <p className="label" style={{ marginBottom: 20 }}>{it.cat}</p>
                <h3 className="display" style={{ fontSize: 'clamp(28px, 3.4vw, 46px)', fontWeight: 300, marginBottom: 22 }}>
                  {it.n}
                </h3>
                <p className="lead" style={{ maxWidth: 400 }}>{it.d}</p>

                <div style={{ marginTop: 34, paddingTop: 22, borderTop: '1px solid var(--border)' }}>
                  <p className="label" style={{ marginBottom: 14 }}>You could ask</p>
                  <p className="display" style={{
                    fontSize: 'clamp(17px, 1.7vw, 22px)', fontWeight: 300,
                    color: 'var(--accent)', lineHeight: 1.3
                  }}>{it.ask}</p>
                </div>

                <div style={{ marginTop: 30 }}>
                  <span className="counter"><b>{String(active + 1).padStart(2, '0')}</b> / {String(integrations.length).padStart(2, '0')}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="section hairline-top">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 30 }}>
          <Reveal>
            <h2 className="display d-md jam" style={{ maxWidth: 600 }}>
              <span>One Data Stack.</span>
              <span className="thin">No Dashboard Tabs.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/waitlist" className="slash-link">Seek Admission <span className="sl">/</span></Link>
          </Reveal>
        </div>
      </section>

      <style>{`@media (max-width: 900px) { .stack-grid { grid-template-columns: 1fr !important; gap: 40px !important; } }`}</style>
    </PageWrap>
  );
}
