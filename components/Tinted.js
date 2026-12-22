"use client";
import { useEffect, useRef } from "react";

// Reads the dominant saturated colour of a photo and sets it as --tint on the wrapper,
// so each product gets a blurred glow in its own colour.
export default function Tinted({ src, alt, fallback = "#ADE052", className = "", loading = "lazy", children }) {
  const ref = useRef(null);
  useEffect(() => {
    const img = new Image(); img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const c = document.createElement("canvas"); c.width = c.height = 24;
        const g = c.getContext("2d"); g.drawImage(img, 0, 0, 24, 24);
        const d = g.getImageData(0, 0, 24, 24).data;
        let best = null, bs = -1;
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], gg = d[i + 1], b = d[i + 2], mx = Math.max(r, gg, b), mn = Math.min(r, gg, b);
          const s = (mx - mn) * (mx > 40 ? 1 : 0.2);
          if (s > bs) { bs = s; best = [r, gg, b]; }
        }
        if (best && bs > 40 && ref.current) ref.current.style.setProperty("--tint", `rgb(${best.join(",")})`);
      } catch {}
    };
    img.src = src.replace(/w=\d+/, "w=80");
  }, [src]);
  return (
    <div ref={ref} className={`tinted ${className}`} style={{ "--tint": fallback }}>
      <span className="tinted__glow" aria-hidden="true" />
      <img src={src} alt={alt} loading={loading} />
      {children}
    </div>
  );
}
