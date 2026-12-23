"use client";
import ProductFeature from "./ProductFeature";
import { FluidCanvasBackground } from "./FluidCanvasBackground";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { questions } from "../faq/questions";
import Link from "next/link";
import { chapters, photos, testimonials } from "./content";
import { useSlideMotion, useCampaignMotion } from "./motion";

const links = [
  ["top", "Home"],
  ["about-product", "About Product"],
  ["why", "Why INJ"],
  ...(testimonials.length ? [["testimonials", "Testimonials"]] : []),
  ["reach", "Contact Us"],
];
function chapterStyle(chapter: (typeof chapters)[number]) {
  return {
    backgroundColor: chapter.color,
    color: chapter.ink,
    "--glow": chapter.glow,
    "--accent": chapter.accent,
  } as CSSProperties;
}
const tagline = "A simple addition to your morning milk.";

function Pack({
  view = "product",
  priority = false,
}: {
  view?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={`/assets/${view}.png`}
      width={960}
      height={880}
      sizes="(max-width: 767px) 100vw, 640px"
      quality={75}
      priority={priority}
      alt={`INJ Calcium Booster, ${photos.find(([id]) => id === view)?.[1]}`}
    />
  );
}
function Navigation() {
  const [open, set] = useState(false);
  return (
    <header
      className="campaign-nav flex items-center justify-between"
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <a href="#top" onClick={() => set(false)}>
        <Image
          src="/assets/logo.webp"
          alt="INJ Exports home"
          width={90}
          height={60}
          priority
        />
      </a>
      <button
        aria-expanded={open}
        aria-controls="campaign-links"
        onClick={() => set(!open)}
      >
        {open ? "Close ×" : "Menu ☰"}
      </button>
      <nav id="campaign-links" aria-label="Homepage" data-open={open}>
        {links.map(([id, name]) => (
          <a href={"#" + id} key={id} onClick={() => set(false)}>
            {name}
          </a>
        ))}
      </nav>
    </header>
  );
}
function Slider({ reviews = false }: { reviews?: boolean }) {
  const [index, setIndex] = useState(0);
  function set(i: number) {
    if (i !== index)
      reel.current?.dispatchEvent(new Event("inj:slide", { bubbles: true }));
    setIndex(i);
  }
  const count = reviews ? testimonials.length : photos.length;
  const review = testimonials[index];
  const reel = useRef<HTMLDivElement>(null);
  useSlideMotion(reel, index, reviews);
  useEffect(() => {
    const node = reel.current!;
    function seek(event: Event) {
      setIndex((event as CustomEvent<number>).detail);
    }
    node.addEventListener("inj:frame", seek);
    return () => node.removeEventListener("inj:frame", seek);
  }, []);
  const touch = useRef<{ x: number; y: number } | null>(null);
  return (
    <div
      className="reel"
      ref={reel}
      onTouchStart={(e) => {
        touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const distance = touch.current.x - e.changedTouches[0].clientX;
        if (
          Math.abs(distance) >
          Math.max(55, Math.abs(touch.current.y - e.changedTouches[0].clientY))
        )
          set((index + Math.sign(distance) + count) % count);
        touch.current = null;
      }}
      aria-label={reviews ? "Customer testimonials" : "Product photographs"}
      role="group"
    >
      <div className="window" aria-live="polite">
        {reviews ? (
          <figure key={index}>
            {review.photo && (
              <Image src={review.photo} width={96} height={96} alt="" />
            )}
            <blockquote>“{review.quote}”</blockquote>
            <figcaption>{review.name}</figcaption>
          </figure>
        ) : (
          <div className="filmstrip flex">
            {photos.map(([id, label], i) => (
              <figure
                className="shrink-0 w-full"
                key={id}
                aria-hidden={index !== i}
              >
                <div className="detail-photo">
                  <Pack view={id} />
                </div>
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
      {count > 1 && (
        <div className="controls flex items-center justify-center gap-6">
          <button
            aria-label="Previous slide"
            onClick={() => set((index + count - 1) % count)}
          >
            ←
          </button>
          <span>
            0{index + 1} / 0{count}
          </span>
          <button
            aria-label="Next slide"
            onClick={() => set((index + 1) % count)}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
export default function Campaign({ whatsapp }: { whatsapp?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [light] = useState(() => ({ intensity: 0.92, phase: 1 }));
  useCampaignMotion(root, light);
  return (
    <div className="campaign" id="top" ref={root}>
      <Navigation />
      <button className="skip-intro" hidden>
        Skip Intro
      </button>
      <main>
        <section className="cover relative overflow-hidden">
          <FluidCanvasBackground light={light} />
          <canvas className="powder" aria-hidden="true" />
          <div className="cover-art">
            <div className="eyebrow">
              INJ Calcium Booster &nbsp; / &nbsp; 250 g
            </div>
            <h1 aria-label="INJ Calcium Booster">
              {["Calcium", "Booster"].map((word) => (
                <span className="hero-word" aria-hidden="true" key={word}>
                  {Array.from(word, (letter, i) => (
                    <b key={i}>
                      <i>{letter}</i>
                      {[0, 1, 2, 3].map((n) => (
                        <em className="shard" data-letter={letter} key={n} />
                      ))}
                    </b>
                  ))}
                </span>
              ))}
            </h1>
            <div className="hero-pack">
              <div className="assembly">
                <div className="jar">
                  <Pack priority />
                  <canvas className="turntable" aria-hidden="true" />
                  <div className="jar-lid" aria-hidden="true">
                    <Pack priority />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="inspection"
            role="group"
            aria-label="Jar controls"
            hidden
          >
            <button
              type="button"
              data-turn="-1"
              aria-label="Rotate jar left"
              title="Rotate left"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m14 5-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              data-spin
              aria-label="Pause"
              title="Pause rotation"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  className="pause-symbol"
                  d="M8 5v14M16 5v14"
                  strokeWidth="3"
                />
                <path
                  className="play-symbol"
                  d="M6 4l13 8-13 8Z"
                  fill="currentColor"
                />
              </svg>
            </button>
            <button
              type="button"
              data-turn="1"
              aria-label="Rotate jar right"
              title="Rotate right"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m10 5 7 7-7 7" />
              </svg>
            </button>
            <button
              type="button"
              data-lid
              aria-label="Open jar"
              title="Open jar"
            >
              Open
            </button>
            <button
              type="button"
              data-reset
              aria-label="Reset jar to front"
              title="Reset jar to front"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4v6h6M4 10a8.3 8.3 0 1 1 .7 6" />
              </svg>
            </button>
          </div>
          <div className="baseline flex items-center justify-between">
            <p>{tagline}</p>
            <a
              className="cue"
              href="#about-product"
              aria-label="Scroll to introduction"
            >
              ↓
            </a>
            <a className="pill" href="#about-product">
              Explore Product <span>↘</span>
            </a>
          </div>
        </section>
        <ProductFeature />
        <section id="why" className="story" style={chapterStyle(chapters[0])}>
          <div className="story-art">
            <div className="eyebrow">Why INJ Calcium Booster?</div>
            <div className="studio-light" aria-hidden="true">
              <div />
            </div>
            <div className="chapter-pack">
              <Pack />
              <canvas aria-hidden="true" />
            </div>
          </div>
          <div className="steps">
            {chapters.map((chapter, i) => (
              <article key={chapter.title} style={chapterStyle(chapter)}>
                <div className="eyebrow">0{i + 1} / 03</div>
                <h2>{chapter.title}</h2>
                <p>{chapter.copy}</p>
                <div className="meter">
                  <div style={{ width: ((i + 1) * 100) / 3 + "%" }} />
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="showcase grid md:grid-cols-2 items-center">
          <div>
            <div className="eyebrow">Product gallery</div>
            <h2>
              A closer
              <br />
              look.
            </h2>
            <p className="gallery-note">
              Explore the label, preparation instructions and nutrition panel.
            </p>
          </div>
          <Slider />
        </section>
        {testimonials.length > 0 && (
          <section id="testimonials" className="voices text-center">
            <h2>Customer stories</h2>
            <Slider reviews />
          </section>
        )}
        <section
          id="reach"
          className="closing grid md:grid-cols-2 items-center"
        >
          <div>
            <div className="eyebrow">INJ Exports</div>
            <h2>
              INJ Calcium
              <br />
              Booster
            </h2>
            <p>{tagline}</p>
            <Link className="pill" href="/contact">
              Contact Us <span>↗</span>
            </Link>
            {whatsapp && (
              <a className="text-link" href={"https://wa.me/" + whatsapp}>
                WhatsApp enquiry ↗
              </a>
            )}
          </div>
          <Pack />
        </section>
      </main>
      <footer>
        <div className="footer-grid">
          <div className="footer-questions">
            <h2>Frequently asked questions</h2>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <nav aria-label="Product links">
            <strong>Product</strong>
            <Link href="/product">Calcium Booster</Link>
            <Link href="/nutrition">Nutrition facts</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/customers">Who it?s for</Link>
          </nav>
          <nav aria-label="Company and support">
            <strong>INJ Exports</strong>
            <Link href="/faq">FAQ</Link>
            <Link href="/about">Our story</Link>
            <Link href="/divisions">Divisions</Link>
            <Link href="/contact">Contact us</Link>
          </nav>
        </div>
        <div className="footer-base">
          <span>? {new Date().getUTCFullYear()} INJ Exports</span>
          <span>Anaicut Block, Vellore, Tamil Nadu 632114</span>
          <a href="#top">Back to top ?</a>
        </div>
      </footer>
    </div>
  );
}
