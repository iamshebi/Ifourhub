"use client";
import { useMemo, useState } from "react";
import { models, storage, battery, condition, display, brands, estimate, inr } from "@/lib/tradein";
import { wa } from "@/lib/content";
import { WhatsApp } from "./Icons";

function Chips({ label, items, value, onChange, note }) {
  return (
    <fieldset className="ti__group">
      <legend>{label}</legend>
      <div className="ti__chips">
        {items.map((it) => { const [name, , hint] = Array.isArray(it) ? it : [it]; return (
          <button type="button" key={name} className={`ti__chip ${value === name ? "is-on" : ""}`} aria-pressed={value === name} onClick={() => onChange(name)}>
            <span>{name}</span>{hint && <small>{hint}</small>}
          </button>); })}
      </div>
      {note && <p className="ti__note">{note}</p>}
    </fieldset>
  );
}

export default function TradeIn() {
  const [brand, setBrand] = useState("Apple");
  const [model, setModel] = useState("iPhone 13");
  const [other, setOther] = useState("");
  const [store, setStore] = useState("128 GB");
  const [batt, setBatt] = useState("85-89%");
  const [cond, setCond] = useState("Good");
  const [disp, setDisp] = useState("Original, working");
  const [func, setFunc] = useState(true);
  const [box, setBox] = useState(false);
  const apple = brand === "Apple";
  const range = useMemo(() => apple ? estimate({ model, store, batt, cond, box, disp, func }) : null, [apple, model, store, batt, cond, box, disp, func]);
  const name = apple ? model : `${brand} ${other}`.trim();
  const text = `Hello IFOURHUB, I would like a trade-in value for my phone.\nPhone: ${name || brand}\nStorage: ${store}\nBattery health: ${batt}\nCondition: ${cond}\nDisplay: ${disp}\nEverything working (Face ID or fingerprint, cameras, charging, audio, network): ${func ? "Yes" : "No"}\nBox, charger and bill: ${box ? "Yes" : "No"}${range ? `\nWebsite estimate (approximate): ${inr(range[0])} to ${inr(range[1])}` : ""}`;
  return (
    <div className="ti">
      <form className="ti__form" onSubmit={(e) => e.preventDefault()}>
        <Chips label="Brand" items={brands} value={brand} onChange={setBrand} />
        <fieldset className="ti__group">
          <legend>Model</legend>
          {apple ? (
            <div className="ti__select"><select value={model} onChange={(e) => setModel(e.target.value)} aria-label="iPhone model">{models.map(([n]) => <option key={n}>{n}</option>)}</select></div>
          ) : (
            <input className="sc__search ti__text" value={other} onChange={(e) => setOther(e.target.value)} placeholder="e.g. Galaxy S23, 8GB RAM" aria-label="Phone model" maxLength={80} />
          )}
        </fieldset>
        <Chips label="Storage" items={storage} value={store} onChange={setStore} />
        <Chips label="Battery health" items={battery} value={batt} onChange={setBatt} note={apple ? "On iPhone: Settings, Battery, Battery Health and Charging." : null} />
        <Chips label="Condition" items={condition} value={cond} onChange={setCond} />
        <Chips label="Display" items={display} value={disp} onChange={setDisp} />
        <fieldset className="ti__group">
          <legend>Face ID or fingerprint, cameras, charging, audio and network all working?</legend>
          <div className="ti__chips">{[["Yes", true], ["No", false]].map(([l, v]) => <button type="button" key={l} className={`ti__chip ${func === v ? "is-on" : ""}`} aria-pressed={func === v} onClick={() => setFunc(v)}><span>{l}</span></button>)}</div>
        </fieldset>
        <fieldset className="ti__group">
          <legend>Original box, charger and bill</legend>
          <div className="ti__chips">{[["Yes", true], ["No", false]].map(([l, v]) => <button type="button" key={l} className={`ti__chip ${box === v ? "is-on" : ""}`} aria-pressed={box === v} onClick={() => setBox(v)}><span>{l}</span></button>)}</div>
        </fieldset>
      </form>
      <aside className="ti__result" aria-live="polite">
        <span className="ti__tag">{apple ? "Approximate estimate" : "Trade-in enquiry"}</span>
        <p className="ti__model">{name || brand}, {store}</p>
        {apple ? (
          <p className="ti__range">{range ? <>{inr(range[0])}<i> to </i>{inr(range[1])}</> : "-"}</p>
        ) : (
          <p className="ti__range ti__range--sm">We value {brand} phones on WhatsApp.</p>
        )}
        <p className="ti__disclaimer">{apple
          ? "This is an approximate value only, not an offer. The final price is confirmed after we check the phone in person, at the shop or at your door. Values change with the market."
          : "This is an enquiry, not a confirmed offer. Send it and IFOURHUB will review the details and reply with a value after seeing the phone."}</p>
        <a className="btn btn--lime ti__go" href={wa(text)} target="_blank" rel="noopener"><WhatsApp className="btn__icon" />{apple ? "Get the exact value" : "Send for a value"}</a>
        <p className="ti__small">Your details are sent to us on WhatsApp. Nothing is saved on this website.</p>
      </aside>
    </div>
  );
}
