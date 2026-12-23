"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Site-wide reminder of the main offer. Appears after the first screen, never on the offer page itself.
export default function DoorstepPill() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    // Stay hidden while the home page's own list of doorstep services is on screen.
    const panel = () => document.querySelector(".hsvc");
    const on = () => {
      const p = panel();
      const r = p && p.getBoundingClientRect();
      const panelOnScreen = r && r.bottom > 0 && r.top < window.innerHeight;
      setShow(window.scrollY > window.innerHeight * 0.6 && !panelOnScreen);
    };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [path]);
  if (path === "/free-doorstep" || path.startsWith("/admin")) return null;
  return (
    <Link href="/free-doorstep" className={`dpill ${show ? "is-on" : ""}`} aria-hidden={!show} tabIndex={show ? 0 : -1}>
      <span className="dpill__dot" aria-hidden="true" />
      <span className="dpill__t">Free doorstep service within 5 km</span>
      <span className="dpill__go">Book</span>
    </Link>
  );
}
