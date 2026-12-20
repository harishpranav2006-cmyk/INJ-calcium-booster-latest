"use client";
import { useState, useRef, useEffect } from "react";
export default function Tour() {
  const [mode, setMode] = useState("Concept"),
    [failed, fail] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (mode === "Concept") return;
    let disposed = false,
      cleanup;
    const host = ref.current;
    async function start() {
      if (mode === "360° tour") {
        await import("pannellum/build/pannellum.js");
        if (disposed) return;
        const viewer = window.pannellum.viewer(host, {
          type: "equirectangular",
          panorama: "/assets/showroom.jpg",
          autoLoad: true,
          mouseZoom: false,
        });
        cleanup = () => viewer.destroy();
      } else {
        const { mount } = await import("./model");
        if (!disposed)
          cleanup = mount(host, () => {
            if (!disposed) fail(true);
          });
      }
    }
    start().catch(() => {
      if (!disposed) fail(true);
    });
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [mode]);
  return (
    <div className="container mt-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <h2>INJ showroom concept</h2>
        <div className="flex flex-wrap gap-2">
          {["Concept", "360° tour", "3D model"].map((x) => (
            <button
              key={x}
              aria-pressed={x === mode}
              className={"btn " + (x === mode ? "btn-primary" : "btn-outline")}
              onClick={() => {
                if (mode !== x) {
                  fail(false);
                  setMode(x);
                }
              }}
            >
              {x}
            </button>
          ))}
        </div>
      </div>
      <div className="relative h-[clamp(340px,50vw,640px)] overflow-hidden rounded-3xl bg-emerald-950">
        {mode === "Concept" ? (
          <img
            className="h-full w-full object-cover"
            loading="lazy"
            alt="Concept rendering of a timber pavilion with an INJ display counter"
            src="/assets/pavilion.webp"
          />
        ) : (
          <div
            key={mode}
            ref={ref}
            className="h-full w-full"
            data-lenis-prevent=""
          />
        )}
      </div>
      <p className="mt-3 text-sm">
        {failed
          ? "Unable to open this view. Try the concept image."
          : mode === "Concept"
            ? "Design study for a proposed pavilion."
            : "Drag to explore the virtual pavilion."}
      </p>
    </div>
  );
}
