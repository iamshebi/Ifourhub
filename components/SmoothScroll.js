"use client";
import { useEffect } from "react";
import Lenis from "lenis";

// Smooth wheel scrolling on desktop. Touch scrolling stays native.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    let raf = requestAnimationFrame(function loop(t) { lenis.raf(t); raf = requestAnimationFrame(loop); });
    const onMenu = () => (document.documentElement.classList.contains("menu-open") ? lenis.stop() : lenis.start());
    const mo = new MutationObserver(onMenu); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => { cancelAnimationFrame(raf); mo.disconnect(); lenis.destroy(); };
  }, []);
  return null;
}
