import React from "react";
import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "../icons/WhatsAppIcon.jsx";
import { WHATSAPP_LINK } from "../data.js";
import heroFish from "../assets/hero-fish.jpg";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-bubbles" aria-hidden="true">
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} className={`bubble bubble-${i}`} />
        ))}
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">Wild-Caught · Ice-Fresh · Delivered Today</span>
          <h1>
            Straight from the ocean
            <br />
            to your table.
          </h1>
          <p className="hero-sub">
            Feeletano brings you the freshest catch of the day, cleaned, iced
            and rushed to your door across Lagos, with the cold chain never
            broken. {/* EDIT ME: confirm delivery coverage area */}
          </p>

          <div className="hero-actions">
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="btn btn-primary">
              <WhatsAppIcon size={18} />
              Order Today&rsquo;s Catch
            </a>
            <a href="#catch" className="btn btn-ghost">
              See What&rsquo;s Fresh
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">100%</span>
              <span className="stat-label">Wild-caught</span>
            </div>
            <div className="stat">
              <span className="stat-num">0&deg;C</span>
              <span className="stat-label">Cold chain</span>
            </div>
            <div className="stat">
              <span className="stat-num">Same-day</span>
              <span className="stat-label">Local delivery</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <img src={heroFish} alt="Fresh salmon steak, ready to cook" className="hero-photo" />
        </div>
      </div>
    </section>
  );
}
