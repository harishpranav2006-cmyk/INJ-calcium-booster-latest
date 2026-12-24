"use client";
import Testimonials from "./Testimonials";
import { Footer } from "../frame";
import BulkOrders from "./BulkOrders";
import { siteLinks } from "../navigation";
import ProductFeature from "./ProductFeature";
import { FluidCanvasBackground } from "./FluidCanvasBackground";
import { type CSSProperties, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { chapters, photos } from "./content";
import { useCampaignMotion } from "./motion";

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
      unoptimized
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
      <Link href="/" onClick={() => set(false)}>
        <Image
          src="/assets/logo.webp"
          alt="INJ Exports home"
          width={90}
          height={60}
          priority
        />
      </Link>
      <button
        aria-expanded={open}
        aria-controls="campaign-links"
        onClick={() => set(!open)}
      >
        {open ? "Close ×" : "Menu ☰"}
      </button>
      <nav id="campaign-links" aria-label="Homepage" data-open={open}>
        {siteLinks.map(([href, name]) => (
          <Link href={href} key={href} onClick={() => set(false)}>
            {name}
          </Link>
        ))}
      </nav>
    </header>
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
            <div className="chapter-pack">
              <Pack />
              <canvas aria-hidden="true" />
            </div>
          </div>
          <div className="steps">
            {chapters.map((chapter, i) => (
              <article key={chapter.title} style={chapterStyle(chapter)}>
                <div className="audience-heading">
                  <div className="eyebrow">
                    0{i + 1} / 03 &nbsp; &middot; &nbsp; Why INJ?
                  </div>
                  <h2>
                    {chapter.title.split(" ").map((word) => (
                      <span key={word}>{word} </span>
                    ))}
                  </h2>
                </div>
                <div className="audience-photo">
                  <Image
                    fill
                    src={`/assets/${chapter.photo}.jpg`}
                    alt={chapter.alt}
                    sizes="(min-width: 768px) 34vw, 90vw"
                    style={{ objectPosition: chapter.crop }}
                  />
                </div>
                <div className="audience-copy">
                  <p>{chapter.copy}</p>
                  <div className="meter">
                    <div style={{ width: ((i + 1) * 100) / 3 + "%" }} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <Testimonials />
        <BulkOrders />
      </main>
      <Footer whatsapp={whatsapp} />
    </div>
  );
}
