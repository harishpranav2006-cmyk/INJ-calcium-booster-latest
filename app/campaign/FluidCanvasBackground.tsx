"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Paint = dynamic(() => import("./Paint"), { ssr: false });
export type Light = {
  intensity: number;
  phase: number;
  wash?: number;
  wave?: number;
};
export function FluidCanvasBackground({ light }: { light: Light }) {
  const host = useRef<HTMLDivElement>(null);
  const [enabled, set] = useState(false);
  const [active, activate] = useState(false);
  useEffect(() => {
    const node = host.current!;
    const media = matchMedia(
      "(min-width:900px) and (prefers-reduced-motion:no-preference)",
    );
    const update = () => {
      const lowData = (
        navigator as Navigator & { connection?: { saveData: boolean } }
      ).connection?.saveData;
      set(
        !!(
          media.matches &&
          !lowData &&
          window.WebGL2RenderingContext &&
          document.createElement("canvas").getContext("webgl2")
        ),
      );
    };
    update();
    media.addEventListener("change", update);
    const observer = new IntersectionObserver(([e]) =>
      activate(e.isIntersecting),
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, []);
  return (
    <div
      className="fluid isolate overflow-hidden bg-[#092619]"
      aria-hidden="true"
      ref={host}
    >
      <div className="ambient absolute inset-0 pointer-events-none">
        <div className="absolute -left-40 -top-40 h-[38rem] w-[38rem] rounded-full bg-linear-to-br from-[#103C20] via-[#387536] to-transparent opacity-80 blur-[110px]" />
        <div className="spot absolute left-1/2 top-[45%] h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-br from-[#FFFAF0] via-[#F9CC50] to-[#387536] opacity-65 blur-[100px]" />
        <div className="absolute -right-40 top-1/4 h-[36rem] w-[36rem] rounded-full bg-linear-to-bl from-[#1E5A39] via-[#103C20] to-transparent opacity-75 blur-[120px]" />
        <div className="absolute -bottom-48 left-1/4 h-[30rem] w-[30rem] rounded-full bg-linear-to-tr from-[#F9CC50] via-[#47704C] to-transparent opacity-35 blur-[110px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] [background-size:18px_18px] opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#092619AA_100%)]" />
      </div>
      {enabled && <Paint active={active} light={light} />}
    </div>
  );
}
