import { SupportEmail } from "./frame";
import Preparation from "./preparation";
import { Studio, Film, Coverage } from "./studio";
import { Buy, Motion } from "./store";
import { People, Enquiry } from "./interactive";
import Tour from "./tour";
import config from "../public/data/site-config.json";
const { product } = config;
const divisions = [
  ["calcium-booster", "Calcium Booster", "Health & Nutrition"],
  ["apparels", "Apparels", "Fashion & Textiles"],
  ["education", "Education", "Education & Skill Development"],
  ["leadership", "Leadership", "Leadership & Business Development"],
];
const nutrition = [
  ["Energy", "244.5 kcal"],
  ["Carbohydrate", "26.53 g"],
  ["Protein", "10.23 g"],
  ["Fat", "10.23 g"],
  ["Calcium", "638.5 mg"],
  ["Magnesium", "96.5 mg"],
  ["Potassium", "607.8 mg"],
  ["Iron", "Approx. 35.5 mg"],
  ["Phosphorus", "247.4 mg"],
  ["Zinc", "2.03 mg"],
  ["Vitamin C", "0.25 mg"],
  ["Vitamin D", "29.25 mcg + milk content"],
];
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
export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Motion />
      <section className="hero">
        <Film />
        <div className="wrap">
          <div className="intro">
            <small>INJ Exports · Health &amp; Nutrition</small>
            <h1>
              <span>INJ Calcium</span> <span>Booster</span>
            </h1>
            <p className="phrase">A simple addition to your morning milk.</p>
            <div className="actions">
              <a className="btn" href="#product">
                Shop now · ₹{product.price}
              </a>
            </div>
          </div>
        </div>
      </section>
      <div className="facts">
        <div className="wrap">
          <div>
            <b>25 g</b> powder
          </div>
          <div>
            <b>250 ml</b> milk
          </div>
          <div>
            <b>10</b> portions per pack
          </div>
          <a href="#nutrition">Nutrition facts ↗</a>
        </div>
      </div>
      <section className="pdp-band" id="product">
        <div className="wrap band order-panel">
          <Studio />
          <div className="order-copy">
            <small>Nutrition powder · 250 g</small>
            <h2>INJ Calcium Booster</h2>
            <p>
              Mix 25 g of powder with 250 ml of milk. Each pack makes ten
              servings.
            </p>
            <div className="purchase">
              ₹{product.price} <span>per pack</span>
            </div>
            <Buy />
            <p className="shipping">Delivery across Tiruvannamalai district</p>
            <a className="under" href="#nutrition">
              View nutrition facts ↓
            </a>
          </div>
        </div>
      </section>
      <Preparation />
      <section id="nutrition" className="aqua-band">
        <div className="wrap band split">
          <div>
            <small>Inside the mix</small>
            <h2>Nutrition facts.</h2>
            <div className="minerals">
              {[nutrition[4], nutrition[2], nutrition[5]].map(
                ([name, value]) => (
                  <div key={name}>
                    <b>{value}</b>
                    <span>{name}</span>
                  </div>
                ),
              )}
            </div>
            <p>
              Values from the INJ guide for 25 g of powder mixed with 250 ml of
              milk.
            </p>
            <a className="under" href="/assets/guide.webp">
              Open nutrition label ↗
            </a>
          </div>
          <table>
            <thead>
              <tr>
                <th>Nutrient</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {nutrition.map(([key, value]) => (
                <tr key={key}>
                  <th scope="row">{key}</th>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section id="customers" className="arch-band">
        <div className="wrap band">
          <div className="heading">
            <div>
              <small>Who it’s for</small>
              <h2>Life in motion.</h2>
            </div>
            <p>
              From morning stretches to track practice, everyone starts the day
              differently.
            </p>
          </div>
          <People />
        </div>
      </section>
      <section id="divisions" className="mint-band">
        <div className="wrap band">
          <div className="section-head">
            <small>INJ Exports</small>
            <h2>Our divisions</h2>
          </div>
          <div className="divisions">
            {divisions.map(([id, name, desc], i) => (
              <article key={id} id={id}>
                <div className="division-photo">
                  <img
                    loading="lazy"
                    width="900"
                    height="720"
                    src={
                      "/assets/" +
                      [5946720, 7679720, 5212345, 3184291][i] +
                      ".jpg"
                    }
                    alt={
                      [
                        "Milk being poured into a glass",
                        "Browsing a collection of garments",
                        "Teacher leading a classroom lesson",
                        "Team discussing plans around a table",
                      ][i]
                    }
                  />
                </div>
                <h3>INJ {name}</h3>
                <span className="division-tag">{desc}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="story-band" id="about">
        <div className="wrap band">
          <div className="split">
            <img
              className="portrait"
              src="/assets/founder.webp"
              loading="lazy"
              alt="Jaisankar S, founder of INJ Exports"
            />
            <div>
              <small>Founder – INJ EXPORTS</small>
              <h2>JAISANKAR S</h2>
              <strong>
                Entrepreneur | Business Builder | Leadership Development
              </strong>
              <p>
                Jaisankar S is an entrepreneur and business development
                professional with 20 years of experience in the garment
                industry, 3 years of export experience and 4 years of marketing
                experience.
              </p>
              <p>
                With a Diploma in Apparel Manufacturing Technology, he brings
                practical industry knowledge and entrepreneurial vision to
                business development.
              </p>
              <p>
                His vision is to empower people through quality products,
                practical education, entrepreneurship and leadership. He
                believes that sustainable business growth comes from developing
                people, building strong teams and creating opportunities.
              </p>
            </div>
          </div>
          <div className="quote-card">
            <blockquote>
              “Success is not just about building a business. It is about
              building people who can build businesses and create a better
              future.”
            </blockquote>
            <small>
              JAISANKAR S – BUILD PEOPLE. BUILD BUSINESS. BUILD FUTURE.
            </small>
          </div>
        </div>
      </section>
      <section id="contact" className="contact-band">
        <div className="wrap band split">
          <div>
            <small>Customer care</small>
            <h2>Delivery across Tiruvannamalai.</h2>
            <p>
              We serve every town and village in Tiruvannamalai district, Tamil
              Nadu.
            </p>
            <Coverage />
            <p className="office-card">
              <strong>Vellore office</strong>
              <br />
              1st Floor, Guna Topview Complex, M.C. Road, Sathiyamangalam
              Village &amp; Post, Anaicut Block, Vellore, Tamil Nadu 632114.
            </p>
          </div>
          <div className="enquiry-card">
            <h3>Delivery, partnerships &amp; feedback</h3>
            <p>
              Email <SupportEmail /> or save an enquiry below.
            </p>
            <Enquiry />
          </div>
        </div>
      </section>
      <section className="deep faq-band" id="faq">
        <div className="wrap band split">
          <div>
            <small>Customer guide</small>
            <h2>Before you buy.</h2>
            <p>
              Check the original nutrition guide in English or Tamil. You can
              check your quantity, subtotal and delivery address before placing
              an order.
            </p>
            <div className="actions">
              <a className="under" href="/assets/guide.webp">
                English ↗
              </a>
              <a
                className="under"
                href="/assets/preparation-nutrition.webp"
                lang="ta"
              >
                தமிழ் ↗
              </a>
            </div>
          </div>
          <div className="faq-list">
            {[
              [
                "How much does a pack cost?",
                "One 250 g pack costs ₹" +
                  product.price +
                  ". Each pack makes ten 25 g portions.",
              ],
              [
                "How do I mix INJ Calcium Booster?",
                "Add 250 ml of milk to 25 g of powder and stir thoroughly.",
              ],
              [
                "Can I pay online?",
                "Orders are saved locally for review. Online payment and automatic dispatch are unavailable.",
              ],
              [
                "Is delivery available in my area?",
                "We deliver to every town and village in Tiruvannamalai district, Tamil Nadu.",
              ],
            ].map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section id="gallery" className="gallery-band tint">
        <details className="wrap">
          <summary>Explore the INJ showroom concept</summary>
          <Tour />
        </details>
      </section>
    </main>
  );
}
