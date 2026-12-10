import type { ReactElement } from "react";

export function InstagramIcon(): ReactElement {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PaymentBadges(): ReactElement {
  return (
    <ul className="payment-badges" aria-label="Accepted payment methods">
      <li>
        <svg viewBox="0 0 38 24" width="38" height="24" role="img" aria-label="Carte Bancaire">
          <rect width="38" height="24" rx="3" fill="#ffffff" stroke="#d9ceb6" />
          <rect x="3" y="4" width="32" height="16" rx="2" fill="#1b4f8c" />
          <text
            x="19"
            y="15.6"
            textAnchor="middle"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="9"
            fontWeight="700"
            fill="#ffffff"
          >
            CB
          </text>
        </svg>
      </li>
      <li>
        <svg viewBox="0 0 38 24" width="38" height="24" role="img" aria-label="Visa">
          <rect width="38" height="24" rx="3" fill="#ffffff" stroke="#d9ceb6" />
          <text
            x="19"
            y="16"
            textAnchor="middle"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="10"
            fontStyle="italic"
            fontWeight="800"
            fill="#1a1f71"
          >
            VISA
          </text>
        </svg>
      </li>
      <li>
        <svg viewBox="0 0 38 24" width="38" height="24" role="img" aria-label="Mastercard">
          <rect width="38" height="24" rx="3" fill="#ffffff" stroke="#d9ceb6" />
          <circle cx="15.5" cy="12" r="6.5" fill="#eb001b" />
          <circle cx="22.5" cy="12" r="6.5" fill="#f79e1b" />
          <path d="M19 6.5a6.5 6.5 0 0 1 0 11 6.5 6.5 0 0 1 0-11z" fill="#ff5f00" />
        </svg>
      </li>
    </ul>
  );
}
