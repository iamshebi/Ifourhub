"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

// Each section rises over the one before it: scales up from a rounded card as it enters,
// and recedes and dims as it leaves.
export default function Curtain({ children, className = "", as = "section", tone, ...rest }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: inP } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const { scrollYProgress: outP } = useScroll({ target: ref, offset: ["end 0.9", "end 0.1"] });
  const scale = useTransform([inP, outP], ([i, o]) => (0.9 + 0.1 * i) * (1 - 0.06 * o));
  const radius = useTransform(inP, [0, 1], [48, 0]);
  const opacity = useTransform(outP, [0, 1], [1, 0.35]);
  const y = useTransform(inP, [0, 1], [80, 0]);
  const Tag = motion[as];
  return (
    <Tag ref={ref} className={`curtain ${tone ? `curtain--${tone}` : ""} ${className}`} {...rest}
      style={reduce ? undefined : { scale, borderRadius: radius, opacity, y }}>
      {children}
    </Tag>
  );
}
