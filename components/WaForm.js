"use client";
import { useState } from "react";
import { wa } from "@/lib/content";
import { WhatsApp } from "./Icons";

// A form that builds a WhatsApp message. Nothing is stored on the website.
export default function WaForm({ title, fields, intro, action = "Send on WhatsApp", note }) {
  const [v, setV] = useState(() => Object.fromEntries(fields.map((f) => [f.name, f.options ? "" : ""])));
  const [err, setErr] = useState("");
  const set = (k, x) => setV((s) => ({ ...s, [k]: x }));
  const send = (e) => {
    e.preventDefault();
    const miss = fields.filter((f) => f.required && !String(v[f.name] || "").trim());
    if (miss.length) { setErr(`Please fill in: ${miss.map((f) => f.label.toLowerCase()).join(", ")}.`); return; }
    if (v.phone && !/^[+\d][\d\s-]{7,15}$/.test(v.phone.trim())) { setErr("Please check the phone number."); return; }
    setErr("");
    const lines = fields.filter((f) => String(v[f.name] || "").trim()).map((f) => `${f.label}: ${String(v[f.name]).trim()}`);
    window.open(wa(`${intro}\n${lines.join("\n")}`), "_blank", "noopener");
  };
  return (
    <form className="wf" onSubmit={send} noValidate>
      {title && <h3 className="h3">{title}</h3>}
      <div className="wf__grid">
        {fields.map((f) => (
          <label key={f.name} className={`wf__f ${f.wide ? "is-wide" : ""}`}>
            <span>{f.label}{f.required ? "" : " (optional)"}</span>
            {f.options ? (
              <div className="ti__chips">{f.options.map((o) => (
                <button type="button" key={o} className={`ti__chip ${v[f.name] === o ? "is-on" : ""}`} aria-pressed={v[f.name] === o} onClick={() => set(f.name, v[f.name] === o ? "" : o)}><span>{o}</span></button>
              ))}</div>
            ) : f.area ? (
              <textarea rows={3} value={v[f.name]} maxLength={500} onChange={(e) => set(f.name, e.target.value)} placeholder={f.ph || ""} />
            ) : (
              <input type={f.type || "text"} inputMode={f.name === "phone" ? "tel" : undefined} autoComplete={f.auto || "off"} value={v[f.name]} maxLength={120} onChange={(e) => set(f.name, e.target.value)} placeholder={f.ph || ""} />
            )}
          </label>
        ))}
      </div>
      {err && <p className="wf__err" role="alert">{err}</p>}
      <button className="btn btn--lime wf__go" type="submit"><WhatsApp className="btn__icon" />{action}</button>
      <p className="wf__note">{note || "This opens WhatsApp with your details filled in. Nothing is saved on this website. Please do not share passwords or OTPs."}</p>
    </form>
  );
}
