import "@fontsource/anton/latin-400.css";
import { site } from "./site";
import Campaign from "./campaign/Campaign";
import "./campaign/home.css";
import "./campaign/shop.css";

export const metadata = {
  metadataBase: site,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "INJ Calcium Booster | INJ Exports",
    url: "/",
    images: [{ url: "/assets/pack.jpg", alt: "INJ Calcium Booster" }],
  },
  title: "INJ Calcium Booster | INJ Exports",
  description:
    "Explore INJ Calcium Booster, a 250 g nutrition powder for your morning milk. Discover preparation, portion sizes and nutrition facts.",
};

export default function Home() {
  const phone = process.env.INJ_WHATSAPP_NUMBER?.replace(/^\+/, "");
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: "INJ Calcium Booster",
            brand: { "@type": "Brand", name: "INJ Exports" },
            image: new URL("/assets/product.png", site).href,
            description: metadata.description,
          }),
        }}
      />
      <Campaign
        whatsapp={phone && /^[1-9]\d{7,14}$/.test(phone) ? phone : undefined}
      />
    </>
  );
}
