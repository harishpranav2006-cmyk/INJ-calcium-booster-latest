const divisions = [
  ["calcium-booster", "Calcium Booster", "Health & Nutrition"],
  ["apparels", "Apparels", "Fashion & Textiles"],
  ["education", "Education", "Education & Skill Development"],
  ["leadership", "Leadership", "Leadership & Business Development"],
];
export const metadata = { title: "Our Divisions | INJ Exports" };
export default function Page() {
  return (
    <main>
      <section id="divisions" className="mint-band">
        <div className="wrap band">
          <div className="section-head">
            <small>INJ Exports</small>
            <h1 className="page-title">Our divisions</h1>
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
    </main>
  );
}
