import Link from "next/link";
import Crumbs from "@/components/Crumbs";
import Reveal from "@/components/Reveal";
import Close from "@/components/Close";
import { site, photo } from "@/lib/content";

export const metadata = { title: { absolute: "Gallery | IFOURHUB, Taliparamba" }, alternates: { canonical: "/gallery" }, description: "Inside IFOURHUB in Taliparamba, Kannur: the shop, the counter and the range of phones, watches and accessories." };

const shop = [
  { src: "/img/ig-front.webp", alt: "The IFOURHUB shop front in Taliparamba", cap: "The shop, Taliparamba town", w: 364, h: 356 },
  { src: "/img/ig-counter.webp", alt: "At the IFOURHUB counter", cap: "At the counter", w: 300, h: 280 },
];
const range = [
  { ...photo.newPhones, cap: "New iPhones" },
  { ...photo.preowned, cap: "Pre-owned iPhones" },
  { ...photo.watches, cap: "Premium watches" },
  { ...photo.smartwatch, cap: "Smartwatches" },
  { ...photo.audio, cap: "Earbuds and audio" },
  { ...photo.cases, cap: "Cases and screen glass" },
  { ...photo.repair, cap: "Repairs, down to the chip" },
  { ...photo.family, cap: "Phones, watches and audio" },
];

export default function Gallery() {
  return (
    <>
      <header className="wrap phead">
        <Crumbs items={[["/", "Home"], ["/gallery", "Gallery"]]} />
        <div className="phead__row">
          <h1 className="display">Inside IFOURHUB.</h1>
          <p className="lead">The shop in {site.town}, and the range we keep on the shelves. Follow us on Instagram for what arrived this week.</p>
        </div>
      </header>
      <section className="wrap section gal" aria-labelledby="g-shop">
        <h2 id="g-shop" className="h2">The shop.</h2>
        <div className="gal__shop">
          {shop.map((p, i) => (
            <Reveal key={p.src} className="gal__item" delay={i * 90}>
              <figure style={{ aspectRatio: `${p.w} / ${p.h}` }}><img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" /></figure>
              <figcaption>{p.cap}</figcaption>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="wrap section gal" aria-labelledby="g-range">
        <h2 id="g-range" className="h2">The range.</h2>
        <div className="gal__grid">
          {range.map((p, i) => (
            <Reveal key={p.src} className="gal__item" delay={(i % 4) * 70}>
              <figure><img src={p.src} alt={p.alt} loading="lazy" /></figure>
              <figcaption>{p.cap}</figcaption>
            </Reveal>
          ))}
        </div>
        <p className="fine" style={{ marginTop: "1.5rem" }}>Range photographs are stock images that show the kind of products we sell. Ask on WhatsApp for photos of the actual item.</p>
        <div className="value__actions" style={{ marginTop: "2rem" }}>
          <a className="btn btn--lime" href={site.instagram} target="_blank" rel="noopener">See more on Instagram</a>
          <Link className="link" href="/contact">Visit the shop</Link>
        </div>
      </section>
      <Close />
    </>
  );
}
