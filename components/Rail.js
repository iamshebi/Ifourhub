"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Chevron } from "./Icons";
import Tinted from "./Tinted";

export default function Rail({ items, title }) {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  useEffect(() => {
    const el = ref.current;
    const on = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    on(); el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);
  const go = (d) => {
    const el = ref.current; const card = el.querySelector(".item");
    el.scrollBy({ left: d * (card ? card.offsetWidth + 24 : 300) * 2, behavior: "smooth" });
  };
  return (
    <div aria-label={title} role="region">
      <div className="wrap rail__head">
        <div>
          <h2 className="h2">What's in the shop.</h2>
          <p className="lead" style={{ marginTop: "1rem" }}>Stock changes every week. Pick something and ask us on WhatsApp. We will confirm what is on the shelf today.</p>
        </div>
        <div className="rail__ctrl">
          <button onClick={() => go(-1)} disabled={edge.start} aria-label="Scroll left"><Chevron dir="left" /></button>
          <button onClick={() => go(1)} disabled={edge.end} aria-label="Scroll right"><Chevron /></button>
        </div>
      </div>
      <div ref={ref} className="rail__track">
        {items.map((it) => (
          <Link key={it.id} href={it.href || `/shop#${it.id}`} className="item">
            <Tinted className={`item__img ${it.white ? "item__img--white" : ""}`} src={it.photo.src} alt={it.photo.alt} />
            <h3>{it.name}</h3>
            <p>{it.line}</p>
          </Link>
        ))}
      </div>
      <div className="wrap" style={{ marginTop: "2rem" }}><Link className="link" href="/shop">See the whole range<Chevron /></Link></div>
    </div>
  );
}
