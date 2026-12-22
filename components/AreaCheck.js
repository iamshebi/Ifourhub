"use client";
import { useState } from "react";
import { site, wa } from "@/lib/content";
import { WhatsApp } from "./Icons";

const km = (a, b, c, d) => { const R = 6371, r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r;
  const h = Math.sin(x / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };

// Uses the visitor's location once, in their browser only, to measure the straight-line distance to the shop.
export default function AreaCheck() {
  const [st, setSt] = useState({ s: "idle" });
  const check = () => {
    if (!navigator.geolocation) { setSt({ s: "err", m: "Your browser cannot share location. Tell us your area on WhatsApp and we will confirm." }); return; }
    setSt({ s: "busy" });
    navigator.geolocation.getCurrentPosition(
      (p) => setSt({ s: "ok", d: km(site.lat, site.lng, p.coords.latitude, p.coords.longitude) }),
      () => setSt({ s: "err", m: "Location was not shared. Tell us your area on WhatsApp and we will confirm." }),
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 600000 }
    );
  };
  const d = st.d != null ? Math.max(0.1, Math.round(st.d * 10) / 10) : null;
  const free = d != null && d <= 5;
  const text = d != null
    ? `Hello IFOURHUB, I would like to book a ${free ? "free " : ""}doorstep visit. I am about ${d} km from the shop.\nWhat I need:\nMy area:`
    : "Hello IFOURHUB, am I within 5 km for a free doorstep visit?\nMy area:";
  return (
    <div className={`ac ${st.s === "ok" ? (free ? "is-free" : "is-out") : ""}`}>
      <div className="ac__text">
        <h2 className="h2">Are you inside 5 km?</h2>
        <p className="lead">Check in one tap. Your location stays on your phone; it is only used to measure the distance.</p>
      </div>
      <div className="ac__box" aria-live="polite">
        {st.s === "ok" ? (
          <>
            <p className="ac__km">{d} km</p>
            <p className="ac__verdict">{free ? "You are inside the free zone. Your doorstep visit is free." : "You are outside 5 km. We still come; a small fuel charge applies, confirmed before we set off."}</p>
          </>
        ) : st.s === "err" ? <p className="ac__verdict">{st.m}</p>
          : <p className="ac__verdict">{st.s === "busy" ? "Checking your distance..." : "Straight-line distance from IFOURHUB, Taliparamba."}</p>}
        <div className="ac__actions">
          {st.s !== "ok" && <button type="button" className="btn btn--line" onClick={check} disabled={st.s === "busy"}>Check my distance</button>}
          <a className="btn btn--lime" href={wa(text)} target="_blank" rel="noopener" data-track="doorstep_book"><WhatsApp className="btn__icon" />{free ? "Book my free visit" : "Book on WhatsApp"}</a>
        </div>
      </div>
    </div>
  );
}
