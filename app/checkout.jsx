"use client";
import { useState, useRef } from "react";
import config from "../public/data/site-config.json";
export default function Checkout({ qty, change, close, direct = false }) {
  const [step, set] = useState(direct ? "address" : "cart"),
    [details, save] = useState({}),
    [error, warn] = useState(""),
    [receipt, confirm] = useState(null),
    [busy, wait] = useState(false);
  const token = useRef(null);
  const total = (qty * config.product.price).toLocaleString("en-IN");
  function review(e) {
    e.preventDefault();
    save(Object.fromEntries(new FormData(e.currentTarget)));
    token.current = crypto.randomUUID();
    warn("");
    set("review");
  }
  async function place() {
    if (busy) return;
    wait(true);
    try {
      const result = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...details, qty, token: token.current }),
      });
      const data = await result.json();
      if (!result.ok) {
        warn(data.message);
        return;
      }
      confirm(data);
      change(0);
    } catch {
      warn("Could not confirm the order. Please retry here.");
    } finally {
      wait(false);
    }
  }
  if (receipt)
    return (
      <div className="checkout" role="status">
        <h3>Order saved locally</h3>
        <p>
          Reference <strong>{receipt.reference}</strong>
        </p>
        <p>
          Subtotal ₹{receipt.subtotal}. No payment was taken. Delivery has not
          been scheduled.
        </p>
        <button className="btn btn-primary" onClick={close}>
          Continue shopping
        </button>
      </div>
    );
  if (!qty)
    return (
      <div className="checkout">
        <p>Your cart is empty.</p>
        <a href="/product" className="btn btn-primary" onClick={close}>
          View product
        </a>
      </div>
    );
  return (
    <div className="checkout">
      <div className="cart-item-row">
        <img alt="" src="/assets/product.png" />
        <div>
          <strong>{config.product.name}</strong>
          <p>250 g • ₹{config.product.price} per pack</p>
          {step === "cart" ? (
            <div className="cart-qty">
              <button
                aria-label="Decrease quantity"
                onClick={() => change(qty - 1)}
              >
                −
              </button>
              {qty}
              <button
                aria-label="Increase quantity"
                onClick={() => change(qty + 1)}
              >
                +
              </button>
              <button className="cart-remove" onClick={() => change(0)}>
                Remove
              </button>
            </div>
          ) : (
            <p>Quantity: {qty}</p>
          )}
        </div>
      </div>
      <div className="cart-total-line">
        Subtotal <strong>₹{total}</strong>
      </div>
      {step === "cart" ? (
        <button
          className="btn btn-primary"
          onClick={() => {
            set("address");
            document.dispatchEvent(new Event("inj:checkout"));
          }}
        >
          Continue to checkout
        </button>
      ) : step === "address" ? (
        <form onSubmit={review}>
          <h3>Delivery details</h3>
          <p>Tiruvannamalai district, Tamil Nadu</p>
          {["name", "phone", "address", "town", "pin"].map((field, i) => (
            <label key={field}>
              {
                [
                  "Full name",
                  "Mobile number",
                  "House number and street",
                  "Town or village",
                  "PIN code",
                ][i]
              }
              <input
                name={field}
                required
                autoComplete={
                  [
                    "name",
                    "tel",
                    "street-address",
                    "address-level2",
                    "postal-code",
                  ][i]
                }
                defaultValue={details[field]}
                inputMode={i === 1 || i === 4 ? "numeric" : "text"}
                pattern={
                  i === 1
                    ? "[6-9][0-9]{9}"
                    : i === 4
                      ? "[1-9][0-9]{5}"
                      : ".*\\S.*"
                }
                placeholder={i === 1 ? "10 digits" : i === 4 ? "6 digits" : ""}
                maxLength={[100, 10, 250, 100, 6][i]}
              />
            </label>
          ))}
          <button className="btn btn-primary">Review order</button>
          <button type="button" onClick={direct ? close : () => set("cart")}>
            {direct ? "Back to product" : "Edit cart"}
          </button>
        </form>
      ) : (
        <>
          <h3>Review your order</h3>
          <p>
            {details.name}
            <br />
            {details.phone}
            <br />
            {details.address}, {details.town}
            <br />
            Tiruvannamalai, Tamil Nadu {details.pin}
          </p>
          <button
            disabled={busy}
            onClick={() => set("address")}
            className="under"
          >
            Edit delivery details
          </button>
          <button disabled={busy} className="btn btn-primary" onClick={place}>
            {busy ? "Saving…" : "Place order"}
          </button>
        </>
      )}
      <p role="alert">{error}</p>
      <p className="local-note">
        Local checkout only. Orders stay on this computer. Online payment and
        delivery dispatch are unavailable.
      </p>
    </div>
  );
}
