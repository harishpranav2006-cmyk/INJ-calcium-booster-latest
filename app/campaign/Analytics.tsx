"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

const ga = process.env.NEXT_PUBLIC_GA4_ID;
const pixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const key = "inj:analytics";
type Pixel = ((...args: unknown[]) => void) & {
  queue: unknown[][];
  callMethod?: (...args: unknown[]) => void;
  loaded: boolean;
  version: string;
};
declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: Pixel;
    _fbq?: Pixel;
  }
}
function gtag(...args: unknown[]) {
  // The tag library reads an Arguments object from the queue.
  if (!args.length) return;
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer?.push(arguments);
}
function init() {
  if (ga && !window.dataLayer) {
    window.dataLayer = [];
    gtag("js", new Date());
    gtag("config", ga, { send_page_view: false });
  }
  if (pixel && !window.fbq) {
    const fb: Pixel = Object.assign(
      (...args: unknown[]) => {
        if (fb.callMethod) fb.callMethod(...args);
        else fb.queue.push(args);
      },
      { queue: [] as unknown[][], loaded: true, version: "2.0" },
    );
    window.fbq = window._fbq = fb;
    fb("init", pixel);
  }
}
const events = {
  page_view: "PageView",
  add_to_cart: "AddToCart",
  begin_checkout: "InitiateCheckout",
  view_item: "ViewContent",
  generate_lead: "Lead",
  explore_product: "",
  product_benefits: "",
  gallery_interaction: "",
  testimonial_interaction: "",
  contact_click: "",
  whatsapp_click: "",
};
function track(event: keyof typeof events) {
  if (ga) gtag("event", event);
  if (pixel)
    window.fbq?.(
      events[event] ? "track" : "trackCustom",
      events[event] || event,
    );
}
export default function Analytics() {
  const path = usePathname();
  const [choice, setChoice] = useState<string | null>(null);
  useEffect(() => {
    if (!ga && !pixel) return;
    const timer = requestAnimationFrame(() => {
      try {
        setChoice(localStorage.getItem(key) || "ask");
      } catch {
        setChoice("ask");
      }
    });
    return () => cancelAnimationFrame(timer);
  }, []);
  function choose(value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {}
    setChoice(value);
  }
  useEffect(() => {
    if (choice !== "allow") return;
    init();
    track("page_view");
    if (path === "/" || path === "/product") track("view_item");
    function click(e: MouseEvent) {
      const a = (e.target as Element).closest("a");
      if (!a) return;
      if (a.matches(".baseline .pill")) track("explore_product");
      else if (a.pathname === "/contact" || a.hash === "#reach")
        track("contact_click");
      else if (a.hostname === "wa.me") track("whatsapp_click");
    }
    const add = () => track("add_to_cart");
    const checkout = () => track("begin_checkout");
    const lead = () => track("generate_lead");
    const gallery = (e: Event) =>
      track(
        (e.target as Element).closest(".voices")
          ? "testimonial_interaction"
          : "gallery_interaction",
      );
    const why = document.querySelector("#why");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          track("product_benefits");
          observer.disconnect();
        }
      },
      { rootMargin: "-20% 0px" },
    );
    if (why) observer.observe(why);
    document.addEventListener("click", click);
    document.addEventListener("inj:lead", lead);
    document.addEventListener("inj:add", add);
    document.addEventListener("inj:checkout", checkout);
    document.addEventListener("inj:slide", gallery);
    return () => {
      observer.disconnect();
      document.removeEventListener("click", click);
      document.removeEventListener("inj:lead", lead);
      document.removeEventListener("inj:add", add);
      document.removeEventListener("inj:checkout", checkout);
      document.removeEventListener("inj:slide", gallery);
    };
  }, [choice, path]);
  if (choice === "ask")
    return (
      <aside className="consent" aria-label="Analytics preferences">
        Allow {ga ? "Google Analytics" : ""}
        {ga && pixel ? " and " : ""}
        {pixel ? "Meta Pixel" : ""} to measure visits and interactions?{" "}
        <button onClick={() => choose("deny")}>Decline</button>
        <button onClick={() => choose("allow")}>Allow</button>
      </aside>
    );
  if (choice !== "allow") return null;
  return (
    <>
      {ga && (
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />
      )}
      {pixel && <Script src="https://connect.facebook.net/en_US/fbevents.js" />}
      <button
        className="consent-reset"
        onClick={() => {
          choose("deny");
          location.reload();
        }}
      >
        Disable analytics
      </button>
    </>
  );
}
