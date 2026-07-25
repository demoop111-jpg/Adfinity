import "./App.css";
import useLenis from "./hooks/useLenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedWork from "./components/FeaturedWork";
import Services from "./components/Services";
import WhyAI from "./components/WhyAI";
import Process from "./components/Process";
import Founder from "./components/Founder";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import { FaWhatsapp } from "react-icons/fa";
import { useEffect } from "react";

export default function App() {
  useLenis();

  // useEffect(() => {
  //   const disableRightClick = (event) => {
  //     event.preventDefault();
  //   };

  //   const disableInspectShortcuts = (event) => {
  //     const key = event.key.toUpperCase();

  //     const blocked =
  //       event.key === "F12" ||
  //       (event.ctrlKey && event.shiftKey && ["I", "J", "C"].includes(key)) ||
  //       (event.metaKey && event.altKey && ["I", "J", "C"].includes(key)) ||
  //       ((event.ctrlKey || event.metaKey) && key === "U");

  //     if (blocked) {
  //       event.preventDefault();
  //       event.stopPropagation();
  //     }
  //   };

  //   document.addEventListener("contextmenu", disableRightClick);
  //   document.addEventListener("keydown", disableInspectShortcuts);

  //   return () => {
  //     document.removeEventListener("contextmenu", disableRightClick);
  //     document.removeEventListener("keydown", disableInspectShortcuts);
  //   };
  // }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedWork />
        <Services />
        <WhyAI />
        <Process />
        <Founder />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <a
        className="whatsapp-float"
        href="https://wa.me/918156008800"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Adfinity AI on WhatsApp"
        title="Chat on WhatsApp"
      >
        <FaWhatsapp aria-hidden="true" />
      </a>
    </>
  );
}
