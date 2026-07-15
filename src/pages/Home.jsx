import { useRef, useEffect, useState, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageWrap from '../components/PageWrap';
import ChatMock from '../components/ChatMock';
import Reveal from '../components/Reveal';
const Scene3D = lazy(() => import('../components/Scene3D'));

const statements = [
  { t: 'Your data does not sit in one place', s: 'Shopify, Razorpay, Shiprocket, Blinkit. Four logins, four truths.' },
  { t: 'Dashboards ask you to interpret', s: 'A chart is a question. You wanted an answer.' },
  { t: 'ROAS, AOV, RTO, CAC', s: 'You run a business. You should not need a glossary.' },
  { t: 'The tools were built elsewhere', s: 'Triple Whale was made for Shopify and Meta. You run on the Indian stack.' },
  { t: 'So the numbers stay dark', s: 'And decisions get made on instinct, not evidence.' },
];

const updates = [
  { k: 'Integration', t: 'Razorpay — Live', d: 'Settlement timing and payment success rates now read directly from source.' },
  { k: 'Integration', t: 'Shiprocket — Live', d: 'RTO rates and courier performance by pincode, in the thread.' },
  { k: 'Formation', t: 'Blinkit — Forming', d: 'Dark-store sell-through is being refined prior to release.' },
  { k: 'Language', t: 'Hinglish — Live', d: 'Ask in the language you actually think in. Lumen answers in it.' },
  { k: 'Access', t: 'First batch — Open', d: 'A small number of D2C founders are being onboarded now.' },
];

export default function Home() {
  const scrollRef = useRef(0);
  const trackRef = useRef(null);
  const [chapter, setChapter] = useState(0);
  const [activeUpdate, setActiveUpdate] = useState(0);

  useEffect(() => {
    let ticking = false;
    let last = 0;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        if (!trackRef.current) return;
        const el = trackRef.current;
        const total = el.scrollHeight - window.innerHeight;
        const y = Math.min(Math.max(-el.getBoundingClientRect().top, 0), total);
        const p = total > 0 ? y / total : 0;
        scrollRef.current = p * 3;
        const c = Math.min(3, Math.round(p * 3));
        if (c !== last) { last = c; setChapter(c); }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <PageWrap>
      <Suspense fallback={null}>
        <Scene3D scrollRef={scrollRef} />
      </Suspense>

      {/* chapter rail */}
      <div style={{
        position: 'fixed', right: 40, top: '50%', transform: 'translateY(-50%)',
        zIndex: 20, display: 'grid', gap: 12, justifyItems: 'end'
      }} className="rail">
        {['Sealed', 'Fracture', 'Open', 'Light'].map((c, i) => (
          <div key={c} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="label" style={{
              fontSize: 9,
              opacity: chapter === i ? 1 : 0,
              color: 'var(--accent)',
              transition: 'opacity .4s var(--ease)'
            }}>{c}</span>
            <span style={{
              width: chapter === i ? 22 : 10, height: 1,
              background: chapter === i ? 'var(--accent)' : 'var(--border)',
              transition: 'all .5s var(--ease)'
            }} />
          </div>
        ))}
      </div>

      <div ref={trackRef} style={{ position: 'relative', zIndex: 2 }}>
        {/* ---- chapter 01 : hero ---- */}
        <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'flex-end', paddingBottom: '9vh' }}>
          <div className="container" style={{ width: '100%' }}>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 40 }}
            >
              <div>
                <Reveal delay={0.1}>
                  <p className="label label-accent" style={{ marginBottom: 26 }}>
                    Lumen — 01 / Sealed
                  </p>
                </Reveal>
                <h1 className="display d-xl jam">
                  <Reveal delay={0.2}><span>YourNumbers</span></Reveal>
                  <Reveal delay={0.3}><span className="thin">Are In There</span></Reveal>
                  <Reveal delay={0.4}><span><em>Somewhere</em>.</span></Reveal>
                </h1>
              </div>
              <div style={{ maxWidth: 330 }}>
                <Reveal delay={0.55}>
                  <p className="lead">
                    Locked inside four platforms that don't talk to each other.
                    Scroll — and watch it break open.
                  </p>
                </Reveal>
                <Reveal delay={0.65}>
                  <div style={{ marginTop: 30 }}>
                    <Link to="/waitlist" className="slash-link">
                      Seek Admission <span className="sl">/</span>
                    </Link>
                  </div>
                </Reveal>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ---- chapter 02 : the light ---- */}
        <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
          <div className="container" style={{ width: '100%' }}>
            <div style={{ maxWidth: 900, marginLeft: 'auto', textAlign: 'right' }}>
              <Reveal><p className="label label-accent" style={{ marginBottom: 26 }}>02 / Fracture</p></Reveal>
              <h2 className="display d-lg jam">
                <Reveal delay={0.1}><span>A <em>Lumen</em> Is</span></Reveal>
                <Reveal delay={0.2}><span className="thin">The Measure Of</span></Reveal>
                <Reveal delay={0.3}><span>Light Emitted.</span></Reveal>
              </h2>
              <Reveal delay={0.45}>
                <p className="lead" style={{ maxWidth: 420, marginLeft: 'auto', marginTop: 30 }}>
                  Ocularity is the capacity to see. A lumen is what makes seeing possible.
                  They are scientifically inseparable — which is exactly the point of the product.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---- chapter 03 : the stack ---- */}
        <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
          <div className="container" style={{ width: '100%' }}>
            <Reveal><p className="label label-accent" style={{ marginBottom: 26 }}>03 / Open</p></Reveal>
            <h2 className="display d-lg jam" style={{ maxWidth: 900 }}>
              <Reveal delay={0.1}><span>Razorpay. Shiprocket.</span></Reveal>
              <Reveal delay={0.2}><span className="thin">Blinkit. Meesho.</span></Reveal>
              <Reveal delay={0.3}><span>Woven Into <em>One Thread</em>.</span></Reveal>
            </h2>
            <Reveal delay={0.45}>
              <div style={{ marginTop: 40 }}>
                <Link to="/stack" className="slash-link">Explore The Stack <span className="sl">/</span></Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---- chapter 04 : clarity ---- */}
        <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
          <div className="container" style={{ width: '100%' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 60, alignItems: 'center' }} className="clarity-grid">
              <div>
                <Reveal><p className="label label-accent" style={{ marginBottom: 26 }}>04 / Light</p></Reveal>
                <h2 className="display d-lg jam">
                  <Reveal delay={0.1}><span>One Message.</span></Reveal>
                  <Reveal delay={0.2}><span className="thin">One Answer.</span></Reveal>
                  <Reveal delay={0.3}><span>One <em>Next Step</em>.</span></Reveal>
                </h2>
                <Reveal delay={0.45}>
                  <p className="lead" style={{ maxWidth: 400, marginTop: 30 }}>
                    Not a dashboard. Not a report. A conversation — in the language of someone
                    who runs a business, not someone who reads marketing charts.
                  </p>
                </Reveal>
              </div>
              <Reveal delay={0.35}><ChatMock /></Reveal>
            </div>
          </div>
        </section>
      </div>

      {/* ---- numbered statements ---- */}
      <section className="section hairline-top" style={{ position: 'relative', zIndex: 2, background: 'var(--bg)' }}>
        <div className="container">
          <Reveal>
            <h2 className="display d-md jam" style={{ marginBottom: 60, maxWidth: 620 }}>
              <span>Why Founders</span>
              <span className="thin">Fly Blind.</span>
            </h2>
          </Reveal>
          {statements.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.05}>
              <div style={{ borderTop: '1px solid var(--border)', padding: '26px 0' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '50px 1fr 1fr', gap: 24, alignItems: 'baseline' }} className="stmt-row">
                  <span className="idx-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="display" style={{ fontSize: 'clamp(19px, 2vw, 27px)', fontWeight: 300 }}>{s.t}</h3>
                  <p style={{ color: 'var(--text-muted)' }}>{s.s}</p>
                </div>
              </div>
            </Reveal>
          ))}
          <div className="rule" />
        </div>
      </section>

      {/* ---- updates ticker ---- */}
      <section className="section" style={{ position: 'relative', zIndex: 2, background: 'var(--bg)' }}>
        <div className="container">
          <Reveal>
            <h2 className="display d-md jam" style={{ marginBottom: 46 }}>
              <span>Updates</span>
              <span className="thin">Now Forming</span>
            </h2>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 60 }} className="upd-grid">
            <div>
              {updates.map((u, i) => (
                <button key={u.t} onMouseEnter={() => setActiveUpdate(i)} onClick={() => setActiveUpdate(i)}
                  style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    borderTop: '1px solid var(--border)', padding: '18px 0',
                  }}>
                  <span style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
                    <span className="idx-num" style={{ color: activeUpdate === i ? 'var(--accent)' : 'var(--text-muted)' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="display" style={{
                      fontSize: 'clamp(20px, 2.2vw, 30px)', fontWeight: 300,
                      color: activeUpdate === i ? 'var(--accent)' : 'var(--text-primary)',
                      transition: 'color .35s var(--ease)'
                    }}>{u.t}</span>
                  </span>
                </button>
              ))}
              <div className="rule" />
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              <motion.div key={activeUpdate}
                initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ maxWidth: 400 }}>
                <p className="label label-accent" style={{ marginBottom: 16 }}>{updates[activeUpdate].k}</p>
                <p className="lead">{updates[activeUpdate].d}</p>
                <div style={{ marginTop: 26 }}>
                  <span className="counter"><b>{String(activeUpdate + 1).padStart(2, '0')}</b> / {String(updates.length).padStart(2, '0')}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .clarity-grid, .upd-grid { grid-template-columns: 1fr !important; }
          .stmt-row { grid-template-columns: 34px 1fr !important; }
          .stmt-row p { grid-column: 2; }
          .rail { display: none !important; }
        }
      `}</style>
    </PageWrap>
  );
}
