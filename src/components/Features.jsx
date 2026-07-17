import React from "react";
import Reveal from "./Reveal.jsx";
import { FEATURES } from "../data.js";

export default function Features() {
  return (
    <section id="why" className="section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow eyebrow-dark">Why Feeletano</span>
          <h2>Fresh isn&rsquo;t a promise. It&rsquo;s how we work.</h2>
        </Reveal>

        <div className="feature-grid">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal key={f.title} delay={i * 90} className="feature-card">
                <div className="feature-icon">
                  <Icon size={22} strokeWidth={1.75} />
                </div>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
