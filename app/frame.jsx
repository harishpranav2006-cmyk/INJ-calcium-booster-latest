"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteLinks } from "./navigation";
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
  const nav = siteLinks.map(([href, title]) => (
    <Link
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
      onClick={() => toggle(false)}
    >
      {title}
    </Link>
  ));
  return (
    <>
      <Link
        id="top"
        className="delivery-note"
        onClick={() => toggle(false)}
        href="/contact"
      >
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
export function Footer({ whatsapp = "" }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-banner">
          <svg
            className="footer-lines"
            viewBox="0 0 800 180"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {Array.from({ length: 22 }, (_, i) => (
              <path
                key={i}
                d={`M0 ${220 - i * 4} C250 ${-140 + i * 11} 450 ${360 - i * 15} 800 ${-90 + i * 8}`}
              />
            ))}
          </svg>
          <div>
            <div className="footer-label">INJ Exports</div>
            <h2>Contact Us</h2>
          </div>
          <Link className="footer-cta" href="/contact">
            Contact Us <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="footer-links">
          <div className="footer-identity">
            <Link href="/" className="footer-signature">
              <img src="/assets/logo.webp" width="72" height="52" alt="" />
              INJ Exports
            </Link>
            <div className="footer-location">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.8" />
              </svg>
              <address>
                1st Floor, Guna Topview Complex,
                <br />
                M.C. Road, Sathiyamangalam Village &amp; Post,
                <br />
                Anaicut Block, Vellore, Tamil Nadu 632114
              </address>
            </div>
          </div>
          <nav aria-label="Product links">
            <strong>Product</strong>
            <Link href="/product">Calcium Booster</Link>
            <Link href="/product#preparation">How to prepare</Link>
            <Link href="/nutrition">Nutrition facts</Link>
            <Link href="/customers">Why INJ</Link>
          </nav>
          <nav aria-label="Company links">
            <strong>Company</strong>
            <Link href="/about">Our story</Link>
            <Link href="/divisions">Divisions</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/faq">FAQs</Link>
          </nav>
          <div className="footer-help">
            <strong>Delivery &amp; support</strong>
            <div>Delivery across Tiruvannamalai district, Tamil Nadu.</div>
            <Link href="/contact">Contact us ↗</Link>
            {whatsapp && (
              <a href={"https://wa.me/" + whatsapp}>WhatsApp enquiry ↗</a>
            )}
          </div>
        </div>
        <div className="footer-end">
          <span>© {new Date().getUTCFullYear()} INJ Exports</span>
          <Link href="/customer-login">Customer login</Link>
          <Link href="/admin-login">Admin login</Link>
          <a href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
