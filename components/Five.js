import Link from "next/link";
import Reveal from "./Reveal";
import { WhatsApp, Chevron } from "./Icons";
import { wa } from "@/lib/content";

// The one loud moment: the free 5 km doorstep offer on full-bleed brand lime.
export default function Five() {
  return (
    <section className="five" aria-labelledby="five-title">
      <svg className="five__ring" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="49" className="is-main" /><circle cx="50" cy="50" r="36" /><circle cx="50" cy="50" r="22" />
      </svg>
      <div className="wrap five__in">
        <Reveal className="r3d"><p className="five__num" aria-hidden="true">5<small>km</small></p></Reveal>
        <div>
          <p className="five__k">Around our shop in Taliparamba</p>
          <h2 id="five-title">Every service comes to your door. The visit is free.</h2>
          <p>Repairs, phone delivery, setup, trade-in checks and accessories. You pay only for what you choose, agreed on WhatsApp first.</p>
          <ul><li>Repairs</li><li>Delivery</li><li>Setup and transfer</li><li>Trade-in check</li><li>Glass fitting</li></ul>
          <div className="five__actions">
            <a className="btn btn--solid" href={wa("Hello IFOURHUB, I would like to book a free doorstep visit.\nWhat I need:\nMy area:")} target="_blank" rel="noopener" data-track="doorstep_book"><WhatsApp className="btn__icon" />Book a free visit</a>
            <Link className="link" href="/free-doorstep">Check if you are inside 5 km<Chevron /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
