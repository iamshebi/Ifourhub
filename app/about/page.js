import Link from "next/link";
import Crumbs from "@/components/Crumbs";
import Reveal from "@/components/Reveal";
import Close from "@/components/Close";
import { site } from "@/lib/content";

export const metadata = { title: { absolute: "About IFOURHUB | Taliparamba, Kannur" }, alternates: { canonical: "/about" }, description: "IFOURHUB is a mobile and technology store in Taliparamba, Kannur, Kerala, for iPhones, Android phones, accessories, repairs and trade-in." };

const values = [
  ["Clear product details", "Storage, condition and battery health stated, so you know what you are choosing."],
  ["Personal assistance", "Help comparing models, setting up your phone and moving your data."],
  ["A local store", `In ${site.town} town, open every day.`],
  ["WhatsApp first", "Ask about anything on WhatsApp before you travel."],
];

export default function About() {
  return (
    <>
      <header className="wrap phead">
        <Crumbs items={[["/", "Home"], ["/about", "About"]]} />
        <div className="phead__row">
          <h1 className="display">Technology, thoughtfully chosen.</h1>
          <p className="lead">IFOURHUB is a mobile and technology store in Taliparamba, Kannur. We bring together new and pre-owned iPhones, Android phones and the accessories that make them yours, with repairs, trade-in and doorstep visits from the same team.</p>
        </div>
      </header>
      <section className="wrap section about">
        <Reveal className="about__img r3d"><figure><img src="/img/ig-counter.webp" alt="At the IFOURHUB counter" loading="lazy" /></figure></Reveal>
        <div>
          <p className="lead">Whether you are choosing your next iPhone, comparing Android phones or need help with the one you have, our aim is to make it clear, convenient and personal.</p>
          <ul className="spec" style={{ marginTop: "2rem" }}>{values.map(([k, v], i) => <Reveal as="li" className="r3d" key={k} delay={i * 60}><span className="k">{k}</span><p>{v}</p></Reveal>)}</ul>
          <div className="value__actions"><Link className="btn btn--lime" href="/contact">Visit the shop</Link><Link className="link" href="/shop">Browse the range</Link></div>
        </div>
      </section>
      <p className="wrap fine">IFOURHUB is an independent store. Apple, iPhone and other brand names belong to their owners.</p>
      <Close />
    </>
  );
}
