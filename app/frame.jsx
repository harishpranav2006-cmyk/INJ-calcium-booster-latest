"use client";
import { useState } from "react";
const links = [
  ["product", "Product"],
  ["customers", "Who it’s for"],
  ["divisions", "Divisions"],
  ["about", "Our story"],
  ["contact", "Contact"],
];
function Logo() {
  return (
    <a className="mark" href="/#home">
      <img
        src="/assets/logo.webp"
        width="102"
        height="68"
        alt="INJ Exports home"
      />
    </a>
  );
}
export function Header({ qty, setOpen }) {
  const [menu, toggle] = useState(false);
  const nav = links.map(([id, title]) => (
    <a key={id} href={"/#" + id} onClick={() => toggle(false)}>
      {title}
    </a>
  ));
  return (
    <>
      <a className="delivery-note" href="/#contact">
        Delivery across Tiruvannamalai district <span>View coverage ↗</span>
      </a>
      <header className="mast">
        <div className="wrap row">
          <Logo />
          <nav>{nav}</nav>
          <div className="actions">
            <button
              className="bag"
              onClick={() => {
                toggle(false);
                setOpen(true);
              }}
              aria-label={"Open cart, " + qty + " items"}
            >
              <svg
                width="19"
                height="21"
                viewBox="0 0 22 24"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.7"
              >
                <path d="M3 7h16l1.5 15h-19zM7 10V5a4 4 0 0 1 8 0v5" />
              </svg>
              Cart <b>{qty}</b>
            </button>
            <button
              className="mobile-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={menu}
              onClick={() => toggle(!menu)}
            >
              {menu ? "×" : "☰"}
            </button>
          </div>
        </div>
        {menu && <nav className="mobile-drawer is-open">{nav}</nav>}
      </header>
    </>
  );
}
const supportEmail = "academykingspark@gmail.com";
export function SupportEmail({ children }) {
  return <a href={`mailto:${supportEmail}`}>{children ?? supportEmail}</a>;
}
export function Footer() {
  return (
    <footer>
      <div className="wrap row">
        <Logo />
        <small>© {new Date().getFullYear()} INJ EXPORTS</small>
        <SupportEmail>Email us</SupportEmail>
        <a href="/#faq">FAQ</a>
        <a href="/#gallery">Gallery</a>
        <a href="/customer-login">Customer Login</a>
        <a href="/admin-login">Admin Login</a>
      </div>
    </footer>
  );
}
