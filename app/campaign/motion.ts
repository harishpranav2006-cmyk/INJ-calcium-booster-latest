import { journey } from "./journey";
import { chapterCamera } from "./scroll-scenes";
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

function revealAudience(tl: gsap.core.Timeline, article: Element, at: number) {
  tl.from(
    article.querySelectorAll(
      ".audience-heading .eyebrow, .audience-heading span",
    ),
    {
      x: -44,
      y: 18,
      rotationY: 34,
      transformPerspective: 850,
      opacity: 0,
      stagger: 0.07,
      duration: 0.55,
      ease: "power3.out",
    },
    at,
  )
    .from(
      article.querySelector(".audience-copy p"),
      {
        x: 42,
        y: 14,
        opacity: 0,
        duration: 0.58,
        ease: "power3.out",
      },
      at + 0.1,
    )
    .from(
      article.querySelector(".meter div"),
      {
        scaleX: 0,
        transformOrigin: "left",
        duration: 0.58,
        ease: "power2.out",
      },
      at + 0.23,
    );
}

export function useCampaignMotion(
  root: RefObject<HTMLDivElement | null>,
  light: Light,
) {
  useGSAP(
    () => {
      const el = root.current!;
      const nav = el.querySelector<HTMLElement>(".campaign-nav")!;
      const media = gsap.matchMedia();
      media.add("(max-width: 899px), (prefers-reduced-motion: reduce)", () => {
        const syncNav = (trigger: ScrollTrigger) => {
          nav.dataset.blue = String(trigger.progress > 0);
        };
        ScrollTrigger.create({
          trigger: el.querySelector(".steps article:last-child"),
          start: () => "top " + nav.offsetHeight,
          end: "max",
          onUpdate: syncNav,
          onRefresh: syncNav,
        });
        return () => {
          delete nav.dataset.blue;
        };
      });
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
        const pose = journey(el, light);
        const stop = startTurntable(el, pose, (paused) => {
          holding = paused;
          float.paused(paused);
        });
        ScrollTrigger.create({
          trigger: ".cover",
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => float.paused(holding || !self.isActive),
        });
        el.querySelectorAll(".lifestyle-stage").forEach((target) =>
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

        gsap.from(".story-deck", {
          y: 48,
          rotationX: -12,
          transformPerspective: 1100,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".voices", start: "top 80%", once: true },
        });
        el.querySelectorAll(".copy h2,.voices h2").forEach((target) => {
          gsap.from(target, {
            y: 32,
            opacity: 0,
            duration: 0.7,
            scrollTrigger: { trigger: target, start: "top 93%", once: true },
          });
        });
        return () => {
          pose.dispose();
          stop();
          dispose();
        };
      });
      media.add(
        "(max-width: 899px) and (prefers-reduced-motion: no-preference)",
        () => {
          el.querySelectorAll(".story article").forEach((article) => {
            const entrance = gsap
              .timeline({
                scrollTrigger: {
                  trigger: article,
                  start: "top 94%",
                  end: "top 42%",
                  scrub: 0.35,
                },
              })
              .from(article.querySelector(".audience-photo"), {
                rotationY: -32,
                scale: 0.84,
                transformPerspective: 900,
                opacity: 0.3,
                duration: 1,
              })
              .from(
                article.querySelector(".audience-photo img"),
                { scale: 1.22, duration: 1.1, ease: "power2.out" },
                0,
              );
            revealAudience(entrance, article, 0.12);
          });
        },
      );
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
          story.classList.add("pinned");
          const articles = story.querySelectorAll("article");
          const headings = story.querySelectorAll(".audience-heading");
          const panels = story.querySelectorAll(".audience-photo");
          const copies = story.querySelectorAll(".audience-copy");
          gsap.set(panels, { transformPerspective: 1100 });
          gsap.set(Array.from(headings).slice(1), { autoAlpha: 0 });
          const entrance = gsap.timeline({
            scrollTrigger: {
              trigger: story,
              start: "top 88%",
              end: "top 7%",
              scrub: 0.35,
            },
          });
          entrance
            .from(
              panels[0].querySelector("img"),
              { scale: 1.3, duration: 1.1, ease: "power2.out" },
              0,
            )
            .from(
              story.querySelector(".story-art"),
              { y: 65, scale: 0.65, opacity: 0, duration: 0.7 },
              0.34,
            );
          revealAudience(entrance, articles[0], 0.16);
          gsap.set(Array.from(copies).slice(1), { autoAlpha: 0 });
          gsap.set(Array.from(panels).slice(1), {
            autoAlpha: 0,
            rotationY: -65,
            xPercent: -18,
            scale: 0.76,
          });
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: story,
              pin: true,
              start: "top top",
              end: "+=125%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });
          chapters.slice(1).forEach((next, i) => {
            const at = i * 1.6 + 0.5;
            if (next === chapters[chapters.length - 1]) {
              tl.eventCallback("onUpdate", () => {
                const blue = String(tl.time() >= at + 0.4);
                if (nav.dataset.blue !== blue) nav.dataset.blue = blue;
              });
            }
            tl.to(headings[i], { x: -36, autoAlpha: 0, duration: 0.38 }, at)
              .to(copies[i], { x: 36, autoAlpha: 0, duration: 0.38 }, at)
              .to(
                panels[i],
                {
                  rotationY: 54,
                  xPercent: 10,
                  scale: 0.8,
                  autoAlpha: 0,
                  duration: 0.62,
                  ease: "power2.inOut",
                },
                at,
              )
              .to(
                panels[i + 1],
                {
                  rotationY: 0,
                  xPercent: 0,
                  scale: 1,
                  autoAlpha: 1,
                  duration: 0.84,
                  ease: "power3.out",
                },
                at + 0.3,
              )
              .from(
                panels[i + 1].querySelector("img"),
                { scale: 1.32, duration: 1.1, ease: "power2.out" },
                at + 0.28,
              )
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
                ".chapter-pack",
                {
                  rotation: i === 0 ? 9 : -6,
                  yPercent: i === 0 ? -3 : 1,
                  duration: 1,
                },
                at,
              )
              .set(
                [headings[i + 1], copies[i + 1]],
                { autoAlpha: 1 },
                at + 0.4,
              );
            revealAudience(tl, articles[i + 1], at + 0.4);
          });
          tl.to({}, { duration: 0.45 });
          const stopCamera = chapterCamera(story, tl);
          return () => {
            cta.removeEventListener("pointerenter", enter);
            cta.removeEventListener("pointerleave", leave);
            delete nav.dataset.blue;
            stopCamera();
            story.classList.remove("pinned");
            gsap.ticker.remove(tick);
            lenis.destroy();
            el.removeEventListener("pointermove", move);
          };
        },
      );
      return () => {
        disposed = true;
        media.revert();
      };
    },
    { scope: root },
  );
}
