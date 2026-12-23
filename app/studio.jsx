"use client";
import { useState, useRef, useEffect } from "react";
import { useReducedMotion } from "framer-motion";
export function Film() {
  const film = useRef(null),
    reduced = useReducedMotion();
  useEffect(() => {
    const video = film.current;
    if (reduced) video.pause();
    else video.play().catch(() => {});
  }, [reduced]);
  return (
    <video
      ref={film}
      muted
      playsInline
      loop
      disablePictureInPicture
      poster="/assets/breakfast.jpg"
      src="/assets/videos/breakfast.mp4"
      aria-label="Stirring a glass of breakfast drink in natural light"
    />
  );
}
const views = [
  ["product", "Front", 0],
  ["back", "Back", Math.PI],
  ["side", "Side", Math.PI / 2],
  ["angle", "Angled", -0.61],
];
export function Studio() {
  const [view, select] = useState(0);
  const [live, set] = useState(false),
    [error, fail] = useState(false);
  const canvas = useRef(null);
  useEffect(() => {
    if (!live) return;
    const el = canvas.current;
    let dead = false,
      studio,
      angle = views[view][2],
      prev;
    const rotate = (delta) => {
      angle += delta;
      studio?.draw(0, angle, view === 3 ? 0.34 : 0);
    };
    el.onpointerdown = (e) => {
      prev = e.clientX;
      el.setPointerCapture(e.pointerId);
    };
    el.onpointermove = (e) => {
      if (el.hasPointerCapture(e.pointerId)) {
        rotate((e.clientX - prev) * 0.012);
        prev = e.clientX;
      }
    };
    el.onkeydown = (e) => {
      if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        rotate(e.key === "ArrowRight" ? 0.25 : -0.25);
      }
    };
    import("./pack")
      .then((m) => (dead ? null : m.pack(el, "/assets/inj-jar.jpg")))
      .then((s) => {
        if (dead) return s?.dispose();
        studio = s;
        rotate(0);
        el.focus({ preventScroll: true });
      })
      .catch(() => {
        if (!dead) {
          fail(true);
          set(false);
        }
      });
    return () => {
      dead = true;
      studio?.dispose();
    };
  }, [live, view]);
  return (
    <div className="pack-gallery">
      <div className="studio">
        {!live && (
          <img
            key={view}
            src={"/assets/" + views[view][0] + ".png"}
            alt={
              views[view][1] + " view of the INJ Calcium Booster concept pack"
            }
          />
        )}
        {live && (
          <canvas
            ref={canvas}
            tabIndex={0}
            aria-label="Rotate the pack by dragging or using the arrow keys"
          />
        )}
        <div className="switches">
          <button className="rotate" onClick={() => set(!live)}>
            {live ? "Close 3D" : "↻  Rotate in 3D"}
          </button>
        </div>
        <span className="concept">
          {error
            ? "3D unavailable · Pack preview"
            : live
              ? "Drag to rotate · Concept pack"
              : "Packaging concept"}
        </span>
      </div>
      <div className="view-list" role="group" aria-label="Product views">
        {views.map(([file, title], i) => (
          <button
            key={file}
            aria-label={title}
            aria-pressed={!live && view === i}
            onClick={() => {
              set(false);
              select(i);
              fail(false);
            }}
          >
            <img src={"/assets/" + file + ".png"} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
const towns = [
  ["Tiruvannamalai", 155, 212],
  ["Chengam", 64, 190],
  ["Polur", 163, 117],
  ["Arani", 220, 77],
  ["Cheyyar", 301, 53],
  ["Vandavasi", 325, 127],
];
export function Coverage() {
  const [selected, choose] = useState(0);
  return (
    <div className="coverage">
      <div className="map-label">
        <strong>Tiruvannamalai</strong>
        <span>Tamil Nadu</span>
      </div>
      <svg
        viewBox="0 0 390 280"
        aria-label="Illustrated delivery coverage in Tiruvannamalai district"
      >
        <defs>
          <pattern
            id="district-dots"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="3" cy="3" r="1.35" fill="var(--sage)" />
          </pattern>
          <path
            id="region"
            d="M15 177L37 145 58 142 70 98 102 90 123 51 163 65 211 29 242 42 279 16 342 24 368 59 348 86 375 130 349 163 296 147 272 187 235 177 199 224 152 261 98 229 65 238 39 206Z"
          />
        </defs>
        <use href="#region" fill="var(--mint-wash)" stroke="var(--sage)" strokeWidth="1.2" />
        <use href="#region" fill="url(#district-dots)" />
        {towns.slice(1).map(([name, x, y], i) => (
          <path
            key={name}
            d={"M155 212 Q " + (x - 30) + " " + (y - 12) + " " + x + " " + y}
            className={!selected || selected === i + 1 ? "route" : ""}
            stroke={!selected || selected === i + 1 ? "var(--emerald)" : "var(--sage)"}
            strokeWidth="1.6"
            fill="none"
          />
        ))}
        {towns.map(([name, x, y], i) => (
          <g key={name} onClick={() => choose(i)} style={{ cursor: "pointer" }}>
            <circle cx={x} cy={y} r="18" fill="transparent" />
            {selected === i && (
              <circle cx={x} cy={y} className="pulse" r="10" fill="var(--brand-lime)" />
            )}
            <circle
              cx={x}
              cy={y}
              r={selected === i ? 7 : 5}
              fill="var(--brand-navy)"
              stroke="white"
              strokeWidth="2"
            />
            <rect
              x={x - name.length * 3.45 - 6}
              y={y + 10}
              rx="6"
              width={name.length * 6.9 + 12}
              height="19"
              fill={selected === i ? "var(--leaf)" : "white"}
            />
            <text
              x={x}
              y={y + 23.5}
              fontSize="11.5"
              fontWeight="800"
              textAnchor="middle"
              fill={selected === i ? "white" : "var(--pine)"}
            >
              {name}
            </text>
          </g>
        ))}
      </svg>
      <div className="places">
        {towns.map(([name], i) => (
          <button
            key={name}
            aria-pressed={selected === i}
            onClick={() => choose(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        Delivery available in {towns[selected][0]} and surrounding villages.
      </p>
    </div>
  );
}
