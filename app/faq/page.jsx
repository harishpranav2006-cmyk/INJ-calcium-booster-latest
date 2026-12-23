import { questions } from "./questions";
export const metadata = { title: "Frequently Asked Questions | INJ Exports" };
export default function Page() {
  return (
    <main>
      <section className="deep faq-band" id="faq">
        <div className="wrap band split">
          <div>
            <small>Customer guide</small>
            <h1 className="page-title">Before you buy.</h1>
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
            {questions.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
