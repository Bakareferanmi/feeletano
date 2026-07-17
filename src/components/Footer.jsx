import React, { useState } from "react";
import { Instagram, Facebook } from "lucide-react";
import WhatsAppIcon from "../icons/WhatsAppIcon.jsx";
import { WHATSAPP_LINK } from "../data.js";
import logo from "../assets/logo.png";
import PrivacyPolicy from "./PrivacyPolicy.jsx";
import RefundPolicy from "./RefundPolicy.jsx";

export default function Footer() {
  const [showPolicy, setShowPolicy] = useState(false);
  const [showRefund, setShowRefund] = useState(false);

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img src={logo} alt="Feeletano logo" className="footer-logo" />
          <p>Fresh From The Ocean</p>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <a href="#catch">Our Catch</a>
          <a href="#process">How It Works</a>
          <a href="#why">Why Us</a>
          <a href="#reviews">Reviews</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          {/* EDIT ME: real contact details */}
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">WhatsApp Order</a>
          <a href="tel:+2348000000000">+234 800 000 0000</a>
          <a href="mailto:hello@feeletano.com">hello@feeletano.com</a>
        </div>

        <div className="footer-col">
          <h4>Legal</h4>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => setShowPolicy(true)}
          >
            Privacy Policy
          </button>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => setShowRefund(true)}
          >
            Refund Policy
          </button>
        </div>

        <div className="footer-col">
          <h4>Follow</h4>
          <div className="footer-socials">
            <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsAppIcon size={18} /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          &copy; {new Date().getFullYear()} Feeletano. All rights reserved.
          <br />
          Built with &hearts;&#65039; by BeepeeLabs
        </div>
      </div>

      {showPolicy && <PrivacyPolicy onClose={() => setShowPolicy(false)} />}
      {showRefund && <RefundPolicy onClose={() => setShowRefund(false)} />}
    </footer>
  );
}
