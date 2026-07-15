import { motion } from 'framer-motion';

export default function Reveal({ children, delay = 0, y = 26 }) {
  return (
    <div style={{ overflow: 'hidden' }}>
      <motion.div
        initial={{ y, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-12%' }}
        transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
