"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
const links = [
  ["product", "Product"],
  ["customers", "Who it’s for"],
  ["divisions", "Divisions"],
  ["about", "Our story"],
  ["contact", "Contact"],
];
function Logo({ onClick }) {
  return (
    <Link className="mark" onClick={onClick} href="/">
      <img
        src="/assets/logo.webp"
        width="102"
        height="68"
        alt="INJ Exports home"
      />
    </Link>
  );
}
export function Header({ qty, setOpen }) {
  const [menu, toggle] = useState(false);
  const path = usePathname();
  const nav = links.map(([id, title]) => (
    <Link
      key={id}
      href={"/" + id}
      aria-current={path === "/" + id ? "page" : undefined}
      onClick={() => toggle(false)}
    >
      {title}
    </Link>
  ));
  return (
    <>
      <Link className="delivery-note" onClick={() => toggle(false)} href="/contact">
        Delivery across Tiruvannamalai district <span>View coverage ↗</span>
      </Link>
      <header className="mast">
        <div className="wrap row">
          <Logo onClick={() => toggle(false)} />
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
export function Footer() {
  return (
    <footer>
      <div className="wrap row">
        <Logo />
        <small>© {new Date().getFullYear()} INJ EXPORTS</small>
        <Link href="/nutrition">Nutrition</Link>
        <Link href="/faq">FAQ</Link>
        <Link href="/gallery">Gallery</Link>
        <Link href="/customer-login">Customer Login</Link>
        <Link href="/admin-login">Admin Login</Link>
      </div>
    </footer>
  );
}
