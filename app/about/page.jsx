export const metadata = { title: "Our Story | INJ Exports" };
export default function Page() {
  return (
    <main>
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
              <h1 className="page-title">JAISANKAR S</h1>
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
    </main>
  );
}
