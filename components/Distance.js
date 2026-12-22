"use client";
import { useState } from "react";
import { wa } from "@/lib/content";
import { WhatsApp } from "./Icons";

const MAX = 25;
export default function Distance() {
  const [km, setKm] = useState(3);
  const free = km <= 5;
  const pct = ((km - 1) / (MAX - 1)) * 100;
  const text = `Hello IFOURHUB, I would like a doorstep visit. I am about ${km} km from the shop.\nDevice:\nWhat I need:`;
  return (
    <div className="distance">
      <div>
        <h2 className="h2">How far are you?</h2>
        <p className="lead" style={{ marginTop: "1rem" }}>Move the slider to your rough distance from our shop in Taliparamba.</p>
      </div>
      <div>
        <div className="distance__read" aria-live="polite">
          <span className="distance__km">{km} km</span>
          <span className={`distance__verdict ${free ? "is-free" : "is-fuel"}`}>{free ? "Free visit" : "Small fuel charge, confirmed first"}</span>
        </div>
        <label htmlFor="km" className="label" style={{ position: "absolute", left: -9999 }}>Distance from the shop in kilometres</label>
        <input id="km" type="range" min="1" max={MAX} value={km} onChange={(e) => setKm(+e.target.value)} style={{ "--p": `${pct}%` }} aria-valuetext={`${km} kilometres`} />
        <div className="distance__scale" aria-hidden="true">
                    <span style={{ left: `${(4 / (MAX - 1)) * 100}%` }}>5 km</span>
          <span style={{ left: "100%" }}>{MAX} km</span>
        </div>
        <a className="btn btn--lime distance__go" href={wa(text)} target="_blank" rel="noopener"><WhatsApp className="btn__icon" />Book a visit at {km} km</a>
      </div>
    </div>
  );
}
