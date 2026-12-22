import ShopCatalog from "@/components/ShopCatalog";
import Close from "@/components/Close";
import CategoryWall from "@/components/CategoryWall";
import Crumbs from "@/components/Crumbs";
import Link from "next/link";
import { readCatalog, deptInfo } from "@/lib/catalog";

export const metadata = { title: { absolute: "Shop Phones and Accessories in Taliparamba | IFOURHUB" }, alternates: { canonical: "/shop" }, description: "iPhones, Android phones, cases, chargers, audio, wearables and gadgets at IFOURHUB, Taliparamba. Enquire on WhatsApp for availability." };

export default function Shop() {
  const catalog = readCatalog();
  return (
    <>
      <header className="wrap phead">
        <Crumbs items={[["/", "Home"], ["/shop", "Shop"]]} />
        <div className="phead__row">
          <h1 className="display">Everything we keep on the shelf.</h1>
          <p className="lead">Stock moves quickly, so we do not list prices. Tap any item to ask on WhatsApp and we will confirm availability. Looking for a used phone? See <Link className="link" href="/pre-owned">pre-owned iPhones</Link>.</p>
        </div>
        <ul className="dept-links">{catalog.departments.map((d) => <li key={d.id}><Link href={`/shop/${d.id}`}>{deptInfo[d.id]?.title || d.en}</Link></li>)}</ul>
      </header>
      <section className="wrap" aria-label="Products"><ShopCatalog catalog={catalog} /></section>
      <CategoryWall groups={["iphones", "android", "accessories", "audio", "wearables", "gadgets"]} />
      <Close title="Looking for a specific model?" text="Tell us the model, colour and storage. If we do not have it, we will tell you when it comes in." />
    </>
  );
}
