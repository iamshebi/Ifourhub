import "./globals.css";
import "./v3.css";
import "./v4.css";
import "./v5.css";
import "./v6.css";
import "./v7.css";
import "./v8.css";
import "./v9.css";
import "@fontsource/inter-tight/latin-300.css";
import "@fontsource/inter-tight/latin-400.css";
import "@fontsource/inter-tight/latin-500.css";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource/michroma/latin-400.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ButtonGlow from "@/components/ButtonGlow";
import DoorstepPill from "@/components/DoorstepPill";
import FlowBg from "@/components/FlowBg";
import Tracking from "@/components/Tracking";
import { site, wa, msg } from "@/lib/content";
import { WhatsApp } from "@/components/Icons";

const title = "IFOURHUB | iPhone, Android and Phone Repairs in Taliparamba, Kannur";
const description = "New and pre-owned iPhones, Android phones, accessories and repairs in Taliparamba, Kannur. Free doorstep visits within 5 km, trade-in and EMI.";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | IFOURHUB" },
  description,
  openGraph: { title, description, url: site.url, siteName: "IFOURHUB", locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
  keywords: ["iPhone shop Taliparamba", "mobile shop Taliparamba", "phone repair Taliparamba", "pre-owned iPhone Kannur", "iPhone repair Kannur", "mobile accessories Taliparamba", "Android phones Taliparamba"],
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};
export const viewport = { themeColor: "#0f1011", width: "device-width", initialScale: 1, viewportFit: "cover" };

const schema = {
  "@context": "https://schema.org", "@type": "MobilePhoneStore", "@id": `${site.url}/#store`, name: "IFOURHUB", url: site.url,
  telephone: `+${site.wa}`, image: `${site.url}/opengraph-image`, logo: `${site.url}/img/mark.svg`, hasMap: site.maps,
  description,
  areaServed: [{ "@type": "City", name: "Taliparamba" }, { "@type": "AdministrativeArea", name: "Kannur" }],
  contactPoint: [{ "@type": "ContactPoint", telephone: `+${site.wa}`, contactType: "sales", availableLanguage: ["English", "Malayalam"] }, { "@type": "ContactPoint", telephone: site.storeLine, contactType: "customer service" }],
  knowsAbout: ["iPhone", "Android phones", "Phone repair", "Mobile accessories", "Phone trade-in"],
  address: { "@type": "PostalAddress", addressLocality: "Taliparamba", addressRegion: "Kerala", postalCode: site.postcode, addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: site.lat, longitude: site.lng },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "21:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "10:00", closes: "20:00" },
  ],
  sameAs: [site.instagram],
};

// Light by day, dark by night, on the visitor's own clock. A manual choice lasts 8 hours.
const THEME = "(function(){var d=document.documentElement,t;try{var s=JSON.parse(localStorage.getItem('ifh-theme')||'null');if(s&&(s.keep||Date.now()-s.at<288e5))t=s.t}catch(e){}if(!t){var n=new Date(),h=n.getHours()+n.getMinutes()/60;t=h>=6&&h<18.5?'light':'dark'}d.dataset.theme=t;d.style.colorScheme=t})()";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" + THEME }} />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body>
        <FlowBg />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <SmoothScroll />
        <ButtonGlow />
        <Nav />
        {children}
        <Footer />
        <DoorstepPill />
        <Tracking />
        <a className="fab" href={wa(msg.hello)} target="_blank" rel="noopener" aria-label="Chat with IFOURHUB on WhatsApp"><WhatsApp /><span>Chat with us</span></a>
      </body>
    </html>
  );
}
