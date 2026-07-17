import React from "react";
import { X } from "lucide-react";

export default function PrivacyPolicy({ onClose }) {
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

        <h2>Privacy Policy</h2>
        <p className="policy-updated">Last updated: {new Date().getFullYear()}</p>

        <div className="policy-body">
          <h3>What we collect</h3>
          <p>
            When you place an order with Feeletano, we collect the
            information you give us directly, such as your name, phone
            number, delivery address, and order details. This is typically
            shared with us through WhatsApp or phone when you place an
            order.
          </p>

          <h3>How we use it</h3>
          <p>
            We use your information only to process and deliver your order,
            communicate with you about that order, and respond to any
            questions you send us. We do not sell, rent, or share your
            personal information with third parties for marketing purposes.
          </p>

          <h3>Payment information</h3>
          <p>
            Payments are handled directly through bank transfer or on
            delivery. We do not store your card or bank details on any
            website or server.
          </p>

          <h3>Data retention</h3>
          <p>
            We keep order and contact details only as long as needed to
            fulfil your order and handle any follow-up questions or
            complaints, after which they may be deleted.
          </p>

          <h3>Your rights</h3>
          <p>
            You can ask us at any time what information we hold about you,
            or request that we delete it, by reaching out through WhatsApp
            or the contact details in the footer.
          </p>

          <h3>Contact us</h3>
          <p>
            If you have any questions about this policy or how your
            information is handled, message us on WhatsApp or email{" "}
            hello@feeletano.com.
          </p>
        </div>
      </div>
    </div>
  );
}
