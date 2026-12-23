import { site } from "@/lib/content";
const pages = ["", "/shop", "/shop/iphones", "/shop/android", "/shop/accessories", "/shop/audio", "/shop/watches", "/shop/wearables", "/shop/gadgets", "/pre-owned", "/repairs", "/repairs/iphone", "/repairs/android", "/gallery", "/doorstep", "/free-doorstep", "/trade-in", "/about", "/contact"];
export default function sitemap() {
  return pages.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date(), changeFrequency: "weekly", priority: p ? 0.8 : 1 }));
}
