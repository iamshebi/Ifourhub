"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { WhatsApp, Chevron } from "./Icons";
import Mark from "./Mark";
import OpenNow from "./OpenNow";
import HeroServices from "./HeroServices";
import { site, wa } from "@/lib/content";

const PhoneScene = dynamic(() => import("./three/PhoneScene"), { ssr: false, loading: () => <div className="gl" /> });

export default function Hero() {
  return (
    <section className="hero hero--v5" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="hero__brand"><Mark draw size={30} /><span>IFOURHUB, Taliparamba</span></p>
          <h1 id="hero-title" className="hero__h1">
            <span className="line"><span style={{ "--d": "250ms" }}>Skip the shop.</span></span>
            <span className="line"><span style={{ "--d": "380ms" }}>The shop comes</span></span>
            <span className="line"><span style={{ "--d": "510ms" }}>to you.</span></span>
          </h1>
          <p className="hero__sub">Every service, at your door. Free within 5 km.</p>
          <p className="hero__body">New and pre-owned iPhones, Android phones, accessories, repairs and trade-in, delivered and fixed where you are.</p>
          <div className="hero__actions">
            <a className="btn btn--solid" href={wa("Hello IFOURHUB, I would like to book a free doorstep visit.\nWhat I need:\nMy area:")} target="_blank" rel="noopener" data-track="doorstep_book"><WhatsApp className="btn__icon" />Book a free visit</a>
            <Link className="link" href="/shop">Shop phones<Chevron /></Link>
          </div>
        </div>
        <div className="hero__stage">
          <PhoneScene mode="hero" className="hero__phone" />
        </div>
      </div>
      <HeroServices />
      <div className="wrap">
        <dl className="facts">
          <div><dt>Shop</dt><dd>{site.town}, Kannur</dd></div>
          <div><dt>Today</dt><dd><OpenNow /></dd></div>
          <div><dt>Doorstep</dt><dd>Free within 5 km</dd></div>
        </dl>
      </div>
    </section>
  );
}
