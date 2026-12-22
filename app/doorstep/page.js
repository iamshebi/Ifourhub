import Reveal from "@/components/Reveal";
import DoorMap from "@/components/DoorMap";
import Distance from "@/components/Distance";
import Faq from "@/components/Faq";
import Close from "@/components/Close";
import Crumbs from "@/components/Crumbs";
import WaForm from "@/components/WaForm";
import { visitSteps, faqs, msg } from "@/lib/content";

export const metadata = { title: { absolute: "Doorstep Mobile Service in Taliparamba | IFOURHUB" }, alternates: { canonical: "/doorstep" }, description: "IFOURHUB visits you for repairs, setup, delivery and collection. Free within 5 km of the shop in Taliparamba." };

export default function Doorstep() {
  return (
    <>
      <header className="wrap phead">
        <Crumbs items={[["/", "Home"], ["/doorstep", "Doorstep"]]} />
        <div className="phead__row">
          <div>
            <h1 className="display">We come to you.</h1>
            <p className="lead">Repairs, setup, delivery and collection at your home, office or shop. Within 5 km of our shop in Taliparamba there is no visit charge.</p>
          </div>
          <DoorMap />
        </div>
      </header>

      <section className="wrap" aria-labelledby="how-title">
        <h2 id="how-title" className="h2" style={{ marginBottom: "2.5rem" }}>How a visit works.</h2>
        <ol className="how">
          {visitSteps.map((s, i) => (
            <Reveal as="li" className="r3d" key={s.title} delay={i * 90}>
              <span className="n">Step {i + 1}</span>
              <h3 className="h3">{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="wrap section"><Reveal><Distance /></Reveal></section>

      <section className="wrap section split" aria-labelledby="book">
        <div><h2 id="book" className="h2">Book a visit.</h2><p className="lead" style={{ marginTop: "1rem" }}>Tell us what you need. We confirm the time, and any fuel charge beyond 5 km, before we set off.</p></div>
        <WaForm intro="Hello IFOURHUB, I would like a doorstep visit." fields={[
          { name: "purpose", label: "Purpose", options: ["See a phone", "Delivery", "Repair pickup", "Repair return", "Setup or transfer", "Other"], required: true, wide: true },
          { name: "name", label: "Name", required: true, auto: "name" },
          { name: "phone", label: "Mobile number", required: true, auto: "tel" },
          { name: "area", label: "Area or PIN code", required: true, ph: "e.g. Taliparamba 670141" },
          { name: "when", label: "Preferred time", options: ["Morning", "Afternoon", "Evening"] },
          { name: "device", label: "Device or product", ph: "e.g. iPhone 14, cracked screen" },
          { name: "note", label: "Note", area: true, wide: true },
        ]} action="Send booking request" />
      </section>

      <section className="wrap section split" aria-labelledby="faq-title">
        <h2 id="faq-title" className="h2">Good to know.</h2>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />
        <Faq items={faqs} />
      </section>

      <Close title="Book your visit." text="Send the phone model, what it needs and your area. We will confirm a time." message={msg.visit} action="Book on WhatsApp" />
    </>
  );
}
