import Image from "next/image";
import Link from "next/link";

export default function Founder() {
  return (
    <section id="about" className="founder" aria-labelledby="founder-name">
      <figure>
        <Image
          src="/assets/founder.webp"
          alt="Jaisankar S at his desk"
          fill
          sizes="(max-width: 767px) 85vw, 36vw"
          unoptimized
        />
      </figure>
      <div>
        <span className="eyebrow">About INJ Exports</span>
        <h2 id="founder-name">Jaisankar S</h2>
        <strong>Founder, INJ Exports</strong>
        <p>
          Jaisankar brings 20 years of experience in the garment industry to INJ
          Exports, alongside three years in exports and four in marketing. He
          holds a Diploma in Apparel Manufacturing Technology.
        </p>
        <p>
          His vision for INJ Exports pairs quality products with practical
          education. He wants people on his team to learn how to lead others and
          build businesses of their own.
        </p>
        <Link href="/about">
          Read the founder’s story <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
