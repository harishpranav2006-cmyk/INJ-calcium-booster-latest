import Preparation from "../preparation";
import { Studio } from "../studio";
import { Buy } from "../store";
import Link from "next/link";
import config from "../../public/data/site-config.json";
const { product } = config;
const schema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.name,
  sku: product.id,
  brand: { "@type": "Brand", name: "INJ Exports" },
  description: "250 g calcium powder for mixing with milk.",
  offers: {
    "@type": "Offer",
    price: product.price,
    priceCurrency: "INR",
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Tiruvannamalai district, Tamil Nadu",
    },
  },
};
export const metadata = {
  title: "INJ Calcium Booster & Preparation | INJ Exports",
};
export default function Page() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />{" "}
      <section className="pdp-band" id="product">
        <div className="wrap band order-panel">
          <Studio />
          <div className="order-copy">
            <small>Nutrition powder · 250 g</small>
            <h1 className="page-title">INJ Calcium Booster</h1>
            <p>
              Mix 25 g of powder with 250 ml of milk. Each pack makes ten
              servings.
            </p>
            <div className="purchase">
              ₹{product.price} <span>per pack</span>
            </div>
            <Buy />
            <p className="shipping">Delivery across Tiruvannamalai district</p>
            <Link className="under" href="/nutrition">
              View nutrition facts &rarr;
            </Link>
          </div>
        </div>
      </section>
      <Preparation />
    </main>
  );
}
