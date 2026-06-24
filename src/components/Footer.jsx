import { FiInstagram, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo size="sm" />
          <p>AI-First Ad Creative Specialist</p>
        </div>

        <div className="footer-col">
          <h5>Quick Links</h5>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
          <a href="#process">Process</a>
          <a href="#reviews">Testimonials</a>
        </div>

        <div className="footer-col">
          <h5>Connect</h5>
          <a
            href="https://www.instagram.com/adfinity.ai"
            target="_blank"
            rel="noreferrer"
          >
            <FiInstagram /> Instagram
          </a>
          <a href="https://wa.me/918156008800" target="_blank" rel="noreferrer">
            <FaWhatsapp /> WhatsApp
          </a>
          <a href="mailto:adfinity.ai.ads@gmail.com">
            <FiMail /> Email
          </a>
        </div>

        <div className="footer-col">
          <h5>Contact</h5>
          <a href="mailto:adfinity.ai.ads@gmail.com">
            adfinity.ai.ads@gmail.com
          </a>
          <a href="https://wa.me/918156008800">+91 81560 08800</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Adfinity AI. All Rights Reserved.</span>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}
