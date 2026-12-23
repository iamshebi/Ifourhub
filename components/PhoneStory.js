"use client";
import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "motion/react";
import { finishAt } from "@/lib/finish";
import { wa, msg } from "@/lib/content";
import { WhatsApp } from "./Icons";

const PhoneScene = dynamic(() => import("./three/PhoneScene"), { ssr: false });

const chapters = [
  { r: [0, 0.2], k: "New iPhones", t: "Sealed in the box, current models.", p: "Tell us the model, colour and storage. We send what is on the shelf today, with the price." },
  { r: [0.22, 0.44], k: "Pre-owned", t: "Battery health, stated on every phone.", p: "Test it in your hand before you pay, at the shop or at your door." },
  { r: [0.46, 0.76], k: "Repairs", t: "Every repair, down to the chip.", p: "Screens, batteries, charging ports, cameras and chip-level faults on the board, with the cost agreed first." },
  { r: [0.8, 1], k: "Trade-in", t: "Up to 80% back for your old phone.", p: "It goes towards the next one, new or pre-owned. EMI available." },
];

function Chapter({ c, i, p }) {
  const [a, b] = c.r;
  const first = i === 0, last = i === chapters.length - 1;
  const opacity = useTransform(p, first ? [0, b - 0.03, b] : last ? [a - 0.03, a + 0.03, 1] : [a - 0.03, a + 0.03, b - 0.03, b], first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(p, [a - 0.03, a + 0.04], [first ? 0 : 40, 0]);
  const blur = useTransform(p, first ? [b - 0.03, b] : [a - 0.03, a + 0.03], first ? ["blur(0px)", "blur(8px)"] : ["blur(8px)", "blur(0px)"]);
  return (
    <motion.div className="pstory__ch" style={{ opacity, y, filter: blur }}>
      <span className="pstory__k">{c.k}</span>
      <h3 className="h2">{c.t}</h3>
      <p className="lead">{c.p}</p>
    </motion.div>
  );
}
function Bar({ p, c }) {
  const scaleX = useTransform(p, c.r, [0, 1]);
  return <i><motion.b style={{ scaleX }} /></i>;
}

export default function PhoneStory() {
  const track = useRef(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const aura = useTransform(scrollYProgress, (v) => finishAt(v).glow);
  return (
    <section className="pstory" aria-label="New, pre-owned, repairs and trade-in">
      <div ref={track} className="pstory__track">
        <div className="pstory__stage">
          <motion.div className="aura pstory__aura" style={{ "--tint": aura }} aria-hidden="true" />
          <PhoneScene progress={scrollYProgress} className="pstory__gl" />
          <div className="wrap pstory__copy">
            <div className="pstory__chs">{chapters.map((c, i) => <Chapter key={c.k} c={c} i={i} p={scrollYProgress} />)}</div>
            <div className="pstory__foot">
              <div className="pstory__bars" aria-hidden="true">{chapters.map((c) => <Bar key={c.k} p={scrollYProgress} c={c} />)}</div>
              <a className="btn btn--lime" href={wa(msg.hello)} target="_blank" rel="noopener"><WhatsApp className="btn__icon" />Ask on WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
