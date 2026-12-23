import Link from "next/link";
import Reveal from "./Reveal";
import { photo } from "@/lib/content";

const tiles = [
  { href: "/shop/iphones", title: "iPhone", line: "Current models, sealed in the box.", img: photo.newPhones },
  { href: "/shop/android", title: "Android", line: "Samsung, OnePlus, Xiaomi, Vivo, OPPO and more.", img: { src: "/img/android-phone.webp", alt: "An Android phone resting on a sofa" } },
  { href: "/pre-owned", title: "Pre-owned", line: "Listed with battery health and condition.", img: photo.preowned },
  { href: "/shop/accessories", title: "Accessories", line: "Cases, glass, chargers, cables and power.", img: { src: "/products/magnetic-power-bank-v2.webp", alt: "Magnetic power bank" }, white: true },
];

export default function Finder() {
  return (
    <section className="wrap section finder" aria-labelledby="finder-title">
      <h2 id="finder-title" className="h2">Find your next phone.</h2>
      <div className="finder__grid">
        {tiles.map((t, i) => (
          <Reveal key={t.href} className="unveil" delay={i * 90}>
            <Link href={t.href} className={`finder__tile ${t.img ? "" : "finder__tile--type"} ${t.white ? "is-white" : ""}`}>
              {t.img ? <img src={t.img.src} alt={t.img.alt} loading="lazy" /> : <span className="finder__word" aria-hidden="true">{t.title}</span>}
              <span className="finder__cap"><strong>{t.title}</strong><small>{t.line}</small></span>
            </Link>
          </Reveal>
        ))}
      </div>
      <ul className="trust" aria-label="Why customers buy from us">
        {["Battery health on every pre-owned phone", "Test it before you pay", "Repairs at the bench or your door", "EMI available on phones"].map((t, i) => (
          <Reveal as="li" className="r3d" key={t} delay={i * 70}>{t}</Reveal>
        ))}
      </ul>
    </section>
  );
}
