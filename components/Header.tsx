"use client";
import { useState } from "react";
import { whatsappLink } from "@/lib/site";

const links = [
  { href: "#collections", label: "Collections" },
  { href: "#gallery", label: "Gallery" },
  { href: "#about", label: "About" },
  { href: "#visit", label: "Visit Us" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#top" className="logo" aria-label="Flora Jewels home">
          <span className="logo__name">Flora</span>
          <span className="logo__sub">Jewels · Indore</span>
        </a>
        <nav className={`nav ${open ? "nav--open" : ""}`} aria-label="Main navigation">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn--wa header__cta" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          Order on WhatsApp
        </a>
        <button
          className={`burger ${open ? "burger--open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
