import Link from "next/link";
import { site, wa, msg, credits, nav } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__grid">
          <div className="foot__brand">
            <img className="on-dark" src="/img/lockup-light.svg" alt="IFOURHUB" width="140" height="99" /><img className="on-light" src="/img/lockup.svg" alt="" width="140" height="99" />
            <p>New and pre-owned iPhones, accessories and repairs in Taliparamba, with doorstep visits across Kannur.</p>
          </div>
          <div><h4>Pages</h4><ul>{[{ href: "/", label: "Home" }, ...nav].map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul></div>
          <div><h4>Contact</h4><ul>
            <li><a href={wa(msg.hello)} target="_blank" rel="noopener">WhatsApp {site.waDisplay}</a></li>
            <li><a href={`tel:${site.storeLine}`}>Shop {site.storeLineDisplay}</a></li>
            <li><a href={site.instagram} target="_blank" rel="noopener">Instagram</a></li>
            <li><a href={site.waGroup} target="_blank" rel="noopener">WhatsApp updates group</a></li>
          </ul></div>
          <div><h4>Shop</h4><ul>
            <li>{site.town}, {site.district} {site.postcode}</li>
            {site.hours.map((h) => <li key={h.days}>{h.days}, {h.time}</li>)}
            <li><a href={site.maps} target="_blank" rel="noopener">Directions</a></li>
          </ul></div>
        </div>
        <div className="foot__base">
          <span>© {new Date().getFullYear()} IFOURHUB. An independent store. Apple and iPhone are trademarks of Apple Inc.</span>
          <span>Stock photography: {credits.map((c, i) => <span key={c[1]}>{i ? ", " : ""}<a href={`https://unsplash.com/@${c[1]}?utm_source=ifourhub&utm_medium=referral`} target="_blank" rel="noopener">{c[0]}</a></span>)} on <a href="https://unsplash.com/?utm_source=ifourhub&utm_medium=referral" target="_blank" rel="noopener">Unsplash</a>.</span>
        </div>
      </div>
    </footer>
  );
}
