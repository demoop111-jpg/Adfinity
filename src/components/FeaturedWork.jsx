import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlay } from 'react-icons/fi';
import { workData, filterPills } from '../data/workData';

export default function FeaturedWork() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? workData : workData.filter((w) => w.tags.includes(active));

  return (
    <section className="section" id="work">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">FEATURED WORK</span>
          <h2>Our Work Speaks Louder Than Pitches</h2>
          <p>A glimpse into the kind of ad creatives we build.</p>
        </motion.div>

        <div className="filter-pills">
          {filterPills.map((pill) => (
            <button
              key={pill}
              className={`pill ${active === pill ? 'pill-active' : ''}`}
              onClick={() => setActive(pill)}
            >
              {pill}
            </button>
          ))}
        </div>

        <div className="work-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                layout
                key={item.id}
                className="work-card glass-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <div className="work-card-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <button className="play-btn pulse" aria-label={`Play ${item.title}`}><FiPlay /></button>
                </div>
                <div className="work-card-body">
                  <h4>{item.title}</h4>
                  <span>{item.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="work-more">
          <a href="#contact" className="btn btn-outline">View More Work</a>
        </div>
      </div>
    </section>
  );
}
