import { motion } from "framer-motion";
import { FiPlay } from "react-icons/fi";
import { heroCards } from "../data/workData";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.5 + i * 0.12,
      duration: 0.7,
      ease: [0.2, 0.8, 0.2, 1],
    },
  }),
};

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-left">
          <motion.span
            className="eyebrow"
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            AI-POWERED AD CREATIVES
          </motion.span>

          <motion.h1
            className="hero-title"
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            We Create <span className="glow-text">Ads</span>
            <br />
            That <span>Stop Scrolls</span>
            <br />
            &amp; <span className="glow-text">Build Trust</span>.
          </motion.h1>

          <motion.p
            className="hero-desc"
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            UGC Ads, Hyper Motion Commercials &amp; Cinematic Brand Films
            engineered with AI and crafted for modern brands.
          </motion.p>

          <motion.div
            className="hero-btns"
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            <a href="#work" className="btn btn-outline">
              View Our Work
            </a>
            <a href="#contact" className="btn btn-primary">
              Get Free Quote
            </a>
          </motion.div>

          <motion.div
            className="hero-trusted"
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            <span className="hero-trusted-label">
              TRUSTED BY GROWING BRANDS
            </span>
            <div className="hero-trusted-row">
              <span>GOPAL</span>
              <span>DESI GHANI</span>
              <span>VELORA</span>
              <span>BEAUTÉ LAB</span>
            </div>
          </motion.div>
        </div>

        <div className="hero-right hero-video-showcase">
          <div className="hero-showcase-glow hero-showcase-glow-top" />
          <div className="hero-showcase-glow hero-showcase-glow-bottom" />

          {heroCards.slice(1, 5).map((card, i) => (
            <motion.div
              key={card.id}
              className={`hero-mini-card hero-mini-card-${i + 1} float`}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 0.35 + i * 0.12,
                duration: 0.75,
                ease: [0.2, 0.8, 0.2, 1],
              }}
              whileHover={{ y: -8, scale: 1.04 }}
            >
              <img src={card.image} alt={card.title} loading="lazy" />
              <div className="hero-mini-overlay" />
            </motion.div>
          ))}

          <motion.div
            className="hero-phone-card float"
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              delay: 0.25,
              duration: 0.85,
              ease: [0.2, 0.8, 0.2, 1],
            }}
            whileHover={{ y: -10, scale: 1.02 }}
          >
            <img src={heroCards[0].image} alt={heroCards[0].title} loading="lazy" />
            <div className="hero-phone-overlay" />
            <button
              className="hero-phone-play pulse"
              aria-label={`Play ${heroCards[0].title}`}
            >
              <FiPlay />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
