"use client";
import { useEffect, useState } from "react";

// Light and dark switch. With no choice made, the site follows the time of day.
// Once someone picks, the site remembers their choice on that device.
export default function ThemeToggle({ className = "" }) {
  const [t, setT] = useState(null);
  useEffect(() => { setT(document.documentElement.dataset.theme || "dark"); }, []);
  const flip = () => {
    const n = t === "dark" ? "light" : "dark";
    const d = document.documentElement;
    d.classList.add("theme-anim"); d.dataset.theme = n; d.style.colorScheme = n; setT(n);
    try { localStorage.setItem("ifh-theme", JSON.stringify({ t: n, at: Date.now(), keep: 1 })); } catch {}
    setTimeout(() => d.classList.remove("theme-anim"), 600);
  };
  const dark = t === "dark";
  return (
    <button type="button" role="switch" aria-checked={dark} className={`tsw ${dark ? "is-dark" : ""} ${className}`} onClick={flip}
      aria-label={dark ? "Dark mode is on. Switch to light mode" : "Light mode is on. Switch to dark mode"}>
      <span className="tsw__ic tsw__sun" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2.8v2M12 19.2v2M4.6 4.6 6 6M18 18l1.4 1.4M2.8 12h2M19.2 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></svg>
      </span>
      <span className="tsw__ic tsw__moon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></svg>
      </span>
      <span className="tsw__knob" aria-hidden="true" />
    </button>
  );
}
