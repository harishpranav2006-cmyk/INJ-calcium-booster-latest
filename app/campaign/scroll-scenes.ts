import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { chapters, photos } from "./content";

// Draw only while scrolling. Keep the original image until the first GPU frame.
export function chapterCamera(
  section: HTMLElement,
  timeline: gsap.core.Timeline,
) {
  const frame = section.querySelector<HTMLElement>(".chapter-pack")!;
  const canvas = frame.querySelector("canvas")!;
  const view = {
    angle: 0,
    tilt: 0,
    distance: 8.25,
    rim: chapters[0].rim,
    lightX: 3,
  };
  let model: Awaited<ReturnType<typeof import("../pack").pack>> | undefined;
  let disposed = false;
  const draw = () =>
    model?.draw(0, view.angle, view.tilt, view.distance, view.rim, view.lightX);
  const fallback = () => {
    frame.classList.remove("rendered");
    model?.dispose();
    model = undefined;
  };
  async function load() {
    if (!window.WebGL2RenderingContext) return;
    try {
      const { pack } = await import("../pack");
      if (disposed) return;
      const scene = await pack(canvas, "/assets/logo.webp", true);
      if (disposed) return scene.dispose();
      model = scene;
      draw();
      frame.classList.add("rendered");
    } catch {
      fallback();
    }
  }
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void load();
    },
    { rootMargin: "320px" },
  );
  observer.observe(section);
  canvas.addEventListener("webglcontextlost", fallback);
  // The existing studio model places the mixing guide a quarter turn from the front.
  timeline
    .to(
      view,
      {
        rim: chapters[1].rim,
        lightX: -3.5,
        angle: Math.PI / 2,
        tilt: 0.04,
        distance: 7.36,
        duration: 1.02,
        ease: "power2.inOut",
        onUpdate: draw,
      },
      0.5,
    )
    .to(
      view,
      {
        rim: chapters[2].rim,
        lightX: 2.4,
        angle: Math.PI * 2,
        tilt: 0,
        distance: 8.25,
        duration: 1.12,
        ease: "power2.inOut",
        onUpdate: draw,
      },
      2.1,
    );
  return () => {
    disposed = true;
    observer.disconnect();
    canvas.removeEventListener("webglcontextlost", fallback);
    fallback();
  };
}

export function galleryScroll(root: HTMLElement) {
  const gallery = root.querySelector<HTMLElement>(".showcase")!;
  const reel = gallery.querySelector<HTMLElement>(".reel")!;
  let current = 0;
  const trigger = ScrollTrigger.create({
    trigger: gallery,
    start: "top 76px",
    pin: true,
    end: () => "+=" + Math.round(innerHeight * 1.35),
    onUpdate: ({ progress }) => {
      const frame = Math.min(
        photos.length - 1,
        Math.floor(progress * photos.length),
      );
      if (frame === current) return;
      current = frame;
      reel.dispatchEvent(new CustomEvent("inj:frame", { detail: frame }));
    },
  });
  return () => trigger.kill();
}
