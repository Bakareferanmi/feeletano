import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { FAQS } from "../data.js";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="section section-tint">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow eyebrow-dark">FAQ</span>
          <h2>Questions, answered</h2>
        </Reveal>

        <div className="faq-list">
          {FAQS.map((f, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={f.q} delay={i * 60} className="faq-item">
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span>{f.q}</span>
                  <ChevronDown
                    size={18}
                    className={`faq-chevron ${isOpen ? "faq-chevron-open" : ""}`}
                  />
                </button>
                {isOpen && <p className="faq-answer">{f.a}</p>}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
