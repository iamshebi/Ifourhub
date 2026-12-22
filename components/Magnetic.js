"use client";
import { useRef } from "react";

// Buttons lean gently towards a fine pointer. Does nothing on touch screens.
export default function Magnetic({ children, strength = 0.25 }) {
  const ref = useRef(null);
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current, r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`;
  };
  const leave = () => { ref.current.style.transform = ""; };
  return <span ref={ref} className="magnetic" onPointerMove={move} onPointerLeave={leave}>{children}</span>;
}
