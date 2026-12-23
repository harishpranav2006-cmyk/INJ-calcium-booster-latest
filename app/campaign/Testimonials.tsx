import { useEffect, useRef, useState } from "react";
import { testimonials } from "./content";
import "./testimonials.css";

const count = testimonials.length;
const interval = 4500;

function Portrait({ id }: { id: number }) {
  const skin = ["#c37950", "#945239", "#e39b69", "#ac6442", "#d88559"][id % 5];
  const hair = id === 8 ? "#807568" : "#30201e";
  const long = id % 2 === 0;
  return (
    <svg className="portrait" aria-hidden="true" viewBox="0 0 80 80">
      <circle
        cx="40"
        cy="40"
        r="40"
        fill={["#f9c18f", "#badbc8", "#e9d69f", "#b5cbe8"][id % 4]}
      />
      {long && (
        <rect x="16" y="14" width="48" height="60" rx="23" fill={hair} />
      )}
      {id % 3 === 0 && <circle cx="44" cy="13" r="13" fill={hair} />}
      <path
        d="M8 84Q9 59 40 59T72 84"
        fill={["#a63927", "#124d48", "#703863", "#265881", "#bd5826"][id % 5]}
      />
      <g fill={skin}>
        <rect x="32" y="46" width="16" height="20" rx="7" />
        <ellipse cx="40" cy="36" rx="19" ry="23" />
        <ellipse cx="40" cy="38" rx="22" ry="6" />
      </g>
      <path
        fill={hair}
        d={
          long
            ? "M19 37Q14 9 40 9T61 36Q52 33 44 20Q37 30 19 37"
            : "M20 37Q8 4 39 9Q69 1 60 38L54 24Q38 30 25 25Z"
        }
      />
      {id % 4 === 1 && (
        <path
          fill={hair}
          d="M21 39Q25 59 40 59T59 39Q50 48 40 44Q30 48 21 39"
        />
      )}
      <g stroke="#321f1a" fill="none" strokeWidth="2" strokeLinecap="round">
        <path d="M32 36v2m16-2v2" />
        {id % 3 === 2 && (
          <path d="M24 34h13v4a6.5 6.5 0 0 1-13 0ZM43 34h13v4a6.5 6.5 0 0 1-13 0ZM37 36h6" />
        )}
        <path d="M35 48q5 5 10 0" stroke={id % 4 === 1 ? "white" : "#632929"} />
      </g>
    </svg>
  );
}

export default function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const touch = useRef<[number, number] | null>(null);
  const [index, select] = useState(0);
  const [visible, show] = useState(false);
  const [paused, pause] = useState(false);
  const [touching, hold] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => pause(motion.matches);
    update();
    motion.addEventListener("change", update);
    const observer = new IntersectionObserver(
      ([entry]) => show(entry.intersectionRatio >= 0.25),
      { threshold: 0.25 },
    );
    observer.observe(root.current!);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
    };
  }, []);
  const playing = visible && !paused && !touching;
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => select((index + 1) % count), interval);
    return () => clearTimeout(timer);
  }, [playing, index]);

  function move(next: number) {
    select((next + count) % count);
    root.current?.dispatchEvent(new Event("inj:slide", { bubbles: true }));
  }

  return (
    <section
      ref={root}
      className="voices"
      id="testimonials"
      aria-labelledby="stories-title"
      aria-roledescription="carousel"
      tabIndex={0}
      aria-keyshortcuts="ArrowLeft ArrowRight Space"
      onKeyDown={(event) => {
        if (event.key === " ") {
          event.preventDefault();
          if (!event.repeat) pause(!paused);
        }
        if (event.key === "ArrowLeft") move(index - 1);
        if (event.key === "ArrowRight") move(index + 1);
      }}
    >
      <div className="eyebrow">INJ Calcium Booster</div>
      <h2 id="stories-title">Morning stories</h2>
      <p>Sample testimonials · Fictional stories and ratings</p>
      <div
        className="story-deck"
        onTouchStart={(e) => {
          touch.current = [e.touches[0].clientX, e.touches[0].clientY];
          hold(true);
        }}
        onTouchCancel={() => {
          touch.current = null;
          hold(false);
        }}
        onTouchEnd={(e) => {
          hold(false);
          if (!touch.current) return;
          const dx = touch.current[0] - e.changedTouches[0].clientX;
          if (
            Math.abs(dx) >
            Math.max(
              40,
              Math.abs(touch.current[1] - e.changedTouches[0].clientY),
            )
          )
            move(index + Math.sign(dx));
          touch.current = null;
        }}
      >
        {testimonials.map(([name, rating, role, quote], i) => {
          const slot = ((i - index + count + 5) % count) - 5;
          return (
            <article
              key={name}
              data-slot={Math.max(-2, Math.min(2, slot))}
              aria-hidden={slot !== 0}
            >
              <div className="story-face">
                <Portrait id={i} />
                <h3>{name}</h3>
                <small>{role}</small>
                <div
                  className="story-rating"
                  role="img"
                  aria-label={`Sample rating: ${rating} out of 5 stars`}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 2 15 8.4 22 9.5 17 14.5 18.2 21.5 12 18.2 5.8 21.5 7 14.5 2 9.5 9 8.4Z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                        fill={star <= rating ? "currentColor" : "none"}
                      />
                    </svg>
                  ))}
                </div>
                <blockquote>{quote}</blockquote>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
