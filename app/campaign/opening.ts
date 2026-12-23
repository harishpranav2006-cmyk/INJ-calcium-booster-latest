import gsap from "gsap";
import type { Light } from "./FluidCanvasBackground";
import { powderScene } from "./powder";

export function opening(el: HTMLElement, light: Light) {
  const skip = el.querySelector<HTMLButtonElement>(".skip-intro")!;
  const pack = el.querySelector<HTMLElement>(".hero-pack")!;
  const powder = powderScene(el);
  let seen = false;
  try {
    seen = sessionStorage.getItem("inj:powder-intro") === "1";
  } catch {}
  if (seen || window.scrollY > 4 || location.hash) return powder.dispose;

  const clean = () => {
    skip.hidden = true;
    pack.classList.remove("separated");
    skip.removeEventListener("click", jump);
    window.removeEventListener("scroll", jump);
    window.removeEventListener("keydown", key);
  };
  const tl = gsap.timeline({
    paused: true,
    onComplete() {
      clean();
      try {
        sessionStorage.setItem("inj:powder-intro", "1");
      } catch {}
    },
  });
  const jump = () => {
    tl.progress(1);
  };
  const key = (e: KeyboardEvent) => {
    if (e.key === "Escape" || e.key === "Tab") jump();
  };
  function start() {
    pack.classList.remove("rotating");
    skip.hidden = false;
    skip.addEventListener("click", jump);
    window.addEventListener("scroll", jump, { once: true });
    window.addEventListener("keydown", key);
    tl.restart();
  }
  // The lid is masked from the same front view. No unverified threads or interior.
  tl.addLabel("emerge", 0)
    .fromTo(powder.play, { time: 0 }, { time: 4, ease: "none", duration: 4 }, 0)
    .fromTo(
      light,
      { intensity: 0.5, phase: 0 },
      { intensity: 1.1, phase: 1, duration: 1.6 },
      0,
    )
    .from(".ambient", { opacity: 0.12, duration: 1.45, ease: "sine.inOut" }, 0)
    .addLabel("spread", 0.7)
    .fromTo(
      ".fluid",
      { scale: 1.05 },
      { scale: 1, duration: 2.35, ease: "power2.out" },
      "spread",
    )
    .addLabel("jar", 1.46)
    .fromTo(
      ".assembly",
      {
        scale: 0.24,
        rotation: -14,
        rotationY: -28,
        opacity: 0,
        yPercent: 6,
      },
      {
        scale: 0.82,
        opacity: 1,
        rotation: 0,
        rotationY: 0,
        yPercent: 0,
        duration: 0.58,
        ease: "power3.out",
      },
      "jar",
    )
    .addLabel("lift", 1.82)
    .call(
      () => {
        pack.classList.add("separated");
      },
      [],
      "lift",
    )
    .to(
      ".jar-lid",
      {
        xPercent: () => (pack.clientWidth > innerWidth ? -15 : -32),
        yPercent: () => (pack.clientWidth > innerWidth ? -26 : -15),
        rotation: -10,
        duration: 0.36,
        ease: "power2.out",
      },
      "lift",
    )
    .addLabel("pour", 2.25)
    .to(light, { intensity: 1.16, duration: 0.4 }, "pour")
    .addLabel("close", 2.85)
    .to(
      ".jar-lid",
      {
        xPercent: 0,
        yPercent: 0,
        rotation: 0,
        duration: 0.27,
        ease: "power2.inOut",
      },
      "close",
    )
    .call(
      () => {
        pack.classList.remove("separated");
      },
      [],
      3.13,
    )
    .to(light, { intensity: 0.92, duration: 0.6 }, 2.88)
    .addLabel("reveal", 3.13)
    .to(
      ".assembly",
      {
        scale: 1,
        rotation: 6,
        duration: 0.84,
        ease: "power3.inOut",
      },
      "reveal",
    )
    .from(".hero-word", { autoAlpha: 0, duration: 0.22 }, 3.13)
    .set(".hero-word i", { visibility: "hidden" }, 3.35)
    .set(".shard", { visibility: "visible" }, 3.35)
    .to(
      ".shard",
      {
        xPercent: (i) => Math.cos(i * 2.4) * 145,
        yPercent: (i) => Math.sin(i * 2.4) * 86,
        rotation: (i) => ((i * 37) % 128) - 64,
        opacity: 0.42,
        duration: 0.22,
        stagger: { amount: 0.09, from: "center" },
        ease: "power2.out",
      },
      3.35,
    )
    .to(
      ".shard",
      {
        xPercent: 0,
        yPercent: 0,
        rotation: 0,
        opacity: 1,
        duration: 0.42,
        stagger: { amount: 0.11, from: "center" },
        ease: "power3.inOut",
      },
      3.67,
    )
    .set(".shard", { visibility: "hidden" }, 4.21)
    .set(".hero-word i", { visibility: "visible" }, 4.21)
    .from(
      ".campaign-nav,.baseline > *",
      { autoAlpha: 0, y: 12, duration: 0.43, stagger: 0.065 },
      3.28,
    );
  tl.timeScale(0.8);
  start();
  return () => {
    clean();
    powder.dispose();
  };
}
