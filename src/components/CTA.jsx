import React from "react";
import { Phone } from "lucide-react";
import WhatsAppIcon from "../icons/WhatsAppIcon.jsx";
import Reveal from "./Reveal.jsx";
import { WHATSAPP_LINK } from "../data.js";

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <Reveal>
          <div className="cta-spacer" aria-hidden="true"></div>
          <div className="cta-actions">
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">
              <WhatsAppIcon size={20} />
              Chat &amp; Order on WhatsApp
            </a>
            {/* EDIT ME: real phone number */}
            <a href="tel:+2348000000000" className="btn btn-outline btn-lg">
              <Phone size={18} />
              Call to Order
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
