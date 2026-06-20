import { motion } from 'framer-motion';
import { processData } from '../data/servicesData';

export default function Process() {
  return (
    <section className="section section-soft" id="process">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">OUR PROCESS</span>
          <h2>From Brief To Final Ad</h2>
          <p>A simple, transparent process to bring your vision to life.</p>
        </motion.div>

        <div className="process-timeline">
          <motion.div
            className="process-line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          />
          {processData.map((step, i) => (
            <motion.div
              key={step.id}
              className="process-step"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <span className="process-num">{step.id}</span>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
