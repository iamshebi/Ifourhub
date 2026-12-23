import Reveal from "@/components/Reveal";
import OpenNow from "@/components/OpenNow";
import { WhatsApp } from "@/components/Icons";
import { site, wa, msg } from "@/lib/content";

import Crumbs from "@/components/Crumbs";

export const metadata = { title: { absolute: "Contact IFOURHUB | Taliparamba, Kannur" }, alternates: { canonical: "/contact" }, description: "Find IFOURHUB in Taliparamba, Kannur, Kerala. Call, message on WhatsApp or get directions to the store." };

export default function Contact() {
  return (
    <>
      <header className="wrap phead">
        <Crumbs items={[["/", "Home"], ["/contact", "Contact"]]} />
        <div className="phead__row">
          <h1 className="display">Find the shop.</h1>
          <p className="lead">We are in {site.town} town, {site.district}. Open every day. <span className="open-now" style={{ display: "flex" }}><OpenNow /></span></p>
        </div>
      </header>
      <section className="wrap visit" aria-label="Map and contact">
        <Reveal className="map">
          <iframe title="IFOURHUB on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${site.lat},${site.lng}&z=16&output=embed`} />
        </Reveal>
        <Reveal delay={120}>
          <ul className="contact">
            <li><span>Address</span><p>{site.town}, {site.district} {site.postcode}<br /><small>Plus code {site.plus}</small></p></li>
            {site.hours.map((h) => <li key={h.days}><span>{h.days}</span><p>{h.time}</p></li>)}
            <li><span>WhatsApp</span><a href={wa(msg.hello)} target="_blank" rel="noopener">{site.waDisplay}</a></li>
            <li><span>Call</span><a href={`tel:+${site.wa}`}>{site.waDisplay}</a></li>
            <li><span>Shop line</span><a href={`tel:${site.storeLine}`}>{site.storeLineDisplay}</a></li>
            <li><span>EMI</span><a href={wa(msg.emi)} target="_blank" rel="noopener">Available on phones, ask for plans</a></li>
            <li><span>Instagram</span><a href={site.instagram} target="_blank" rel="noopener">@ifourhub</a></li>
            <li><span>Updates</span><a href={site.waGroup} target="_blank" rel="noopener">Join the WhatsApp group</a></li>
          </ul>
          <div className="value__actions">
            <a className="btn btn--lime" href={site.maps} target="_blank" rel="noopener">Get directions</a>
            <a className="btn btn--line" href={wa(msg.hello)} target="_blank" rel="noopener"><WhatsApp className="btn__icon" />WhatsApp</a>
          </div>
        </Reveal>
      </section>
      <section className="wrap section">
        <div className="place">
          <Reveal className="place__counter" delay={120}><figure><img src="/img/ig-counter.webp" alt="At the IFOURHUB counter" loading="lazy" /></figure></Reveal>
          <Reveal className="place__copy" delay={180}>
            <h2 className="h2">Prefer we come to you?</h2>
            <p className="lead" style={{ margin: "1rem 0 2rem" }}>Within 5 km of the shop, doorstep visits are free.</p>
            <a className="btn btn--lime" href={wa(msg.visit)} target="_blank" rel="noopener"><WhatsApp className="btn__icon" />Book a doorstep visit</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
