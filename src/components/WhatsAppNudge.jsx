import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import WhatsAppIcon from "../icons/WhatsAppIcon.jsx";
import { WHATSAPP_LINK } from "../data.js";

export default function WhatsAppNudge() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  if (dismissed) return null;

  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noreferrer"
      className={`wa-nudge ${visible ? "wa-nudge-visible" : ""}`}
    >
      <span className="wa-nudge-icon">
        <WhatsAppIcon size={22} />
      </span>
      <span className="wa-nudge-text">
        Need help choosing? Chat with us
      </span>
      <button
        type="button"
        className="wa-nudge-close"
        aria-label="Dismiss"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setDismissed(true);
        }}
      >
        <X size={14} />
      </button>
    </a>
  );
}
