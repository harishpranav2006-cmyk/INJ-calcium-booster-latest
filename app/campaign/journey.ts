import gsap from "gsap";
import type { Light } from "./FluidCanvasBackground";

export function journey(el: HTMLElement, light: Light) {
  const host = el.querySelector<HTMLElement>(".journey")!;
  const cover = host.querySelector<HTMLElement>(".cover")!;
  const canvas = host.querySelector<HTMLCanvasElement>(".milk-film")!;
  const ctx = canvas.getContext("2d");
  const sheet = new Image();
  let last = -1;
  const pose = {
    turn: 0,
    open: 0,
    frame: 0,
    dispose() {
      sheet.onload = null;
      host.classList.remove("playing");
      light.wave = light.wash = 0;
    },
  };
  function paint() {
    const index = Math.round(pose.frame);
    if (!sheet.src) sheet.src = "/assets/milk-strip.jpg";
    if (!ctx || !sheet.complete || !sheet.naturalWidth || index === last)
      return;
    ctx.drawImage(
      sheet,
      (index % 8) * 340,
      Math.floor(index / 8) * 480,
      340,
      480,
      0,
      0,
      340,
      480,
    );
    last = index;
  }
  sheet.onload = paint;
  host.classList.add("playing");
  const mobile = () =>
    innerWidth < 768 && !(innerHeight <= 560 && innerWidth > innerHeight);
  const grain = host.querySelector<HTMLCanvasElement>(".grain-wave")!;
  const brush = grain.getContext("2d");
  // A single cached ribbon for browsers without the fluid WebGL surface.
  if (brush) {
    brush.fillStyle = "rgba(255,244,216,.47)";
    for (let i = 0; i < 9500; i++) {
      const x = Math.random() * 960;
      const y =
        205 +
        90 * Math.sin(x * 0.009) +
        25 * Math.sin(x * 0.015) +
        (Math.random() - 0.5) ** 3 * 720 +
        Math.random() * 14;
      brush.fillRect(x, y, 1.8, 1.8);
    }
  }
  const pages = host.querySelectorAll(".ritual>div");
  const timeline = gsap.timeline({
    defaults: { ease: "sine.inOut" },
    scrollTrigger: {
      trigger: host,
      start: "top top",
      end: () => "+=" + (host.offsetHeight - cover.offsetHeight),
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: ({ progress }) => {
        if (progress > 0.32) paint();
      },
    },
  });
  light.wash = light.wave = 0;
  timeline
    .to(
      ".cover h1,.baseline",
      { autoAlpha: 0, yPercent: -20, duration: 0.48 },
      0,
    )
    .to(".fluid", { "--shade": 0, duration: 0.6 }, 0)
    .fromTo(
      grain,
      { xPercent: 10, opacity: 0 },
      { xPercent: 0, opacity: 1, duration: 0.55 },
      2.5,
    )
    .to(grain, { xPercent: -10, opacity: 0, duration: 0.55 }, 3.2)
    .to(".wash", { opacity: 1, duration: 0.85 }, 0)
    .to(light, { wash: 1, duration: 0.85 }, 0)
    .to(pose, { turn: 1, duration: 1 }, 0)
    .to(
      ".hero-pack",
      {
        x: () => innerWidth * (mobile() ? 0.035 : 0.215),
        y: () =>
          mobile() ? cover.clientHeight * 0.095 : cover.clientHeight * 0.025,
        rotation: -12,
        scale: () => (mobile() ? 0.8 : 0.95),
        duration: 1,
      },
      0,
    )
    .from(".ritual i", { yPercent: 110, stagger: 0.07, duration: 0.38 }, 0.42)
    .to(pose, { open: 1, duration: 0.82 }, 1.23)
    .to(".hero-pack", { rotation: -4, duration: 0.85 }, 1.23)
    .to(light, { wave: 1, duration: 1.6, ease: "none" }, 2.32)
    .to(".wash", { backgroundColor: "#031e17", duration: 0.45 }, 2.32)
    .to(pose, { open: 0, duration: 0.6 }, 2.6)
    .to(
      ".hero-pack",
      { rotation: -20, scale: () => (mobile() ? 0.68 : 0.76), duration: 0.75 },
      2.58,
    )
    .to(
      ".hero-pack",
      {
        x: () => innerWidth * (mobile() ? -0.255 : 0.065),
        rotation: -9,
        scale: () => (mobile() ? 0.39 : 0.46),
        y: () => cover.clientHeight * 0.195,
        duration: 0.72,
      },
      3.42,
    )
    .from(".milk-film", { clipPath: "inset(100% 0 0 0)", duration: 0.6 }, 3.48)
    .to(
      pose,
      { frame: 47, ease: "none", duration: 1.43, onUpdate: paint },
      3.62,
    );
  pages.forEach((page, i) => {
    timeline.from(
      page,
      { autoAlpha: 0, y: 24, duration: 0.3 },
      [0.4, 1.56, 2.76, 3.76][i],
    );
    if (i < 3)
      timeline.to(
        page,
        { autoAlpha: 0, y: -26, duration: 0.27 },
        [1.28, 2.22, 3.43][i],
      );
  });
  gsap.from(".details-strip figure", {
    xPercent: 24,
    clipPath: "inset(0 100% 0 0)",
    stagger: 0.11,
    scrollTrigger: {
      trigger: ".details-strip",
      start: "top 95%",
      end: "center 55%",
      scrub: true,
    },
  });
  gsap.from(".milk-end img:last-of-type", {
    yPercent: 20,
    rotation: -12,
    scrollTrigger: {
      trigger: ".milk-end",
      start: "top bottom",
      end: "center center",
      scrub: true,
    },
  });
  return pose;
}
