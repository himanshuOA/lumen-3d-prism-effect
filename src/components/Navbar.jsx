import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { to: '/', label: 'Index', n: '01' },
  { to: '/how-it-works', label: 'Method', n: '02' },
  { to: '/stack', label: 'The Stack', n: '03' },
  { to: '/pricing', label: 'Access', n: '04' },
  { to: '/waitlist', label: 'Admission', n: '05' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 60,
        mixBlendMode: 'difference',
      }}>
        <div className="container" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: 84,
        }}>
          <NavLink to="/" style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span style={{
              fontFamily: 'var(--font-display)', fontWeight: 300,
              fontSize: 19, lineHeight: 1, letterSpacing: '-0.02em'
            }}>
              Lumen
            </span>
            <span className="label" style={{ color: '#8a8a99', fontSize: 9 }}>
              Ocularity
            </span>
          </NavLink>

          <button onClick={() => setOpen(o => !o)} className="label"
            style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0' }}>
            {open ? 'Close' : 'Menu'}
            <span style={{ display: 'grid', gap: 4 }}>
              <span style={{
                width: 20, height: 1, background: 'currentColor', display: 'block',
                transform: open ? 'translateY(2.5px) rotate(45deg)' : 'none',
                transition: 'transform .4s var(--ease)'
              }} />
              <span style={{
                width: 20, height: 1, background: 'currentColor', display: 'block',
                transform: open ? 'translateY(-2.5px) rotate(-45deg)' : 'none',
                transition: 'transform .4s var(--ease)'
              }} />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed', inset: 0, zIndex: 55,
              background: 'var(--bg)', display: 'flex', alignItems: 'center',
            }}
          >
            <div className="container" style={{ width: '100%' }}>
              {links.map((l, i) => (
                <motion.div key={l.to}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  style={{ borderTop: '1px solid var(--border)' }}
                >
                  <NavLink to={l.to} className="menu-row" style={{
                    display: 'flex', alignItems: 'baseline', gap: 22,
                    padding: 'clamp(12px, 2vh, 22px) 0',
                  }}>
                    <span className="idx-num">{l.n}</span>
                    <span className="display d-md" style={{
                      color: location.pathname === l.to ? 'var(--accent)' : 'var(--text-primary)',
                      transition: 'color .35s var(--ease)'
                    }}>
                      {l.label}
                    </span>
                  </NavLink>
                </motion.div>
              ))}
              <div style={{ borderTop: '1px solid var(--border)', marginTop: 30, paddingTop: 22 }}>
                <p className="label">Lumen — by Ocularity Analytics</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`.menu-row:hover .display { color: var(--accent) !important; }`}</style>
    </>
  );
}
