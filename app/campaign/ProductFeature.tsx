"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Buy } from "../store";

const scenes = [
  ["Front", "product", "INJ Calcium Booster 250 g front label"],
  ["Angle", "angle", "Angled view of the jar and lid"],
  ["Side", "side", "Preparation instructions on the side label"],
  ["Back", "back", "Nutrition panel on the back label"],
] as const;

export default function ProductFeature() {
  const [index, select] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [label, id] = scenes[index];
  function move(step: number) {
    select((i) => (i + step + scenes.length) % scenes.length);
  }
  return (
    <section
      id="product-gallery"
      className="editorial shop-feature grid items-center"
      aria-labelledby="shop-title"
    >
      <div className="details-strip">
        {["angle", "side", "back"].map((name, i) => (
          <figure key={name}>
            <Image
              unoptimized
              width={600}
              height={550}
              alt={scenes[i + 1][2]}
              src={"/assets/" + name + ".png"}
            />
            <figcaption>
              {["The packaging", "Preparation", "Nutrition facts"][i]}
            </figcaption>
          </figure>
        ))}
      </div>
      <div
        role="group"
        aria-label="Product photos"
        aria-roledescription="carousel"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            move(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div
          className="lifestyle-stage"
          onPointerDown={(e) => {
            if (
              !e.isPrimary ||
              e.button !== 0 ||
              (e.target as Element).closest("button")
            )
              return;
            e.currentTarget.setPointerCapture(e.pointerId);
            start.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerCancel={() => (start.current = null)}
          onPointerUp={(e) => {
            if (!start.current || !e.isPrimary) return;
            const dx = e.clientX - start.current.x,
              dy = e.clientY - start.current.y;
            start.current = null;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy))
              move(dx < 0 ? 1 : -1);
          }}
        >
          {scenes.map(([, photo, description]) => (
            <div key={photo} className="life-photo" aria-hidden={photo !== id}>
              <Image
                fill
                sizes="(max-width:800px) 640px, max(640px, 62vw)"
                unoptimized
                src={`/assets/${photo}.png`}
                alt={description}
                draggable={false}
              />
            </div>
          ))}
          <div className="life-label" aria-live="polite" aria-atomic="true">
            <span className="eyebrow">0{index + 1} &nbsp;/&nbsp; 04</span>
            {label}
          </div>
          <div className="life-arrows">
            <button
              aria-label="Previous product photo"
              onClick={() => move(-1)}
            >
              ←
            </button>
            <button aria-label="Next product photo" onClick={() => move(1)}>
              →
            </button>
          </div>
        </div>
        <div className="life-options">
          {scenes.map(([title, photo], i) => (
            <button
              key={photo}
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              <Image
                width={80}
                height={80}
                unoptimized
                src={`/assets/${photo}.png`}
                alt=""
              />
              {title}
            </button>
          ))}
        </div>
      </div>
      <div className="copy">
        <span className="eyebrow">Nutrition powder &nbsp; / &nbsp; 250 g</span>
        <h2 id="shop-title">
          INJ Calcium
          <br />
          Booster
        </h2>
        <strong>10 servings per pack</strong>
        <p>Stir 25 g of powder into 250 ml of milk for one serving.</p>
        <Buy featured />
        <Link className="text-link" href="/nutrition">
          Nutrition facts ↗
        </Link>
        <Link className="text-link" href="/product#preparation">
          How to prepare ↗
        </Link>
      </div>
    </section>
  );
}
