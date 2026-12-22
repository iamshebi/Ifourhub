"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { WhatsApp, Chevron } from "./Icons";
import Magnetic from "./Magnetic";
import OpenNow from "./OpenNow";
import { site, wa, msg } from "@/lib/content";

const LogoScene = dynamic(() => import("./three/LogoScene"), { ssr: false, loading: () => <div className="gl" /> });

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="aura hero__aura" aria-hidden="true"><i /><i /><i /></div>
      <LogoScene className="hero__gl" />
      <div className="wrap hero__inner">
        <h1 id="hero-title" className="display hero__title">
          <span className="line"><span style={{ "--d": "300ms" }}>The iPhone shop</span></span>
          <span className="line"><span style={{ "--d": "420ms" }}>that comes to you.</span></span>
        </h1>
        <div className="hero__aside">
          <p>New and pre-owned iPhones, accessories and repairs in Taliparamba. Within 5 km of the shop, every service comes to your door free.</p>
          <div className="hero__actions">
            <Magnetic><a className="btn btn--lime" href={wa(msg.visit)} target="_blank" rel="noopener"><WhatsApp className="btn__icon" />Book a doorstep visit</a></Magnetic>
            <Link className="link" href="/shop">See what's in stock<Chevron /></Link>
          </div>
        </div>
        <dl className="facts">
          <div><dt>Shop</dt><dd>{site.town}, Kannur</dd></div>
          <div><dt>Today</dt><dd><OpenNow /></dd></div>
          <div><dt>Doorstep visits</dt><dd>Free within 5 km</dd></div>
        </dl>
      </div>
      <div className="hero__scroll" aria-hidden="true"><span /></div>
    </section>
  );
}
