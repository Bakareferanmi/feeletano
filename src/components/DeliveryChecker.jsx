import React, { useState } from "react";
import { MapPin, CheckCircle2, XCircle } from "lucide-react";
import WhatsAppIcon from "../icons/WhatsAppIcon.jsx";
import Reveal from "./Reveal.jsx";
import { SERVED_AREAS, WHATSAPP_LINK } from "../data.js";

export default function DeliveryChecker() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null); // null | "yes" | "no"

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return;
    const match = SERVED_AREAS.some(
      (area) =>
        area.toLowerCase().includes(trimmed) ||
        trimmed.includes(area.toLowerCase())
    );
    setResult(match ? "yes" : "no");
  };

  return (
    <section className="section delivery-section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow eyebrow-dark">Delivery Check</span>
          <h2>Do we deliver to you?</h2>
          <p className="section-sub">
            Type your area below to check instantly.
          </p>
        </Reveal>

        <Reveal className="delivery-box">
          <form className="delivery-form" onSubmit={handleSubmit}>
            <div className="delivery-input-wrap">
              <MapPin size={18} className="delivery-input-icon" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setResult(null);
                }}
                placeholder="e.g. Lekki, Ikeja, Yaba..."
                className="delivery-input"
                aria-label="Your area"
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Check availability
            </button>
          </form>

          {result === "yes" && (
            <div className="delivery-result delivery-result-yes">
              <CheckCircle2 size={20} />
              <span>Good news, we deliver there. Order away!</span>
            </div>
          )}
          {result === "no" && (
            <div className="delivery-result delivery-result-no">
              <XCircle size={20} />
              <span>
                We're not confirmed in that area yet, but message us on
                WhatsApp and we'll try to sort you out.
              </span>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-dark delivery-whatsapp-btn"
              >
                <WhatsAppIcon size={16} />
                Ask on WhatsApp
              </a>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
