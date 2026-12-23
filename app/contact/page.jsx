import { Coverage } from "../studio";
import { Enquiry } from "../interactive";
export const metadata = { title: "Contact & Delivery | INJ Exports" };
export default function Page() {
  return (
    <main>
      <section id="contact" className="contact-band">
        <div className="wrap band split">
          <div>
            <small>Customer care</small>
            <h1 className="page-title">Delivery across Tiruvannamalai.</h1>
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
            <Enquiry />
          </div>
        </div>
      </section>
    </main>
  );
}
