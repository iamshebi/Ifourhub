"use client";
import { useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "motion/react";
import { visitSteps, wa, msg } from "@/lib/content";
import { WhatsApp, Chevron } from "./Icons";

const MapScene = dynamic(() => import("./three/MapScene"), { ssr: false });
const ranges = [[0, 0.33], [0.34, 0.6], [0.62, 1]];

function Step({ s, i, p }) {
  const [a, b] = ranges[i];
  const first = i === 0, last = i === 2;
  const opacity = useTransform(p, first ? [0, b - 0.03, b] : last ? [a - 0.02, a + 0.04, 1] : [a - 0.02, a + 0.04, b - 0.03, b], first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(p, [a - 0.02, a + 0.06], [first ? 0 : 30, 0]);
  return (
    <motion.div className="mstory__step" style={{ opacity, y }}>
      <span className="pstory__k">Step {i + 1} of 3</span>
      <h3 className="h3">{s.title}</h3>
      <p>{s.text}</p>
    </motion.div>
  );
}

export const mapLabels = ["IFOURHUB", "Free visit", "Small fuel charge", "5 km"];

export default function MapStory() {
  const track = useRef(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  return (
    <section className="mstory" aria-label="Doorstep service">
      <div ref={track} className="mstory__track">
        <div className="mstory__stage">
          <MapScene progress={scrollYProgress} labels={mapLabels} className="mstory__gl" />
          <div className="wrap mstory__copy">
            <h2 className="h2">Inside 5 km, every service comes to your door free.</h2>
            <p className="lead">Repairs, delivery, setup and trade-in checks, with no visit charge. Further out, a small fuel charge, confirmed before we set off.</p>
            <div className="mstory__steps">{visitSteps.map((s, i) => <Step key={s.title} s={s} i={i} p={scrollYProgress} />)}</div>
            <div className="hero__actions">
              <a className="btn btn--lime" href={wa(msg.visit)} target="_blank" rel="noopener"><WhatsApp className="btn__icon" />Book a visit</a>
              <Link className="link" href="/free-doorstep">See the free service<Chevron /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
