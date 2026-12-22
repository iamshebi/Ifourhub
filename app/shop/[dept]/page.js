import { notFound } from "next/navigation";
import ShopCatalog from "@/components/ShopCatalog";
import Close from "@/components/Close";
import CategoryWall from "@/components/CategoryWall";
import Crumbs from "@/components/Crumbs";
import { readCatalog, deptInfo } from "@/lib/catalog";

export function generateStaticParams() { return readCatalog().departments.map((d) => ({ dept: d.id })); }
export const dynamicParams = false;
export function generateMetadata({ params }) {
  const i = deptInfo[params.dept]; if (!i) return {};
  return { title: { absolute: `${i.seo[0]} | IFOURHUB` }, description: i.seo[1], alternates: { canonical: `/shop/${params.dept}` } };
}

export default function Dept({ params }) {
  const catalog = readCatalog();
  const d = catalog.departments.find((x) => x.id === params.dept); if (!d) notFound();
  const i = deptInfo[d.id] || { title: d.en, h1: d.en, lead: "" };
  return (
    <>
      <header className="wrap phead">
        <Crumbs items={[["/", "Home"], ["/shop", "Shop"], [`/shop/${d.id}`, i.title]]} />
        <div className="phead__row">
          <h1 className="display">{i.h1}</h1>
          <p className="lead">{i.lead}</p>
        </div>
      </header>
      <section className="wrap" aria-label={i.title}><ShopCatalog catalog={catalog} dept={d.id} tabs={false} /></section>
      <CategoryWall groups={[d.id]} title={d.id === "android" ? "Brands we stock" : "More in this range"} />
      <Close title={`Ask about ${d.id === "iphones" ? "iPhone" : i.title.toLowerCase()}.`} text="Send the model or a photo of what you need. We will confirm availability on WhatsApp." />
    </>
  );
}
