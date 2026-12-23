import Link from "next/link";
import Reveal from "@/components/Reveal";
import Close from "@/components/Close";
import RepairPhone from "@/components/RepairPhone";
import { WhatsApp } from "@/components/Icons";
import Crumbs from "@/components/Crumbs";
import WaForm from "@/components/WaForm";
import CategoryWall from "@/components/CategoryWall";
import { repairs, repairSteps, photo, wa, site } from "@/lib/content";

export const metadata = { title: { absolute: "Mobile Repairs in Taliparamba | IFOURHUB" }, alternates: { canonical: "/repairs" }, description: "iPhone and Android repairs at IFOURHUB, Taliparamba: screens, batteries, charging ports, cameras, software and chip-level faults. Estimate confirmed before work starts." };

const ld = { "@context": "https://schema.org", "@type": "Service", serviceType: "Mobile phone repair", provider: { "@id": `${site.url}/#store` },
  areaServed: { "@type": "City", name: "Taliparamba" },
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Repairs", itemListElement: repairs.map((r) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: r.name, description: r.note } })) } };

export default function Repairs() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className="wrap phead">
        <Crumbs items={[["/", "Home"], ["/repairs", "Repairs"]]} />
        <div className="phead__row">
          <h1 className="display">Care for the phone you rely on.</h1>
          <p className="lead">We do every repair on iPhone and Android, including chip-level work on the board, at the bench or at your door. Diagnosis, estimate, parts and timing are confirmed before we start.</p>
        </div>
        <div className="value__actions" style={{ marginTop: "2rem" }}>
          <Link className="btn btn--line" href="/repairs/iphone">iPhone repairs</Link>
          <Link className="btn btn--line" href="/repairs/android">Android repairs</Link>
        </div>
      </header>
      <RepairPhone />
      <div className="wrap"><Reveal className="wide reveal-img"><img src={photo.repair.src} alt={photo.repair.alt} /></Reveal></div>

      <section className="wrap section" aria-labelledby="list-title">
        <div className="split">
          <div>
            <h2 id="list-title" className="h2">What we repair.</h2>
            <p className="lead" style={{ marginTop: "1rem" }}>Send a photo of the problem on WhatsApp for a quicker answer.</p>
          </div>
          <div className="table">
            {repairs.map((r, i) => (
              <Reveal key={r.name} className="table__row r3d" delay={i * 40}>
                <h3>{r.name}</h3>
                <p>{r.note}</p>
                <a className="link table__ask" href={wa(`Hello IFOURHUB, I need help with: ${r.name}.\nPhone model:`)} target="_blank" rel="noopener" aria-label={`Ask about ${r.name} on WhatsApp`}><WhatsApp style={{ width: "1em", height: "1em" }} />Ask</a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CategoryWall groups={["repairs"]} title="Parts and repair work." lead="Tap a repair area to ask about your phone on WhatsApp." repair />

      <section className="wrap section" aria-labelledby="journey">
        <h2 id="journey" className="h2" style={{ marginBottom: "2.5rem" }}>How a repair works.</h2>
        <ol className="how how--5">{repairSteps.map((s, i) => <Reveal as="li" className="r3d" key={s.title} delay={i * 80}><span className="n">Step {i + 1}</span><h3 className="h3">{s.title}</h3><p>{s.text}</p></Reveal>)}</ol>
      </section>
      <section className="wrap section split" aria-labelledby="ask">
        <div><h2 id="ask" className="h2">Ask about a repair.</h2><p className="lead" style={{ marginTop: "1rem" }}>Fill this in and it opens WhatsApp with your details ready to send.</p></div>
        <WaForm intro="Hello IFOURHUB, I need help with a repair." fields={[
          { name: "name", label: "Name", required: true, auto: "name" },
          { name: "phone", label: "Mobile number", required: true, auto: "tel" },
          { name: "brand", label: "Brand", options: ["Apple", "Samsung", "OnePlus", "Xiaomi", "Vivo", "OPPO", "Other"], required: true, wide: true },
          { name: "model", label: "Model", required: true, ph: "e.g. iPhone 13 Pro" },
          { name: "cat", label: "Problem area", options: repairs.map((r) => r.name), wide: true },
          { name: "issue", label: "What is happening", area: true, required: true, wide: true },
          { name: "date", label: "Preferred date", type: "date" },
        ]} action="Send repair enquiry" />
      </section>
      <Close title="Not sure what is wrong?" text="Describe what the phone is doing, or send a short video. We will tell you what it needs." action="Describe the problem" />
    </>
  );
}
