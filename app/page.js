import Link from "next/link";
import Hero from "@/components/Hero";
import WordReveal from "@/components/WordReveal";
import PhoneStory from "@/components/PhoneStory";
import MapStory from "@/components/MapStory";
import Marquee from "@/components/Marquee";
import Rail from "@/components/Rail";
import Reveal from "@/components/Reveal";
import Curtain from "@/components/Curtain";
import CountUp from "@/components/CountUp";
import OpenNow from "@/components/OpenNow";
import Finder from "@/components/Finder";
import Five from "@/components/Five";
import { readCatalog } from "@/lib/catalog";
import { WhatsApp, Chevron } from "@/components/Icons";
import { site, wa, msg, range } from "@/lib/content";

const picks = [
  ["black-wireless-earbuds-v2", "audio", "Wireless earbuds", "For calls, music and the gym."],
  ["magnetic-wireless-charger-v2", "accessories", "Magnetic chargers", "Snap on and charge."],
  ["black-smartwatch-v2", "wearables", "Smartwatches", "Set up with your phone before you leave."],
  ["rugged-protective-case-v2", "accessories", "Cases", "Clear, silicone, rugged and folio."],
  ["clear-screen-protector-v2", "accessories", "Screen glass", "Fitted while you wait."],
  ["portable-bluetooth-speaker-v2", "audio", "Speakers", "Portable sound for anywhere."],
  ["magnetic-power-bank-v2", "accessories", "Power banks", "Magnetic and high capacity."],
  ["white-over-ear-headphones-v2", "audio", "Headphones", "Over-ear and neckband."],
  ["suction-wireless-car-holder", "accessories", "Car accessories", "Mounts and car chargers."],
  ["mini-tripod-v2", "gadgets", "Stands and tripods", "For calls, content and the desk."],
];

export default function Home() {
  const have = new Set(readCatalog().products.map((p) => p.i));
  const shelf = picks.filter(([k]) => have.has(`${k}.webp`)).map(([k, d, name, line]) => ({ id: k, href: `/shop/${d}`, name, line, white: true, photo: { src: `/products/${k}.webp`, alt: name } }));
  return (
    <>
      <Hero />

      <section className="wrap statement" aria-label="About IFOURHUB">
        <WordReveal text="We sell new and pre-owned iPhones, Android phones and the accessories around them, repair the one you already have, and take your old phone in exchange. Within 5 km of the shop, all of it comes to your door, and the visit is free." />
      </section>

      <Five />

      <Finder />

      <PhoneStory />

      <Marquee rows={[["New iPhones", "Pre-owned", "Repairs", "Doorstep visits"], ["Trade-in", "Android", "Accessories", "Smartwatches"]]} />

      <Curtain tone="raised" className="section-pad">
        <Rail items={shelf.length >= 4 ? shelf : range} title="Range" />
      </Curtain>

      <MapStory />

      <Curtain className="section-pad" aria-labelledby="value-title">
        <div className="wrap value">
          <Reveal className="value__fig">
            <div className="aura value__aura" aria-hidden="true" />
            <div className="big" aria-hidden="true"><CountUp to={80} /><small>%</small></div>
            <h2 id="value-title" className="h3" style={{ marginTop: "1.5rem" }}>Up to 80% cash for your old device.</h2>
            <p>Send the model, storage and battery health, and we will reply with a value.</p>
          </Reveal>
          <div>
            <ul className="spec">
              {[
                ["Battery health, stated", "Every pre-owned iPhone is listed with its battery health and storage, so you know what you are buying."],
                ["Check it first", "Hold it and test it at the shop, or we bring it to your door before you pay."],
                ["Trade in", "Your current phone goes towards the next one, new or pre-owned."],
                ["EMI available", "Buy your next phone on easy monthly payments. Ask us for the plans on WhatsApp."],
                ["Delivery", "We deliver the phone to you, with accessories set up if you want."],
              ].map(([k, v], i) => (
                <Reveal as="li" key={k} delay={i * 70}><span className="k">{k}</span><p>{v}</p></Reveal>
              ))}
            </ul>
            <div className="value__actions">
              <a className="btn btn--lime" href={wa(msg.trade)} target="_blank" rel="noopener"><WhatsApp className="btn__icon" />Get a trade-in value</a>
              <Link className="link" href="/trade-in">Estimate online<Chevron /></Link>
              <a className="link" href={wa(msg.emi)} target="_blank" rel="noopener">Ask about EMI<Chevron /></a>
            </div>
          </div>
        </div>
      </Curtain>

      <Curtain tone="raised" className="section-pad" aria-labelledby="place-title">
        <div className="wrap place">
          <Reveal className="place__counter" delay={120}>
            <figure><img src="/img/ig-counter.webp" alt="At the IFOURHUB counter, holding a blue iPhone" loading="lazy" /></figure>
          </Reveal>
          <Reveal className="place__copy" delay={180}>
            <h2 id="place-title" className="h2">Or come and see us.</h2>
            <p className="lead">Try the phone in your hand before you decide. We are in {site.town} town.</p>
            <dl className="hours">
              {site.hours.map((h) => <div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>)}
            </dl>
            <p className="open-now"><OpenNow /></p>
            <div className="value__actions">
              <a className="btn btn--line" href={site.maps} target="_blank" rel="noopener">Get directions</a>
              <Link className="link" href="/contact">Contact details<Chevron /></Link>
            </div>
          </Reveal>
        </div>
      </Curtain>
    </>
  );
}
