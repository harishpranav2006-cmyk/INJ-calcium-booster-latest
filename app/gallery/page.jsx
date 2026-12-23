import Tour from "../tour";
export const metadata = { title: "Showroom Gallery | INJ Exports" };
export default function Page() {
  return (
    <main>
      <section id="gallery" className="gallery-band tint">
        <div className="wrap">
          <Tour />
        </div>
      </section>
    </main>
  );
}
