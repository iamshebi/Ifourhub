import Link from "next/link";
import ShopCatalog from "@/components/ShopCatalog";
import Crumbs from "@/components/Crumbs";
import Reveal from "@/components/Reveal";
import Close from "@/components/Close";
import { WhatsApp } from "@/components/Icons";
import { readCatalog } from "@/lib/catalog";
import { wa } from "@/lib/content";

export const metadata = { title: { absolute: "Pre-Owned iPhones in Taliparamba | IFOURHUB" }, alternates: { canonical: "/pre-owned" }, description: "Individually described pre-owned iPhones with condition and battery health. Confirm current availability with the store." };

const fields = [
  ["Device", "Exact model, storage and colour."],
  ["Condition grade", "Excellent, Very Good or Good, with photos of the actual phone."],
  ["Battery health", "The percentage read from the phone when we inspected it."],
  ["Parts history", "Any known display, battery or camera replacement. Unknown history is stated as unknown."],
  ["Function checks", "Face ID, cameras, speakers, microphone, buttons, charging, network and touch."],
  ["Activation", "Reset and free of any previous owner's account before sale."],
  ["Warranty", "Duration and what it covers, in writing."],
];
const grades = [["Excellent", "Minimal signs of use. No functional issues. Tested features documented."], ["Very Good", "Light visible wear. Fully tested."], ["Good", "Noticeable cosmetic wear, shown in photos. Functional status recorded."]];

export default function PreOwned() {
  const catalog = readCatalog();
  const ci = catalog.categories.findIndex((c) => c.id === "pre-owned-iphones");
  const sub = { ...catalog, products: catalog.products.filter((p) => p.c === ci) };
  return (
    <>
      <header className="wrap phead">
        <Crumbs items={[["/", "Home"], ["/pre-owned", "Pre-owned"]]} />
        <div className="phead__row">
          <h1 className="display">Pre-owned, with the details that matter.</h1>
          <p className="lead">Every pre-owned iPhone is listed on its own, with its battery health, condition and warranty. Review the listing, then check it in your hand before you pay.</p>
        </div>
      </header>
      <section className="wrap" aria-label="Pre-owned phones">
        <ShopCatalog catalog={sub} tabs={false} preowned empty={
          <div className="po-empty">
            <p className="lead">Pre-owned stock changes every week. Ask us what is in the shop today and we will send photos, battery health and the price.</p>
            <a className="btn btn--lime" href={wa("Hello IFOURHUB, which pre-owned iPhones do you have today? Please share the battery health, condition and warranty.")} target="_blank" rel="noopener"><WhatsApp className="btn__icon" />Ask for today's pre-owned phones</a>
          </div>} />
      </section>
      <section className="wrap section" aria-labelledby="po-what">
        <div className="split">
          <div><h2 id="po-what" className="h2">What every listing tells you.</h2></div>
          <ul className="spec">{fields.map(([k, v], i) => <Reveal as="li" className="r3d" key={k} delay={i * 50}><span className="k">{k}</span><p>{v}</p></Reveal>)}</ul>
        </div>
      </section>
      <section className="wrap section" aria-labelledby="po-grades">
        <h2 id="po-grades" className="h2" style={{ marginBottom: "2rem" }}>How we grade condition.</h2>
        <ol className="how">{grades.map(([k, v], i) => <Reveal as="li" className="r3d" key={k} delay={i * 90}><span className="n">Grade</span><h3 className="h3">{k}</h3><p>{v}</p></Reveal>)}</ol>
        <p className="fine">Battery health, cosmetic condition, parts history and warranty terms vary by device. Please confirm the details with IFOURHUB before you buy. Want to sell yours? Try the <Link className="link" href="/trade-in">trade-in estimator</Link>.</p>
      </section>
      <Close title="Looking for a particular model?" text="Tell us the model and storage. We will tell you when a good one comes in." />
    </>
  );
}
