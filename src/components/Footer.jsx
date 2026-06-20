import { FiInstagram, FiMail } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import Logo from './Logo';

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
          <a href="https://instagram.com" target="_blank" rel="noreferrer"><FiInstagram /> Instagram</a>
          <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer"><FaWhatsapp /> WhatsApp</a>
          <a href="mailto:adfinityai.ads@gmail.com"><FiMail /> Email</a>
        </div>

        <div className="footer-col">
          <h5>Contact</h5>
          <a href="mailto:adfinityai.ads@gmail.com">adfinityai.ads@gmail.com</a>
          <a href="https://wa.me/919876543210">+91 98765 43210</a>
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
