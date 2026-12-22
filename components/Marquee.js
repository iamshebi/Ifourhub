"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

// Two rows of large type that slide in opposite directions as the page scrolls.
export default function Marquee({ rows }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], ["0%", "-38%"]);
  const b = useTransform(scrollYProgress, [0, 1], ["-38%", "0%"]);
  return (
    <div ref={ref} className="marquee" aria-hidden="true">
      {rows.map((r, i) => (
        <motion.div key={i} className={`marquee__row ${i % 2 ? "is-outline" : ""}`} style={reduce ? undefined : { x: i % 2 ? b : a }}>
          {[...r, ...r, ...r].map((w, j) => <span key={j}>{w}<img src="/img/mark-light.svg" alt="" /></span>)}
        </motion.div>
      ))}
    </div>
  );
}
