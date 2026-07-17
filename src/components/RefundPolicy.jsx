import React from "react";
import { X } from "lucide-react";

export default function RefundPolicy({ onClose }) {
  return (
    <div className="policy-overlay" onClick={onClose}>
      <div className="policy-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="policy-close"
          aria-label="Close"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <h2>Refund Policy</h2>
        <p className="policy-updated">Last updated: {new Date().getFullYear()}</p>

        <div className="policy-body">
          <h3>Our freshness guarantee</h3>
          <p>
            Because we sell perishable food, we don't offer general
            "change of mind" refunds. What we do guarantee is quality: if
            what arrives isn't fresh, isn't what you ordered, or arrives
            damaged, we'll make it right.
          </p>

          <h3>What qualifies</h3>
          <p>
            Contact us if your order arrives spoiled, short in quantity,
            the wrong item, or damaged in transit. Let us know as soon as
            you receive it, ideally with a photo, so we can look into it
            quickly.
          </p>

          <h3>How it's resolved</h3>
          <p>
            Depending on the issue, we'll offer a free replacement on your
            next order or a refund for the affected item. We aim to sort
            this out within 24 hours of you reaching out.
          </p>

          <h3>Timeframe</h3>
          <p>
            Please report any issue within 24 hours of delivery. Because
            fish and seafood are perishable, we can't action complaints
            raised after this window.
          </p>

          <h3>Order cancellations</h3>
          <p>
            Orders can be cancelled free of charge before they're
            dispatched. Once your order is out for delivery, it can no
            longer be cancelled.
          </p>

          <h3>Contact us</h3>
          <p>
            To report an issue or request a refund, message us on WhatsApp
            or email hello@feeletano.com with your order details.
          </p>
        </div>
      </div>
    </div>
  );
}
