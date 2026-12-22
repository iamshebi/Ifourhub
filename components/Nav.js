"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { nav, wa, msg, site } from "@/lib/content";
import { WhatsApp } from "./Icons";
import Mark from "./Mark";
import ThemeToggle from "./ThemeToggle";

const ease = [0.22, 1, 0.36, 1];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const active = nav.find((n) => path.startsWith(n.href))?.href;
  const marker = hover ?? active;

  return (
    <>
      <header className={`nav ${scrolled ? "nav--raised" : ""} ${open ? "nav--open" : ""}`}>
        <div className="nav__bar">
          <Link href="/" className="nav__brand" aria-label="IFOURHUB, home">
            <Mark size={22} />
            <img className="nav__word on-dark" src="/img/wordmark-light.svg" alt="IFOURHUB" width="104" height="13" />
            <img className="nav__word on-light" src="/img/wordmark.svg" alt="" width="104" height="13" />
          </Link>
          <nav className="nav__links" aria-label="Main" onMouseLeave={() => setHover(null)}>
            {nav.map((n) => (
              <div key={n.href} className={`nav__item ${n.sub ? "has-sub" : ""}`} onMouseEnter={() => setHover(n.href)}>
                <Link href={n.href} className={`nav__link ${active === n.href ? "is-current" : ""}`}
                  aria-current={active === n.href ? "page" : undefined} aria-haspopup={n.sub ? "true" : undefined}>
                  {marker === n.href && (
                    <motion.span layoutId="nav-marker" className="nav__marker"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }} />
                  )}
                  <span className="nav__label">{n.label}</span>
                </Link>
                {n.sub && (
                  <div className="nav__drop">
                    <ul>{n.sub.map((s) => <li key={s.href}><Link href={s.href} aria-current={path === s.href ? "page" : undefined}>{s.label}</Link></li>)}</ul>
                  </div>
                )}
              </div>
            ))}
          </nav>
          <ThemeToggle className="nav__tt" />
          <a className="btn btn--solid btn--small nav__cta" href={wa(msg.hello)} target="_blank" rel="noopener">
            <WhatsApp className="btn__icon" />WhatsApp
          </a>
          <button className="nav__toggle" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
            <span /><span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div id="menu" className="menu" role="dialog" aria-modal="true" aria-label="Menu"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }}>
            <ul className="menu__list">
              {[{ href: "/", label: "Home" }, ...nav].map((n, i) => (
                <motion.li key={n.href}
                  initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.55, ease, delay: 0.06 + i * 0.05 }}>
                  <Link href={n.href} className={path === n.href || (n.href !== "/" && path.startsWith(n.href)) ? "is-current" : ""}>{n.label}</Link>
                  {n.sub && <div className="menu__sub">{n.sub.map((s) => <Link key={s.href} href={s.href}>{s.label}</Link>)}</div>}
                </motion.li>
              ))}
            </ul>
            <motion.div className="menu__foot" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.5 }}>
              <a className="btn btn--lime" href={wa(msg.hello)} target="_blank" rel="noopener"><WhatsApp className="btn__icon" />Chat on WhatsApp</a>
              <p>{site.town}, {site.district}</p>
              <ThemeToggle className="menu__tt" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
