import { readFileSync } from "fs";
import { join } from "path";
// Read at build time. The admin dashboard commits a new catalog.json and Vercel rebuilds the site.
export function readCatalog() {
  try { return JSON.parse(readFileSync(join(process.cwd(), "public/catalog.json"), "utf8")); }
  catch { return { departments: [], categories: [], products: [] }; }
}
export const deptInfo = {
  iphones: { title: "iPhone", h1: "iPhone, new and pre-owned.", lead: "Current iPhone models, sealed in the box, with selected pre-owned phones. Ask us for storage, colour and what is in the shop today.", seo: ["iPhone Store in Taliparamba", "Explore new and selected pre-owned iPhone options at IFOURHUB. Ask about storage, condition, battery health and availability."] },
  android: { title: "Android", h1: "Android phones from leading brands.", lead: "Samsung, OnePlus, Xiaomi, Vivo, OPPO, Realme, Motorola and more. Tell us the RAM and storage you want and we will check.", seo: ["Android Phones in Taliparamba", "Discover Android smartphones from leading brands. Enquire about current models, storage variants and availability."] },
  accessories: { title: "Accessories", h1: "Protection, power and everything in between.", lead: "Cases, screen glass, chargers, cables, power banks, car mounts and storage for the phone you already have.", seo: ["Mobile Accessories in Taliparamba", "Explore phone cases, screen protection, chargers, cables, power banks and useful mobile accessories."] },
  audio: { title: "Audio", h1: "Sound for every day.", lead: "Wireless earbuds, neckbands, headphones, speakers and microphones.", seo: ["Earbuds, Headphones and Speakers in Taliparamba", "Wireless earbuds, neckbands, over-ear headphones, Bluetooth speakers and microphones at IFOURHUB."] },
  watches: { title: "Watches", h1: "Watches for every wrist.", lead: "Premium watches for everyday wear and gifting, with smartwatches and straps. Ask on WhatsApp for photos of what is on the shelf this week.", seo: ["Watches in Taliparamba", "Premium watches, smartwatches and watch straps at IFOURHUB, Taliparamba. Ask for photos of this week's range on WhatsApp."] },
  wearables: { title: "Wearables", h1: "On your wrist.", lead: "Smartwatches, fitness bands and straps, set up with your phone before you leave.", seo: ["Smartwatches and Fitness Bands in Taliparamba", "Smartwatches, fitness bands and watch straps at IFOURHUB, Taliparamba."] },
  gadgets: { title: "Gadgets", h1: "Small things that help.", lead: "Trackers, stands, tripods and care tools.", seo: ["Phone Gadgets in Taliparamba", "Bluetooth trackers, phone stands, tripods and phone care tools at IFOURHUB."] },
};
