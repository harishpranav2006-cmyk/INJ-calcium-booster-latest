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
export const metadata = { title: "Nutrition Facts | INJ Exports" };
export default function Page() {
  return (
    <main>
      <section id="nutrition" className="aqua-band">
        <div className="wrap band split">
          <div>
            <small>Inside the mix</small>
            <h1 className="page-title">Nutrition facts.</h1>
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
    </main>
  );
}
