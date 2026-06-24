import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

export default function CTA() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <motion.div
          className="cta-box"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <h2>Ready To Create Ads That Stand Out?</h2>
          <p>
            Let's build ad creatives that grab attention, build trust and drive
            results for your brand.
          </p>
          <div className="cta-btns">
            <a
              href="mailto:adfinity.ai.ads@gmail.com"
              className="btn btn-outline"
            >
              <FiMail /> Get Free Quote
            </a>
            <a
              href="https://wa.me/918156008800"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <FaWhatsapp /> Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
