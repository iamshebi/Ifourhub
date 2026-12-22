"use client";
import { useEffect, useState } from "react";

// Switches light and dark by hand. The choice lasts 8 hours, then the site follows the clock again.
export default function ThemeToggle({ className = "" }) {
  const [t, setT] = useState(null);
  useEffect(() => { setT(document.documentElement.dataset.theme || "dark"); }, []);
  const flip = () => {
    const n = t === "dark" ? "light" : "dark";
    const d = document.documentElement;
    d.classList.add("theme-anim"); d.dataset.theme = n; d.style.colorScheme = n; setT(n);
    try { localStorage.setItem("ifh-theme", JSON.stringify({ t: n, at: Date.now() })); } catch {}
    setTimeout(() => d.classList.remove("theme-anim"), 600);
  };
  return (
    <button type="button" className={`tt ${className}`} onClick={flip} aria-label={t === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" /></svg>
    </button>
  );
}
