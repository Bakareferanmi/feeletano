import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import WhatsAppIcon from "../icons/WhatsAppIcon.jsx";
import { WHATSAPP_LINK } from "../data.js";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#top" className="brand">
          <img src={logo} alt="Feeletano logo" className="brand-logo" />
        </a>

        <nav className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
          <a href="#catch" onClick={() => setMenuOpen(false)}>Our Catch</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>How It Works</a>
          <a href="#why" onClick={() => setMenuOpen(false)}>Why Us</a>
          <a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a>
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="btn btn-primary nav-cta">
            <WhatsAppIcon size={16} />
            Order Now
          </a>
        </nav>

        <button
          className="nav-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
