import { motion } from 'framer-motion';
import { FiTrendingUp } from 'react-icons/fi';
import { statsData } from '../data/servicesData';

export default function WhyAI() {
  return (
    <section className="section" id="about">
      <div className="container why-grid">
        <motion.div
          className="why-left"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">WHY AI ADS</span>
          <h2>Why Modern Brands Are Switching To AI Creatives</h2>
        </motion.div>

        <div className="why-stats">
          {statsData.map((s, i) => (
            <motion.div
              key={s.id}
              className="stat-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <FiTrendingUp className="stat-icon" />

              <h3>
                {s.value}
                {s.suffix}
              </h3>

              <p className="stat-label">{s.label}</p>
              <p className="stat-desc">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}