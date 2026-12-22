"use client";
import { useEffect } from "react";

// Green outlines glow according to how close each button is to the middle of the screen:
// about 10% far away, 100% at the centre, fading again as it scrolls on.
export default function ButtonGlow() {
  useEffect(() => {
    const seen = new Set();
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : (seen.delete(e.target), e.target.style.setProperty("--vis", ".1")))));
    const watch = () => document.querySelectorAll(".btn--lime:not(.nav__cta)").forEach((b) => { if (!b.dataset.glow) { b.dataset.glow = "1"; io.observe(b); } });
    watch();
    const mo = new MutationObserver(watch); mo.observe(document.body, { childList: true, subtree: true });
    let raf = 0;
    const tick = () => {
      const mid = innerHeight / 2;
      seen.forEach((b) => {
        const r = b.getBoundingClientRect();
        const d = Math.min(1, Math.abs(r.top + r.height / 2 - mid) / (innerHeight * 0.45));
        const v = 1 - d * d * (3 - 2 * d);
        b.style.setProperty("--vis", (0.1 + 0.9 * v).toFixed(3));
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}
