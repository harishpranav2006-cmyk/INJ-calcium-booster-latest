import type { MetadataRoute } from "next";
import { site } from "./site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "product",
    "nutrition",
    "customers",
    "divisions",
    "about",
    "contact",
    "faq",
    "gallery",
  ].map((path) => ({ url: new URL("/" + path, site).href }));
}
