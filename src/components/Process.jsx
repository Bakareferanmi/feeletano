import React from "react";
import Reveal from "./Reveal.jsx";
import { PROCESS_STEPS } from "../data.js";

export default function Process() {
  return (
    <section id="process" className="section section-dark">
      <div className="container">
        <Reveal className="section-head section-head-light">
          <span className="eyebrow eyebrow-light">How It Works</span>
          <h2>From the water to your kitchen in three steps</h2>
        </Reveal>

        <div className="process-grid">
          {PROCESS_STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 110} className="process-step">
              <span className="process-num">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              {i < PROCESS_STEPS.length - 1 && <span className="process-line" aria-hidden="true" />}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
