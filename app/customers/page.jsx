import { People } from "../interactive";
export const metadata = { title: "Who It Is For | INJ Exports" };
export default function Page() {
  return (
    <main>
      <section id="customers" className="arch-band">
        <div className="wrap band">
          <div className="heading">
            <div>
              <small>Who it’s for</small>
              <h1 className="page-title">Life in motion.</h1>
            </div>
            <p>
              From morning stretches to track practice, everyone starts the day
              differently.
            </p>
          </div>
          <People />
        </div>
      </section>
    </main>
  );
}
