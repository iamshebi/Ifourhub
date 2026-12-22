"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

function Word({ children, range, progress }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span className="w" style={{ opacity }}>{children}</motion.span>;
}

// Each word darkens as the paragraph moves through the viewport.
export default function WordReveal({ text }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  if (reduce) return <p ref={ref}>{text}</p>;
  return (
    <p ref={ref} aria-label={text}>
      {words.map((w, i) => {
        const start = i / words.length;
        return (
          <span key={i} aria-hidden="true">
            <Word progress={scrollYProgress} range={[start, start + 1 / words.length]}>{w}</Word>{" "}
          </span>
        );
      })}
    </p>
  );
}
