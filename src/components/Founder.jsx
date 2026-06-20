import { motion } from 'framer-motion';
import { FiInstagram } from 'react-icons/fi';
import Logo from './Logo';

export default function Founder() {
  return (
    <section className="section">
      <div className="container founder-grid">
        <motion.div
          className="founder-image-wrap"
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9 }}
        >
          <img
            src="https://images.unsplash.com/photo-1593642634367-d91a135587b5?q=80&w=900&auto=format&fit=crop"
            alt="Shikhar Vithlani, founder of Adfinity AI"
          />
          <div className="founder-logo-overlay"><Logo size="sm" /></div>
        </motion.div>

        <motion.div
          className="founder-content"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">FOUNDER</span>
          <h2>Built By A Creator,<br />For Creators &amp; Brands.</h2>
          <p>
            Hi, I'm Shikhar Vithlani, founder of Adfinity AI. I started this agency to help brands get premium,
            attention-grabbing ad creatives without the cost and delays of traditional production.
          </p>
          <p>
            Using the latest AI tools combined with strong storytelling and brand strategy, I help D2C, beauty,
            fashion, and FMCG brands create ads that build trust and convert.
          </p>

          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="founder-cta glass-card"
            whileHover={{ y: -4, boxShadow: '0 0 32px rgba(53,162,255,0.4)' }}
          >
            <FiInstagram size={22} />
            <div>
              <strong>Building Adfinity AI in public</strong>
              <span>Follow the journey on Instagram</span>
            </div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
