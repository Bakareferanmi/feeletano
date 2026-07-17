import React from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import TrustBar from "./components/TrustBar.jsx";
import CatchGrid from "./components/CatchGrid.jsx";
import Gallery from "./components/Gallery.jsx";
import Process from "./components/Process.jsx";
import Features from "./components/Features.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Blog from "./components/Blog.jsx";
import FAQ from "./components/FAQ.jsx";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppNudge from "./components/WhatsAppNudge.jsx";

export default function App() {
  return (
    <div className="ft-root">
      <Navbar />
      <Hero />
      <TrustBar />
      <CatchGrid />
      <Gallery />
      <Process />
      <Features />
      <Testimonials />
      <Blog />
      <FAQ />
      <CTA />
      <Footer />
      <WhatsAppNudge />
    </div>
  );
}
