"use client";
import { useState, useRef, useEffect } from "react";

const stages = ["25 g powder", "250 ml milk", "Stir well", "Enjoy"];

function Glass({ step }) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse
        cx="60"
        cy="108"
        rx="34"
        ry="4"
        fill="var(--leaf)"
        stroke="none"
        opacity=".12"
      />
      <path d="M34 44H86L78 104H42Z" fill="var(--silver)" fillOpacity=".42" />
      {step === 1 && (
        <path
          className="pour"
          stroke="#73918a"
          strokeWidth="6"
          d="M62 29Q54 34 55 97"
        />
      )}
      {step !== 0 && (
        <path
          className={step === 1 ? "milk" : undefined}
          d="M38 60Q48 56 60 60T82 60L76 101H44Z"
          fill="#fffdf1"
          stroke="none"
        />
      )}
      {step < 2 && (
        <path
          d="M45 99Q60 81 75 99Z"
          fill="#f5d293"
          stroke="#be893e"
          strokeWidth="1.3"
        />
      )}
      {step === 0 && (
        <>
          <g className="scoop">
            <path d="M13 12L45 25" />
            <ellipse
              cx="54"
              cy="28"
              rx="12"
              ry="5"
              transform="rotate(18 54 28)"
              fill="#f5d293"
            />
          </g>
          <path
            className="grains"
            stroke="#bd8534"
            strokeWidth="4"
            strokeDasharray="1 11"
            d="M56 36L54 87M63 39L65 89"
          />
        </>
      )}
      {step === 1 && (
        <>
          <path d="M60 28L73 10L101 26L89 45Z" fill="var(--acid)" />
          <path d="M60 28L58 19L73 10M69 16L97 32M58 19L63 13L78 5L73 10" />
        </>
      )}
      {step === 2 && (
        <>
          <path className="spoon" strokeWidth="5" d="M59 90L74 14" />
          <path
            className="swirl"
            d="M76 30C95 39 31 41 45 29Q50 26 57 26L52 22M57 26L52 31"
          />
        </>
      )}
      {step === 3 && (
        <>
          <path d="M57 87L72 19H94" strokeWidth="4" />
          <path
            className="shine"
            fill="var(--brand-gold)"
            stroke="#ba7921"
            strokeWidth="1.5"
            d="M39 9Q39 23 28 23Q39 23 39 36Q39 23 50 23Q39 23 39 9ZM97 48L100 55L106 58L100 60L97 67L95 60L89 58L95 55Z"
          />
        </>
      )}
    </svg>
  );
}

export default function Preparation() {
  const row = useRef(null);
  const [stage, select] = useState(null);
  const [run, restart] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) {
          select((current) => current ?? 0);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(row.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section id="preparation" aria-labelledby="recipe-title">
      <div className="wrap band">
        <div className="recipe-title">
          <h2 id="recipe-title">Mixing your drink</h2>
          <a
            className="under"
            href="/assets/preparation-nutrition.webp"
            lang="ta"
          >
            தமிழ் வழிகாட்டி ↗
          </a>
        </div>
        <div
          ref={row}
          className="chapters"
          role="group"
          aria-label="Play from a preparation step"
        >
          {stages.map((title, i) => (
            <button
              key={title}
              type="button"
              onClick={() => {
                select(i);
                restart((n) => n + 1);
              }}
              aria-pressed={stage === i}
            >
              <Glass key={run} step={i} />
              {title}
              {stage === i && (
                <span
                  key={"progress" + run}
                  className="recipe-progress"
                  onAnimationEnd={() => select(i === 3 ? null : i + 1)}
                />
              )}
            </button>
          ))}
        </div>
        <p id="recipe-description">
          Measure 25 g of INJ Calcium Booster into a glass. Pour in 250 ml of
          milk and stir until smooth. Enjoy your drink.
        </p>
      </div>
    </section>
  );
}
