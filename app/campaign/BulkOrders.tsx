import { useEffect, useRef, useState, type FormEvent } from "react";

export default function BulkOrders() {
  const video = useRef<HTMLVideoElement>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const film = video.current!;
    let paused = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        paused = film.paused && film.currentTime > 0;
        film.pause();
      } else if (
        !paused &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        void film.play().catch(() => {});
      }
    });
    observer.observe(film);
    return () => observer.disconnect();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const [firstName, ...surname] = String(fields.fullName).trim().split(/\s+/);
    setSaving(true);
    setStatus("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName: surname.join(" "),
          email: fields.email,
          phone: fields.phone,
          division: "Health & Nutrition",
          subject: "General enquiry",
          message: fields.message,
        }),
      });
      const data = await res.json();
      setStatus(data.message);
      if (res.ok) {
        form.reset();
        document.dispatchEvent(new Event("inj:lead"));
      }
    } catch {
      setStatus("Could not save your enquiry. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section id="bulk-orders" aria-labelledby="bulk-title">
      <video
        ref={video}
        muted
        loop
        playsInline
        controls
        preload="none"
        poster="/assets/bulk.jpg"
        src="/assets/videos/bulk.mp4"
        aria-label="Milk pouring into a glass beside INJ Calcium Booster"
      />
      <div>
        <div className="eyebrow">INJ</div>
        <h2 id="bulk-title">Contact Us</h2>
        <form onSubmit={submit}>
          <label>
            Full name
            <input
              name="fullName"
              autoComplete="name"
              placeholder="Your name"
              required
            />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </label>
          <label>
            Phone
            <input
              name="phone"
              type="tel"
              placeholder="Mobile number"
              autoComplete="tel"
              required
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={3}
              placeholder="How can we help?"
              required
            />
          </label>
          <button className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : "Save enquiry"}
          </button>
          <output>{status || "Saved locally only. No email is sent."}</output>
        </form>
      </div>
    </section>
  );
}
