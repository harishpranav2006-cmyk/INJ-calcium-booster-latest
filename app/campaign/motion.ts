import { chapterCamera, galleryScroll } from "./scroll-scenes";
import { startTurntable } from "./turntable";
import { opening } from "./opening";
import type { Light } from "./FluidCanvasBackground";
import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { chapters } from "./content";
gsap.registerPlugin(useGSAP, ScrollTrigger);

export function useCampaignMotion(
  root: RefObject<HTMLDivElement | null>,
  light: Light,
) {
  useGSAP(
    () => {
      const el = root.current!;
      const media = gsap.matchMedia();
      let disposed = false;
      document.fonts.ready.then(() => {
        if (!disposed) ScrollTrigger.refresh();
      });
      ScrollTrigger.create({
        start: 12,
        end: "max",
        onUpdate: (self) => el.classList.toggle("scrolled", self.scroll() > 12),
        onToggle: (self) => el.classList.toggle("scrolled", self.scroll() > 12),
      });
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const dispose = opening(el, light);

        const float = gsap.to(".jar", {
          yPercent: -2,
          rotation: 2,
          duration: 3,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
        let holding = false;
        const stop = startTurntable(el, (paused) => {
          holding = paused;
          float.paused(paused);
        });
        ScrollTrigger.create({
          trigger: ".cover",
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => float.paused(holding || !self.isActive),
        });
        el.querySelectorAll(".lifestyle-stage, .showcase .window").forEach(
          (target) =>
            gsap.from(target, {
              clipPath: "inset(0 0 85% 0)",
              duration: 1,
              ease: "power3.out",
              scrollTrigger: { trigger: target, start: "top 90%", once: true },
            }),
        );
        gsap.from(".copy p,.copy .text-link", {
          opacity: 0,
          y: 22,
          stagger: 0.12,
          duration: 0.7,
          scrollTrigger: { trigger: ".copy", start: "top 76%", once: true },
        });
        gsap.from(".closing > img", {
          rotation: -8,
          scale: 0.8,
          yPercent: 12,
          scrollTrigger: {
            trigger: ".closing",
            start: "top 95%",
            end: "center 60%",
            scrub: 0.6,
          },
        });
        el.querySelectorAll(
          ".copy h2,.voices h2,.showcase h2,.closing h2",
        ).forEach((target) => {
          gsap.from(target, {
            y: 32,
            opacity: 0,
            duration: 0.7,
            scrollTrigger: { trigger: target, start: "top 93%", once: true },
          });
        });
        return () => {
          stop();
          dispose();
        };
      });
      media.add(
        "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
        () => {
          const lenis = new Lenis({ anchors: true, autoRaf: false });
          const tick = (seconds: number) => lenis.raf(seconds * 1000);
          lenis.on("scroll", ScrollTrigger.update);
          gsap.ticker.add(tick);
          const tilt = gsap.quickTo(".jar", "rotationY", {
            duration: 0.8,
          });
          const move = (e: PointerEvent) => {
            if (e.pointerType === "mouse" && !el.querySelector(".holding"))
              tilt(12 * (e.clientX / window.innerWidth - 0.5));
          };
          el.addEventListener("pointermove", move);
          const cta = el.querySelector<HTMLAnchorElement>(".cover .pill")!;
          const lift = gsap.quickTo(cta, "y", {
            duration: 0.35,
            ease: "power2.out",
          });
          const enter = () => lift(-4);
          const leave = () => lift(0);
          cta.addEventListener("pointerenter", enter);
          cta.addEventListener("pointerleave", leave);
          const story = el.querySelector<HTMLElement>(".story")!;
          const steps = Array.from(story.querySelectorAll("article"));
          story.classList.add("pinned");
          gsap.set(steps.slice(1), { autoAlpha: 0 });
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: story,
              pin: true,
              start: "top top",
              end: "+=190%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });
          steps.slice(1).forEach((step, i) => {
            const at = i * 1.6 + 0.5;
            const next = chapters[i + 1];
            tl.to(steps[i], { autoAlpha: 0, y: -40, duration: 0.4 }, at)
              .to(
                story,
                {
                  backgroundColor: next.color,
                  "--glow": next.glow,
                  duration: 0.86,
                  ease: "sine.inOut",
                },
                at,
              )
              .set(story, { color: next.ink }, at + 0.46)
              .to(
                ".studio-light",
                {
                  rotation: i === 0 ? 32 : -21,
                  scale: i === 0 ? 1.08 : 0.97,
                  duration: 1.1,
                  ease: "power2.inOut",
                },
                at,
              )
              .to(
                ".studio-light div",
                {
                  rotation: i === 0 ? -56 : 41,
                  duration: 1.17,
                  ease: "power2.inOut",
                },
                at,
              )
              .to(
                ".story-art",
                { "--shadow-scale": i === 0 ? 0.8 : 1.1, duration: 1 },
                at,
              )
              .to(
                ".chapter-pack",
                {
                  rotation: i === 0 ? 9 : -6,
                  yPercent: i === 0 ? -3 : 1,
                  duration: 1,
                },
                at,
              )
              .to(step, { autoAlpha: 1, duration: 0.35 }, at + 0.4)
              .from(
                step.children,
                { y: 36, opacity: 0, stagger: 0.09, duration: 0.45 },
                at + 0.4,
              );
          });
          tl.to({}, { duration: 0.45 });
          const stopCamera = chapterCamera(story, tl);
          return () => {
            cta.removeEventListener("pointerenter", enter);
            cta.removeEventListener("pointerleave", leave);
            stopCamera();
            story.classList.remove("pinned");
            gsap.ticker.remove(tick);
            lenis.destroy();
            el.removeEventListener("pointermove", move);
          };
        },
      );
      media.add(
        "(min-width: 900px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
        () => galleryScroll(el),
      );
      return () => {
        disposed = true;
        media.revert();
      };
    },
    { scope: root },
  );
}

export function useSlideMotion(
  root: RefObject<HTMLDivElement | null>,
  index: number,
  reviews: boolean,
) {
  useGSAP(
    () => {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reviews) {
        if (!reduce)
          gsap.from("figure", { xPercent: 18, opacity: 0, duration: 0.55 });
      } else {
        if (!reduce) {
          gsap.fromTo(
            ".detail-photo img",
            { scale: 1.09 },
            { scale: 1, duration: 0.85, ease: "power2.out", overwrite: true },
          );
        }
        gsap.to(".filmstrip", {
          xPercent: -100 * index,
          duration: reduce ? 0 : 0.7,
          overwrite: true,
          ease: "power3.out",
        });
      }
    },
    { scope: root, dependencies: [index, reviews] },
  );
}
