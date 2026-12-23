"use client";
import { useEffect, useRef } from "react";

// A slow, water-like wash of colour behind the whole site. Soft lights drift on their own,
// and the whole field shifts and changes hue as the page scrolls. Transform-only, so phones stay smooth.
export default function FlowBg() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const set = () => {
      raf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      el.style.setProperty("--sp", Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(set); };
    set();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={ref} className="flow" aria-hidden="true">
      <div className="flow__layer flow__layer--a"><i className="flow__b flow__b--1" /><i className="flow__b flow__b--2" /></div>
      <div className="flow__layer flow__layer--b"><i className="flow__b flow__b--3" /><i className="flow__b flow__b--4" /></div>
      <div className="flow__layer flow__layer--c"><i className="flow__b flow__b--5" /></div>
      <div className="flow__sheen" />
    </div>
  );
}
