"use client";
import { createContext, useContext, useState, useEffect } from "react";
import Checkout from "./checkout";
import { Header, Footer } from "./frame";
import config from "../public/data/site-config.json";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const { product } = config;
const Add = createContext(null);
const key = "inj-calcium-booster-cart";
const itemsFor = (qty) => (qty ? [{ id: product.id, qty }] : []);
export function Buy() {
  const add = useContext(Add),
    [count, set] = useState(1);
  return (
    <div className="buy-row">
      <div className="counter">
        <button
          disabled={count === 1}
          aria-label="Fewer packs"
          onClick={() => set(count - 1)}
        >
          −
        </button>
        <output>{count}</output>
        <button aria-label="More packs" onClick={() => set(count + 1)}>
          +
        </button>
      </div>
      <button
        className="btn btn-primary"
        onClick={() => {
          add(count);
          set(1);
        }}
      >
        Add to Cart
      </button>
      {count > 1 && <strong>₹{count * product.price} total</strong>}
    </div>
  );
}
export function Motion() {
  useEffect(() => {
    const video = document.querySelector("video");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video?.pause();
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ autoRaf: true, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(video, { scale: 1.06, duration: 1.6 })
        .from(
          ".intro small, .intro h1 span, .intro p, .intro .actions",
          { y: 12, opacity: 0, stagger: 0.13, duration: 0.85 },
          0,
        );
      document
        .querySelectorAll(".band:not(.order-panel) h2,.divisions article,blockquote")
        .forEach((el) => {
          gsap.from(el, {
            y: 10,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 96%", once: true },
          });
        });
    });
    return () => {
      ctx.revert();
      lenis.destroy();
    };
  }, []);
  return null;
}
export default function Store({ children }) {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function lift(event) {
      if (event.pointerType !== "touch" || reduced.matches) return;
      const control = event.target.closest(
        ".btn, .bag, .chapters button, .view-list button, .places button",
      );
      if (!control || control.disabled) return;
      control.animate(
        [{ translate: "0 0" }, { translate: "0 -4px" }, { translate: "0 0" }],
        { duration: 320, easing: "ease-out" },
      );
    }
    document.addEventListener("pointerdown", lift, { passive: true });
    return () => document.removeEventListener("pointerdown", lift);
  }, []);
  const [qty, setQty] = useState(0),
    [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      const n = JSON.parse(localStorage.getItem(key) || "[]").find(
        (x) => x.id === product.id,
      )?.qty;
      if (Number.isSafeInteger(n) && n > 0) setQty(n);
    } catch {}
    setOpen(new URLSearchParams(location.search).has("cart"));
    const close = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  function change(n) {
    setQty(n);

    try {
      localStorage.setItem(key, JSON.stringify(itemsFor(n)));
    } catch {}
  }
  return (
    <Add.Provider
      value={(count) => {
        change(qty + count);
        setOpen(true);
      }}
    >
      <Header qty={qty} setOpen={setOpen} />
      {children}
      <Footer />
      {open && (
        <>
          <div
            className="cart-backdrop is-open"
            onClick={() => setOpen(false)}
          />
          <aside
            className="cart-drawer is-open"
            aria-label="Shopping cart"
            data-lenis-prevent=""
          >
            <div className="cart-drawer-header">
              <h2>Your Cart</h2>
              <button
                autoFocus
                className="cart-close-btn"
                aria-label="Close cart"
                onClick={() => setOpen(false)}
              >
                ×
              </button>
            </div>
            <div className="cart-drawer-body">
              <Checkout
                qty={qty}
                change={change}
                close={() => setOpen(false)}
              />
            </div>
          </aside>
        </>
      )}
    </Add.Provider>
  );
}
