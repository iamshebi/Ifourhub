import { notFound } from "next/navigation";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Close from "@/components/Close";
import Crumbs from "@/components/Crumbs";
import WaForm from "@/components/WaForm";
import { WhatsApp } from "@/components/Icons";
import { repairs, repairDevices, repairSteps, wa, site } from "@/lib/content";

export function generateStaticParams() { return Object.keys(repairDevices).map((device) => ({ device })); }
export const dynamicParams = false;
export function generateMetadata({ params }) {
  const d = repairDevices[params.device]; if (!d) return {};
  return { title: { absolute: `${d.seo[0]} | IFOURHUB` }, description: d.seo[1], alternates: { canonical: `/repairs/${params.device}` } };
}

export default function DeviceRepairs({ params }) {
  const d = repairDevices[params.device]; if (!d) notFound();
  const isApple = params.device === "iphone";
  const list = [...repairs.filter((r) => r.name !== "Protection fitting"), ...d.extra];
  const ld = { "@context": "https://schema.org", "@type": "Service", serviceType: d.title, provider: { "@id": `${site.url}/#store` }, areaServed: { "@type": "City", name: "Taliparamba" },
    hasOfferCatalog: { "@type": "OfferCatalog", name: d.title, itemListElement: list.map((r) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: r.name, description: r.note } })) } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className="wrap phead">
        <Crumbs items={[["/", "Home"], ["/repairs", "Repairs"], [`/repairs/${params.device}`, d.title]]} />
        <div className="phead__row">
          <h1 className="display">{d.h1}</h1>
          <p className="lead">{d.lead}</p>
        </div>
        <div className="value__actions" style={{ marginTop: "2rem" }}>
          <a className="btn btn--lime" href={wa(`Hello IFOURHUB, I need a repair for my ${isApple ? "iPhone" : "phone"}.\nModel:\nProblem:`)} target="_blank" rel="noopener"><WhatsApp className="btn__icon" />Ask about a repair</a>
          <Link className="link" href={isApple ? "/repairs/android" : "/repairs/iphone"}>{isApple ? "Android repairs" : "iPhone repairs"}</Link>
        </div>
      </header>

      <section className="wrap section" aria-labelledby="models">
        <h2 id="models" className="h2">{isApple ? "Every iPhone we see." : "Brands we repair."}</h2>
        <ul className="chips-list">{d.models.map((m, i) => <Reveal as="li" className="r3d" key={m} delay={i * 30}>{m}</Reveal>)}</ul>
      </section>

      <section className="wrap section" aria-labelledby="list-title">
        <div className="split">
          <div>
            <h2 id="list-title" className="h2">All repairs, including chip-level.</h2>
            <p className="lead" style={{ marginTop: "1rem" }}>Board and chip-level work is done in our own workshop. Send a photo or a short video of the problem for a quicker answer.</p>
          </div>
          <div className="table">
            {list.map((r, i) => (
              <Reveal key={r.name} className="table__row r3d" delay={i * 40}>
                <h3>{r.name}</h3>
                <p>{r.note}</p>
                <a className="link table__ask" href={wa(`Hello IFOURHUB, I need help with: ${r.name}.\n${isApple ? "iPhone model" : "Phone brand and model"}:`)} target="_blank" rel="noopener" aria-label={`Ask about ${r.name} on WhatsApp`}><WhatsApp style={{ width: "1em", height: "1em" }} />Ask</a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="journey">
        <h2 id="journey" className="h2" style={{ marginBottom: "2.5rem" }}>How a repair works.</h2>
        <ol className="how how--5">{repairSteps.map((s, i) => <Reveal as="li" className="r3d" key={s.title} delay={i * 80}><span className="n">Step {i + 1}</span><h3 className="h3">{s.title}</h3><p>{s.text}</p></Reveal>)}</ol>
      </section>

      <section className="wrap section split" aria-labelledby="ask">
        <div><h2 id="ask" className="h2">Ask about your {isApple ? "iPhone" : "phone"}.</h2><p className="lead" style={{ marginTop: "1rem" }}>Fill this in and it opens WhatsApp with your details ready to send. Within 5 km we can collect the phone from your door for free.</p></div>
        <WaForm intro={`Hello IFOURHUB, I need help with ${isApple ? "an iPhone" : "an Android phone"} repair.`} fields={[
          { name: "name", label: "Name", required: true, auto: "name" },
          { name: "phone", label: "Mobile number", required: true, auto: "tel" },
          ...(isApple ? [] : [{ name: "brand", label: "Brand", options: ["Samsung", "OnePlus", "Xiaomi or Redmi", "Vivo", "OPPO", "Realme", "Motorola", "Other"], required: true, wide: true }]),
          { name: "model", label: "Model", required: true, ph: isApple ? "e.g. iPhone 13 Pro" : "e.g. Galaxy S23" },
          { name: "cat", label: "Problem area", options: list.map((r) => r.name), wide: true },
          { name: "issue", label: "What is happening", area: true, required: true, wide: true },
        ]} action="Send repair enquiry" />
      </section>
      <Close title="Not sure what is wrong?" text="Describe what the phone is doing, or send a short video. We will tell you what it needs." action="Describe the problem" />
    </>
  );
}
