"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Checkout from "./checkout";
import { Header, Footer } from "./frame";
import config from "../public/data/site-config.json";
const { product } = config;
const Add = createContext(null);
const key = "inj-calcium-booster-cart";
const itemsFor = (qty) => (qty ? [{ id: product.id, qty }] : []);
export function Buy({ featured = false }) {
  const { add, buy, qty, viewCart } = useContext(Add),
    [count, set] = useState(1);
  return (
    <div className={featured ? "shop-actions" : "buy-row"}>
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
      {featured && (
        <button className="buy-direct" onClick={() => buy(count)}>
          Buy Now
        </button>
      )}
      <button
        className={featured ? "add-pack" : "btn btn-primary"}
        onClick={() => {
          add(count);
          set(1);
        }}
      >
        Add to Cart
      </button>
      {featured && (
        <div className="purchase-summary">
          <span aria-live="polite">
            {count} {count === 1 ? "pack" : "packs"} &middot; Total &#8377;
            {(count * product.price).toLocaleString("en-IN")}
          </span>
          {qty > 0 && <button onClick={viewCart}>View cart ({qty})</button>}
        </div>
      )}
      {!featured && count > 1 && (
        <strong>₹{count * product.price} total</strong>
      )}
    </div>
  );
}
export default function Store({ children }) {
  const campaign = usePathname() === "/";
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
    [open, setOpen] = useState(false),
    [direct, setDirect] = useState(null);
  function closeDrawer() {
    setOpen(false);
    setDirect(null);
  }
  useEffect(() => {
    const restore = requestAnimationFrame(() => {
      try {
        const n = JSON.parse(localStorage.getItem(key) || "[]").find(
          (x) => x.id === product.id,
        )?.qty;
        if (Number.isSafeInteger(n) && n > 0) setQty(n);
      } catch {}
      setOpen(new URLSearchParams(location.search).has("cart"));
    });
    const close = (e) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", close);
    return () => {
      cancelAnimationFrame(restore);
      window.removeEventListener("keydown", close);
    };
  }, []);
  function change(n) {
    setQty(n);

    try {
      localStorage.setItem(key, JSON.stringify(itemsFor(n)));
    } catch {}
  }
  return (
    <Add.Provider
      value={{
        qty,
        viewCart: () => setOpen(true),
        add(count) {
          change(qty + count);
          setOpen(true);
          document.dispatchEvent(new Event("inj:add"));
        },
        buy(count) {
          setDirect(count);
          setOpen(true);
          document.dispatchEvent(new Event("inj:checkout"));
        },
      }}
    >
      {!campaign && <Header qty={qty} setOpen={setOpen} />}
      {children}
      {!campaign && <Footer />}
      {open && (
        <>
          <div className="cart-backdrop is-open" onClick={closeDrawer} />
          <aside
            className="cart-drawer is-open"
            aria-label={direct === null ? "Shopping cart" : "Checkout"}
            data-lenis-prevent=""
          >
            <div className="cart-drawer-header">
              <h2>{direct === null ? "Your Cart" : "Checkout"}</h2>
              <button
                autoFocus

                className="cart-close-btn"
                aria-label="Close cart"
                onClick={closeDrawer}
              >
                ×
              </button>
            </div>
            <div className="cart-drawer-body">
              <Checkout
                direct={direct !== null}
                qty={direct ?? qty}
                change={direct === null ? change : setDirect}
                close={closeDrawer}
              />
            </div>
          </aside>
        </>
      )}
    </Add.Provider>
  );
}
