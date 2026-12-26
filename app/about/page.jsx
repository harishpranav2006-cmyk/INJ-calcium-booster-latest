import Image from "next/image";
import Link from "next/link";
import jar from "../../public/assets/inj-jar.jpg";
import styles from "./about.module.css";

export const metadata = { title: "About Calcium Booster | INJ Exports" };

export default function Page() {
  return (
    <main className={styles.about}>
      <section className={styles.intro}>
        <div className="wrap band split">
          <div>
            <small>Who We Are</small>
            <h1>Building Stronger Foundations for a Healthier Tomorrow.</h1>
            <p>
              At Calcium Booster, we believe that good health begins with strong
              foundations. Our goal is to make everyday bone-health support
              simple, accessible, and convenient.
            </p>
            <p>
              We are dedicated to providing a calcium-focused wellness product
              designed to support your daily nutritional needs and encourage a
              healthier lifestyle.
            </p>
          </div>
          <Image
            src={jar}
            alt="INJ Calcium Booster jar"
            sizes="(max-width: 800px) 90vw, 440px"
            className={styles.jar}
          />
        </div>
      </section>
      <div className="wrap band">
        <div className={styles.pair}>
          <section>
            <h2>Our Mission</h2>
            <p>
              We want to make it easy to include calcium in a familiar routine,
              like preparing a glass of milk with breakfast.
            </p>
          </section>
          <section>
            <h2>Our Vision</h2>
            <p>
              We envision a future where families have the knowledge and
              confidence to make bone health part of everyday life.
            </p>
          </section>
        </div>
        <section className={styles.why}>
          <h2>Why Choose Calcium Booster?</h2>
          <div>
            <p>
              Each 250 g jar makes ten servings. Mix 25 g of powder with 250 ml
              of milk for a drink you can prepare at home.
            </p>
            <Link className="under" href="/product#preparation">
              See how to prepare it ↗
            </Link>
          </div>
        </section>
        <section className={styles.commitment}>
          <h2>Our Commitment</h2>
          <div>
            <p>
              We’re committed to giving you clear information about what’s in
              each serving, how to prepare it, and where to turn with questions.
            </p>
            <Link className="under" href="/nutrition">
              View nutrition facts ↗
            </Link>
          </div>
        </section>
      </div>
      <section className={styles.belief}>
        <div className="wrap band">
          <h2>Our Belief</h2>
          <blockquote>“Stronger Bones. Healthier Lives.”</blockquote>
          <p>
            We believe that small steps towards better nutrition can contribute
            to a healthier future for you and your family.
          </p>
        </div>
      </section>
    </main>
  );
}
