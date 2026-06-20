import { motion } from 'framer-motion';
import { FiMic, FiZap, FiFilm, FiCamera } from 'react-icons/fi';
import { servicesData } from '../data/servicesData';

const icons = { mic: FiMic, bolt: FiZap, film: FiFilm, camera: FiCamera };

export default function Services() {
  return (
    <section className="section section-soft" id="services">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">SERVICES</span>
          <h2>What We Create</h2>
          <p>AI-powered ad creatives built to grab attention and drive results.</p>
        </motion.div>

        <div className="services-grid">
          {servicesData.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <motion.div
                key={s.id}
                className="service-card glass-card"
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div className="service-icon pulse-glow"><Icon size={26} /></div>
                <h4>{s.title}</h4>
                <p>{s.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
