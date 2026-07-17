import React from "react";
import Reveal from "./Reveal.jsx";
import { CATCH_CATEGORIES } from "../data.js";

export default function CatchGrid() {
  return (
    <section id="catch" className="section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow eyebrow-dark">Today&rsquo;s Catch</span>
          <h2>Pick your fresh from the sea</h2>
          <p className="section-sub">
            Every category below is sourced daily. What you order is what
            came off the boat this morning.
          </p>
        </Reveal>

        <div className="catch-grid">
          {CATCH_CATEGORIES.map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal key={c.title} delay={i * 90}>
                <div className="catch-card">
                  <div className="catch-icon">
                    <Icon size={26} strokeWidth={1.75} />
                  </div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
