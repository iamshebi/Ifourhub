import Reveal from "./Reveal";
import { WhatsApp } from "./Icons";
import { wa } from "@/lib/content";
import cats from "@/lib/categories.json";

const titles = { iphones: "iPhone", android: "Android brands", accessories: "Accessories", audio: "Audio", wearables: "Wearables", gadgets: "Gadgets and lifestyle", repairs: "Repair parts and services" };

// Category visuals from the owner's image library. Each tile opens WhatsApp with the category name.
export default function CategoryWall({ groups, title = "Browse by category", lead = "Tap a category to ask what is in the shop today.", repair = false }) {
  const list = groups.map((g) => [g, cats[g] || []]).filter(([, l]) => l.length);
  if (!list.length) return null;
  return (
    <section className="wrap section cw" aria-labelledby="cw-title">
      <div className="cw__head">
        <h2 id="cw-title" className="h2">{title}</h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {list.map(([g, items]) => (
        <div className="cw__group" key={g}>
          {list.length > 1 && <h3 className="cw__label">{titles[g]}</h3>}
          {items.filter((x) => x.wide).map((x) => (
            <Reveal key={x.k} className="cw__wide r3d"><img src={`/categories/${x.k}.webp`} alt={`${x.n}: IFOURHUB range`} width={x.w} height={x.h} loading="lazy" /></Reveal>
          ))}
          <div className="cw__grid">
            {items.filter((x) => !x.wide).map((x, i) => (
              <Reveal key={x.k} className="r3d" delay={(i % 5) * 60}>
                <a className="cw__tile" href={wa(repair ? `Hello IFOURHUB, I need help with: ${x.n}. Could you check my phone?` : `Hello IFOURHUB, I am interested in ${x.n}. What do you have available today?`)} target="_blank" rel="noopener">
                  <span className="cw__img"><img src={`/categories/${x.k}.webp`} alt={x.n} width="640" height="640" loading="lazy" /></span>
                  <span className="cw__cap"><span>{x.n}</span><WhatsApp className="cw__wa" /></span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
