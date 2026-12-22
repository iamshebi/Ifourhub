"use client";
import Script from "next/script";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const GA = process.env.NEXT_PUBLIC_GA4_ID;
const PX = process.env.NEXT_PUBLIC_META_PIXEL_ID;

// Loads GA4 and the Meta Pixel only when their IDs are set in Vercel.
// Counts WhatsApp taps, calls and direction taps as leads, so the ad accounts can learn which ads work.
export default function Tracking() {
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; } // the first page view is sent by the loader scripts below
    if (PX && window.fbq) window.fbq("track", "PageView");
    if (GA && window.gtag) window.gtag("event", "page_view", { page_path: path });
  }, [path]);
  useEffect(() => {
    if (!GA && !PX) return;
    const on = (e) => {
      const a = e.target.closest && e.target.closest("a"); if (!a) return;
      const h = a.getAttribute("href") || "";
      let kind = a.dataset.track || (h.includes("wa.me") || h.includes("whatsapp") ? "whatsapp" : h.startsWith("tel:") ? "call" : h.includes("maps") ? "directions" : "");
      if (!kind) return;
      const label = (a.getAttribute("aria-label") || a.textContent || "").trim().slice(0, 80);
      if (GA && window.gtag) window.gtag("event", kind === "call" ? "call_click" : kind === "directions" ? "directions_click" : "whatsapp_click", { link_text: label, page_path: location.pathname });
      if (PX && window.fbq) window.fbq("track", kind === "directions" ? "FindLocation" : "Contact", { content_name: label, method: kind });
    };
    document.addEventListener("click", on, true);
    return () => document.removeEventListener("click", on, true);
  }, []);
  return (
    <>
      {GA && <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA}');`}</Script>
      </>}
      {PX && <Script id="pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PX}');fbq('track','PageView');`}</Script>}
    </>
  );
}
