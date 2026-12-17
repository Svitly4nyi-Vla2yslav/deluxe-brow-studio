import React from "react";
import { ArrowUpRight } from "lucide-react";
import "./developer-credit.css";

// Reusable footer signature for VS Web Studio projects.
export default function DeveloperCredit() {
  return (
    <div className="developer-credit">
      <a
        className="developer-credit__link"
        href="https://vs-web-studio.de/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Website erstellt von VS Web Studio"
      >
        <img
          className="developer-credit__logo"
          src="/images/vs-web-studio-logo.png"
          alt=""
          width="48"
          height="48"
          loading="lazy"
          decoding="async"
        />
        <span className="developer-credit__text">
          <span className="developer-credit__label">Website erstellt von</span>
          <strong>VS Web Studio</strong>
        </span>
        <ArrowUpRight size={16} className="developer-credit__arrow" aria-hidden="true" />
      </a>
    </div>
  );
}
