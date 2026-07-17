import React from "react";
import { Clock, ShieldCheck, MapPin } from "lucide-react";
import Reveal from "./Reveal.jsx";

export default function TrustBar() {
  return (
    <section className="trust-bar">
      <div className="container trust-inner">
        <Reveal className="trust-item">
          <span className="trust-icon"><Clock size={18} strokeWidth={1.75} /></span>
          <span>Ordered before noon, delivered same day</span>
        </Reveal>
        <Reveal className="trust-item" delay={80}>
          <span className="trust-icon"><ShieldCheck size={18} strokeWidth={1.75} /></span>
          <span>Freshness guaranteed or replaced</span>
        </Reveal>
        <Reveal className="trust-item" delay={160}>
          <span className="trust-icon"><MapPin size={18} strokeWidth={1.75} /></span>
          <span>Serving homes &amp; restaurants across Lagos</span>
        </Reveal>
      </div>
    </section>
  );
}
