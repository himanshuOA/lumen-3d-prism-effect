import { motion } from 'framer-motion';

const bubble = {
  hidden: { opacity: 0, y: 14 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: 0.2 + i * 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  })
};

export default function ChatMock() {
  return (
    <div style={{
      width: '100%', maxWidth: 360, padding: 26,
      border: '1px solid var(--border)', background: 'rgba(26,27,35,0.72)',
      backdropFilter: 'blur(12px)',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        paddingBottom: 18, borderBottom: '1px solid var(--border)', marginBottom: 20
      }}>
        <span className="label">Lumen — WhatsApp</span>
        <span className="label" style={{ color: 'var(--success)', fontSize: 9 }}>Online</span>
      </div>

      <motion.p custom={0} variants={bubble} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="display" style={{
          fontSize: 17, fontWeight: 300, color: 'var(--accent)',
          lineHeight: 1.35, marginBottom: 18, textAlign: 'right'
        }}>
        "What were my best selling products last 30 days?"
      </motion.p>

      <motion.p custom={1} variants={bubble} initial="hidden" whileInView="visible" viewport={{ once: true }}
        style={{ fontSize: 13.5, lineHeight: 1.65, marginBottom: 18 }}>
        Your best seller was the <span style={{ color: 'var(--text-primary)' }}>Savannah Bedding Set</span> — ₹53,986
        revenue from just 2 units. Your highest volume product was the <span style={{ color: 'var(--text-primary)' }}>Personalised
        Pillow</span> at 15 units.
        <br /><br />
        Want me to check if you have enough stock to last the month?
      </motion.p>

      <motion.p custom={2} variants={bubble} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="display" style={{
          fontSize: 17, fontWeight: 300, color: 'var(--accent)', textAlign: 'right'
        }}>
        "Haan, check karo"
      </motion.p>
    </div>
  );
}
