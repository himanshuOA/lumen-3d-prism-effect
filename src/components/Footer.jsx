import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="hairline-top" style={{ position: 'relative', zIndex: 2, background: 'var(--bg)' }}>
      <div className="container" style={{ padding: '70px 40px 34px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          flexWrap: 'wrap', gap: 40, marginBottom: 60
        }}>
          <h2 className="display d-lg jam">
            <span>You cannot have</span>
            <span><em>Ocularity</em> <span className="thin">without</span> <em>Lumen</em>.</span>
          </h2>
          <Link to="/waitlist" className="slash-link">
            Seek Admission <span className="sl">/</span>
          </Link>
        </div>

        <div className="rule" />

        <div style={{
          display: 'flex', justifyContent: 'space-between', gap: 30,
          flexWrap: 'wrap', paddingTop: 26
        }}>
          <div style={{ display: 'flex', gap: 26, flexWrap: 'wrap' }}>
            <Link to="/how-it-works" className="label">Method</Link>
            <Link to="/stack" className="label">The Stack</Link>
            <Link to="/pricing" className="label">Access</Link>
            <Link to="/waitlist" className="label">Admission</Link>
          </div>
          <div style={{ display: 'flex', gap: 26, flexWrap: 'wrap' }}>
            <span className="label">Answers on WhatsApp. Not dashboards.</span>
            <span className="label">© 2026 Ocularity Analytics</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
