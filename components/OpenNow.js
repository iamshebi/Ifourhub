"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/content";

// Shows today's status in shop time (Asia/Kolkata). Renders the static hours line until mounted.
export default function OpenNow({ fallback = "Open daily from 10 am" }) {
  const [text, setText] = useState(fallback);
  useEffect(() => {
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    const day = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
    const today = site.hours.find((x) => x.dow.includes(day));
    const fmt = (n) => (n > 12 ? `${n - 12} pm` : `${n} am`);
    if (h >= today.open && h < today.close) setText(`Open now, until ${fmt(today.close)}`);
    else if (h < today.open) setText(`Opens today at ${fmt(today.open)}`);
    else setText("Closed now, opens 10 am");
  }, []);
  return <span suppressHydrationWarning>{text}</span>;
}
