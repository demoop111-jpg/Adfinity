import { motion } from 'framer-motion';
import { FiPlay } from 'react-icons/fi';
import { heroCards } from '../data/workData';

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: 0.5 + i * 0.12, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } }),
};

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-left">
          <motion.span className="eyebrow" custom={0} variants={fadeUp} initial="hidden" animate="show">
            AI-POWERED AD CREATIVES
          </motion.span>

          <motion.h1 className="hero-title" custom={1} variants={fadeUp} initial="hidden" animate="show">
            We Create Ads<br />
            That <span className="glow-text">Stop Scrolls</span><br />
            &amp; <span className="glow-text">Build Trust</span>.
          </motion.h1>

          <motion.p className="hero-desc" custom={2} variants={fadeUp} initial="hidden" animate="show">
            UGC Ads, Hyper Motion Commercials &amp; Cinematic Brand Films engineered with AI and crafted for modern brands.
          </motion.p>

          <motion.div className="hero-btns" custom={3} variants={fadeUp} initial="hidden" animate="show">
            <a href="#work" className="btn btn-outline">View Our Work</a>
            <a href="#contact" className="btn btn-primary">Get Free Quote</a>
          </motion.div>

          <motion.div className="hero-trusted" custom={4} variants={fadeUp} initial="hidden" animate="show">
            <span className="hero-trusted-label">TRUSTED BY GROWING BRANDS</span>
            <div className="hero-trusted-row">
              <span>GOPAL</span><span>DESI GHANI</span><span>VELORA</span><span>BEAUTÉ LAB</span>
            </div>
          </motion.div>
        </div>

        <div className="hero-right">
          {heroCards.map((card, i) => (
            <motion.div
              key={card.id}
              className={`hero-card hero-card-${i + 1} float`}
              initial={{ opacity: 0, scale: 0.85, x: 60 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              <img src={card.image} alt={card.title} loading="lazy" />
              <div className="hero-card-overlay" />
              <span className="hero-card-tag">{card.category}</span>
              <button className="play-btn pulse" aria-label={`Play ${card.title}`}><FiPlay /></button>
              <h4 className="hero-card-title">{card.title}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
