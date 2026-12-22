import Reveal from "@/components/Reveal";
import DoorMap from "@/components/DoorMap";
import AreaCheck from "@/components/AreaCheck";
import WaForm from "@/components/WaForm";
import Faq from "@/components/Faq";
import { WhatsApp, Phone } from "@/components/Icons";
import { site, wa, visitSteps } from "@/lib/content";

export const metadata = {
  title: { absolute: "Free Doorstep Mobile Service within 5 km of Taliparamba | IFOURHUB" },
  description: "Repairs, setup, phone delivery, trade-in checks and more at your door. Free visit within 5 km of IFOURHUB, Taliparamba. Book on WhatsApp.",
  alternates: { canonical: "/free-doorstep" },
  openGraph: { title: "Free doorstep service within 5 km | IFOURHUB Taliparamba", description: "Every service, at your door. The visit is free within 5 km of the shop." },
};

const book = "Hello IFOURHUB, I would like to book a free doorstep visit.\nWhat I need:\nMy area:";

const services = [
  ["Repairs", "Screen, battery, charging port, camera, speaker and software. Fixed at your door when possible, or collected and returned."],
  ["Phone delivery", "Choose on WhatsApp. We bring the phone, you check it, then you pay."],
  ["Pre-owned phone check", "See the phone in your hand with its battery health and condition before you decide."],
  ["Trade-in valuation", "We check your old phone at home and confirm the exchange value."],
  ["Setup and data transfer", "New phone set up, with photos, chats and contacts moved across."],
  ["Screen glass and case fitting", "Tempered glass, camera protector and case fitted where you are."],
  ["Accessories delivery", "Chargers, cables, earbuds, power banks and more, brought to you."],
  ["Pickup and return", "For repairs that need the workshop, we collect and bring it back."],
];

const faqs = [
  { q: "What exactly is free?", a: "The visit. Within 5 km of our shop in Taliparamba we do not charge for coming to you, for any service. You only pay for the parts, repairs or products you choose, and we confirm the cost on WhatsApp before any work starts." },
  { q: "How do I know if I am inside 5 km?", a: "Tap Check my distance on this page, or send us your area on WhatsApp and we will confirm." },
  { q: "What if I am further than 5 km?", a: "We still come. A small fuel charge applies, and we tell you the amount before we set off." },
  { q: "Do I need to pay before you come?", a: "No. You pay only after the work is done or after you have checked the phone you are buying. EMI is available on phones." },
];

export default function FreeDoorstep() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />
      <header className="wrap lp">
        <div className="lp__copy">
          <p className="lp__tag"><span className="dpill__dot" aria-hidden="true" />Within 5 km of Taliparamba</p>
          <h1 className="display lp__h1">Free doorstep service.</h1>
          <p className="lead lp__lead">Every service, at your door. Repairs, phone delivery, setup, trade-in checks and accessories. Within 5 km of our shop, the visit costs nothing.</p>
          <div className="lp__cta">
            <a className="btn btn--lime" href={wa(book)} target="_blank" rel="noopener" data-track="doorstep_book"><WhatsApp className="btn__icon" />Book a free visit</a>
            <a className="btn btn--line" href={`tel:${site.storeLine}`}><Phone className="btn__icon" />Call {site.storeLineDisplay}</a>
          </div>
          <ul className="lp__facts">
            <li><strong>0 visit charge</strong><span>inside 5 km</span></li>
            <li><strong>Pay after</strong><span>work or checking</span></li>
            <li><strong>Open daily</strong><span>from 10 am</span></li>
          </ul>
        </div>
        <div className="lp__map"><DoorMap /></div>
      </header>

      <section className="wrap section"><Reveal className="r3d"><AreaCheck /></Reveal></section>

      <section className="wrap section" aria-labelledby="what">
        <h2 id="what" className="h2 lp__h2">What we do at your door.</h2>
        <ul className="lp__svc">
          {services.map(([t, d], i) => (
            <Reveal as="li" className="r3d" key={t} delay={(i % 4) * 70}>
              <h3 className="h3">{t}</h3>
              <p>{d}</p>
              <a className="link" href={wa(`Hello IFOURHUB, I would like a free doorstep visit for: ${t}.\nMy area:\nDetails:`)} target="_blank" rel="noopener" data-track="doorstep_book">Book this</a>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="wrap section" aria-labelledby="how">
        <h2 id="how" className="h2 lp__h2">Three steps.</h2>
        <ol className="how">
          {visitSteps.map((s, i) => (
            <Reveal as="li" className="r3d" key={s.title} delay={i * 90}>
              <span className="n">Step {i + 1}</span><h3 className="h3">{s.title}</h3><p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="wrap section split" aria-labelledby="form">
        <div><h2 id="form" className="h2">Book your free visit.</h2><p className="lead" style={{ marginTop: "1rem" }}>Fill this in and it opens WhatsApp with everything ready to send. We reply with a time.</p></div>
        <WaForm intro="Hello IFOURHUB, I would like to book a free doorstep visit." action="Book on WhatsApp" fields={[
          { name: "purpose", label: "What do you need", options: services.map((s) => s[0]), required: true, wide: true },
          { name: "name", label: "Name", required: true, auto: "name" },
          { name: "phone", label: "Mobile number", required: true, auto: "tel" },
          { name: "area", label: "Area or PIN code", required: true, ph: "e.g. Taliparamba 670141" },
          { name: "when", label: "Preferred time", options: ["Morning", "Afternoon", "Evening"] },
          { name: "device", label: "Phone model", ph: "e.g. iPhone 13, Galaxy S23" },
          { name: "note", label: "Note", area: true, wide: true },
        ]} />
      </section>

      <section className="wrap section split" aria-labelledby="q">
        <div><h2 id="q" className="h2">Good to know.</h2></div>
        <Faq items={faqs} />
      </section>

      <div className="lp__bar">
        <a className="btn btn--lime" href={wa(book)} target="_blank" rel="noopener" data-track="doorstep_book"><WhatsApp className="btn__icon" />Book a free visit</a>
      </div>
    </>
  );
}
