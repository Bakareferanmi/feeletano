import React from "react";
import Reveal from "./Reveal.jsx";
import { TESTIMONIALS } from "../data.js";

export default function Testimonials() {
  return (
    <section id="reviews" className="section section-tint">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow eyebrow-dark">Customer Love</span>
          <h2>What Lagos is saying</h2>
        </Reveal>

        <div className="review-grid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 100} className="review-card">
              <p className="review-quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="review-author">
                <span className="author-name">{t.name}</span>
                <span className="author-role">{t.role}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
