"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function People() {
  const reduced = useReducedMotion();
  return (
    <div className="people">
      {[
        ["3757376", "Women 30+", "Strength training before work."],
        ["3764011", "Athletes", "A morning at the track."],
        ["8795582", "Older adults", "A jog together outdoors."],
      ].map(([id, title, text]) => (
        <motion.figure
          key={id}
          initial={false}
          whileHover={reduced ? {} : { y: -4 }}
          transition={{ duration: 0.35 }}
        >
          <img loading="lazy" src={"/assets/" + id + ".jpg"} alt="" />
          <figcaption>
            <h3>{title}</h3>
            {text}
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
export function Enquiry() {
  const [status, update] = useState("");
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget,
      fields = Object.fromEntries(new FormData(form));
    update("Saving…");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          division: "Health & Nutrition",
          message: fields.pin + " " + fields.message,
        }),
      });
      const data = await res.json();
      update(data.message);
      if (res.ok) {
        form.reset();
        document.dispatchEvent(new Event("inj:lead"));
      }
    } catch {
      update("Unable to save. Please try again.");
    }
  }
  return (
    <form onSubmit={submit}>
      <select name="subject" aria-label="Enquiry type">
        <option>Delivery enquiry</option>
        <option>Retail partnership</option>
        <option>Customer feedback</option>
      </select>
      {["First name", "Last name", "Email", "Phone", "PIN code"].map(
        (label, i) => (
          <input
            key={label}
            name={["firstName", "lastName", "email", "phone", "pin"][i]}
            aria-label={label}
            placeholder={
              [
                "First name",
                "Family name",
                "you@example.com",
                "10-digit mobile number",
                "6-digit delivery PIN",
              ][i]
            }
            type={["text", "text", "email", "tel", "text"][i]}
            pattern={i === 4 ? "[1-9][0-9]{5}" : undefined}
            required
          />
        ),
      )}
      <textarea
        name="message"
        placeholder="Which town are you in? How can we help?"
        aria-label="Town and message"
        required
      />
      <p>
        Local preview only. Entries stay on this server and won’t be emailed.
      </p>
      <button disabled={status === "Saving…"} className="btn btn-primary">
        Save enquiry
      </button>
      <output>{status}</output>
    </form>
  );
}
