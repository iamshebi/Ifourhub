"use client";
import { useMemo, useState } from "react";
import Reveal from "./Reveal";
import { WhatsApp } from "./Icons";
import { wa } from "@/lib/content";

const ST = { out: "Out of stock", soon: "Coming soon", res: "Reserved", sold: "Sold" };

function message(p, preowned) {
  const label = [p.b && !p.n.startsWith(p.b) ? p.b : "", p.n].filter(Boolean).join(" ");
  if (preowned) return `Hello IFOURHUB, I would like details of this pre-owned phone:\n${label}${p.d ? "\n" + p.d : ""}${p.bh ? "\nBattery health: " + p.bh + "%" : ""}\nPlease share the condition, parts history and warranty.`;
  return `Hello IFOURHUB, I am interested in:\n${label}${p.d ? "\n" + p.d : ""}\nCould you confirm availability and warranty?`;
}

function Card({ p, cat, preowned, i }) {
  const label = [p.b && !p.n.startsWith(p.b) ? p.b : "", p.n].filter(Boolean).join(" ");
  return (
    <Reveal as="article" className="pc r3d" delay={(i % 4) * 70}>
      <div className={`pc__img ${p.i ? "" : "pc__img--none"}`}>
        {p.i && p.i.startsWith("brand-") && <span className="pc__rep">Representative image</span>}
        {p.i ? <img src={/^https:\/\//.test(p.i) ? p.i : `/products/${p.i}`} alt={label} loading={i < 8 ? "eager" : "lazy"} />
          : <span className="pc__ph" aria-hidden="true"><span className="pc__phone"><i /></span><span className="pc__brand">{p.b || "IFOURHUB"}</span></span>}
      </div>
      <div className="pc__body">
        <span className="pc__meta">{p.b ? p.b + " · " : ""}{cat}</span>
        <h3>{p.n}</h3>
        {p.d && <p className="pc__d">{p.d}</p>}
        <div className="pc__tags">
          {p.gr ? <span className="pc__tag">{p.gr}</span> : null}
          {p.bh ? <span className="pc__bh">Battery {p.bh}%</span> : null}
          {p.w ? <span className="pc__tag">Warranty: {p.w}</span> : null}
        </div>
        <p className={`pc__av ${p.st ? "is-" + p.st : ""}`}>{p.st ? ST[p.st] : "Enquire for availability"}</p>
        {p.st !== "sold" && (
          <a className="btn btn--line pc__go" href={wa(message(p, preowned))} target="_blank" rel="noopener" aria-label={`Enquire about ${label} on WhatsApp`}>
            <WhatsApp className="btn__icon" />Enquire on WhatsApp
          </a>
        )}
      </div>
    </Reveal>
  );
}

export default function ShopCatalog({ catalog, dept = "", tabs = true, preowned = false, empty }) {
  const { departments, categories } = catalog;
  const items = useMemo(() => catalog.products.filter((p) => !p.h), [catalog]);
  const [d, setD] = useState(dept), [c, setC] = useState(-1), [b, setB] = useState(""), [q, setQ] = useState("");
  const dep = departments.find((x) => x.id === d);
  const pool = preowned ? items : items.filter((p) => !dep || dep.cats.includes(p.c));
  const brands = [...new Set(pool.map((p) => p.b).filter(Boolean))].sort();
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = pool.filter((p) => (c < 0 || p.c === c) && (!b || p.b === b) &&
    (!words.length || words.every((w) => `${p.b} ${p.n} ${p.d || ""} ${categories[p.c]?.en || ""}`.toLowerCase().includes(w))));
  const count = (f) => items.filter(f).length;
  const chips = (dep ? dep.cats : []).filter((i) => count((p) => p.c === i));
  return (
    <div className="sc">
      <div className="sc__bar">
        {tabs && (
          <div className="sc__tabs" role="tablist" aria-label="Departments">
            {[{ id: "", en: "All" }, ...departments].map((x) => (
              <button key={x.id || "all"} role="tab" aria-selected={d === x.id} className={`sc__tab ${d === x.id ? "is-on" : ""}`}
                onClick={() => { setD(x.id); setC(-1); setB(""); }}>
                {x.en}<small>{x.id ? count((p) => x.cats.includes(p.c)) : items.length}</small>
              </button>
            ))}
          </div>
        )}
        <div className="sc__filters">
          <div className="sc__chips">
            {chips.length > 1 && chips.map((i) => (
              <button key={i} className={`ti__chip ${c === i ? "is-on" : ""}`} aria-pressed={c === i} onClick={() => setC(c === i ? -1 : i)}><span>{categories[i].en}</span></button>
            ))}
          </div>
          <div className="sc__tools">
            {brands.length > 1 && (
              <div className="ti__select sc__brand"><select value={b} onChange={(e) => setB(e.target.value)} aria-label="Brand">
                <option value="">All brands</option>{brands.map((x) => <option key={x}>{x}</option>)}
              </select></div>
            )}
            <input className="sc__search" type="search" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" />
          </div>
        </div>
      </div>
      <p className="sc__count" aria-live="polite">{shown.length} {shown.length === 1 ? "item" : "items"}</p>
      {shown.length ? (
        <div className="sc__grid">{shown.map((p, i) => <Card key={p.id} p={p} i={i} cat={categories[p.c]?.en} preowned={preowned || categories[p.c]?.id === "pre-owned-iphones"} />)}</div>
      ) : (empty || <p className="sc__empty">Nothing matches. Clear the filters, or ask us on WhatsApp and we will check the shelf.</p>)}
    </div>
  );
}
