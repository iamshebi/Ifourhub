import "./globals.css";
import "./v3.css";
import "./v4.css";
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
import { site, wa, msg } from "@/lib/content";
import { WhatsApp } from "@/components/Icons";

const title = "IFOURHUB | iPhone shop in Taliparamba, Kannur";
const description = "New and pre-owned iPhones, accessories and repairs in Taliparamba. Free doorstep visits within 5 km, trade-in up to 80% and EMI available.";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | IFOURHUB" },
  description,
  openGraph: { title, description, url: site.url, siteName: "IFOURHUB", locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport = { themeColor: "#0d0e0c", width: "device-width", initialScale: 1, viewportFit: "cover" };

const schema = {
  "@context": "https://schema.org", "@type": "MobilePhoneStore", name: "IFOURHUB", url: site.url,
  telephone: `+${site.wa}`,
  address: { "@type": "PostalAddress", addressLocality: "Taliparamba", addressRegion: "Kerala", postalCode: site.postcode, addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: site.lat, longitude: site.lng },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "21:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "10:00", closes: "20:00" },
  ],
  sameAs: [site.instagram],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <SmoothScroll />
        <ButtonGlow />
        <Nav />
        {children}
        <Footer />
        <a className="fab" href={wa(msg.hello)} target="_blank" rel="noopener" aria-label="Chat with IFOURHUB on WhatsApp"><WhatsApp /><span>Chat with us</span></a>
      </body>
    </html>
  );
}
