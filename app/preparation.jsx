"use client";
import { useState, useRef, useEffect } from "react";

const stages = [
  [0, "25 g powder", "M7 9l15 7m-1-3q16-2 15 9q-9 7-16-6M29 26v1m4 2v1m-7-1v1"],
  [4, "250 ml milk", "M26 14l11-9 15 8-6 13-12-9-8 10M30 12l16 9"],
  [8, "Stir well", "M23 12a12 4 0 1 0 18 1m-4-3 5 3-3 5M27 45L39 6"],
  [13, "Enjoy", "M24 46L34 8h11M28 15h3"],
];
export default function Preparation() {
  const player = useRef(null);
  const [stage, select] = useState(0);
  function jump(i) {
    const v = player.current;
    v.currentTime = stages[i][0] + 0.32;
    select(i);
    v.play().catch(() => {});
  }
  useEffect(() => {
    const video = player.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let resume = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.55) {
          if (resume && !video.ended) {
            resume = false;
            video.play().catch(() => {});
          }
        } else if (!video.paused) {
          resume = true;
          video.pause();
        }
      },
      { threshold: [0, 0.55] },
    );
    observer.observe(video);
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
        <video
          onTimeUpdate={(event) =>
            select(
              stages.findLastIndex(
                ([time]) => time <= event.currentTarget.currentTime,
              ),
            )
          }
          ref={player}
          aria-label="Preparation animation"
          aria-describedby="recipe-description"
          width="1280"
          height="720"
          muted
          playsInline
          disablePictureInPicture
          preload="metadata"
          poster="/assets/recipe.jpg"
          src="/assets/videos/recipe.mp4"
        />
        <div
          className="chapters"
          role="group"
          aria-label="Replay a preparation step"
        >
          {stages.map(([time, title, icon], i) => (
            <button
              key={time}
              onClick={() => jump(i)}
              aria-pressed={stage === i}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 60 60"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 26L19 55H41L45 26" fill="none" />
                <path
                  d="M18 37Q24 34 30 37T42 37L40 53H20Z"
                  fill="currentColor"
                  opacity=".18"
                />
                <path d={icon} />
              </svg>
              {title}
            </button>
          ))}
        </div>
        <p id="recipe-description">
          Measure 25 g of INJ Calcium Booster into a glass. Pour in 250 ml of
          milk and stir until smooth.
        </p>
      </div>
    </section>
  );
}
