import { doorServices, wa } from "@/lib/content";

const paths = {
  repair: <><rect x="7" y="2.5" width="10" height="19" rx="2.2" /><path d="M10.5 18.5h3" /><path d="m3 9 3 3m0-3-3 3" /></>,
  chip: <><rect x="7" y="7" width="10" height="10" rx="1.6" /><rect x="10" y="10" width="4" height="4" rx=".6" /><path d="M10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5" /></>,
  box: <><path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z" /><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9" /></>,
  battery: <><rect x="3" y="7.5" width="16" height="9" rx="2" /><path d="M21 10.5v3M6.5 10.5v3M9.5 10.5v3M12.5 10.5v3" /></>,
  swap: <><path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5" /></>,
  transfer: <><rect x="2.5" y="4" width="7" height="13" rx="1.6" /><rect x="14.5" y="7" width="7" height="13" rx="1.6" /><path d="M10.5 10.5h3m0 0-1.5-1.5m1.5 1.5L12 12" /></>,
  shield: <><path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6z" /><path d="m8.8 12 2.2 2.2 4.2-4.4" /></>,
  plug: <><path d="M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0zM12 16.5V21" /></>,
};

export default function HeroServices() {
  return (
    <div className="wrap">
      <section className="hsvc" aria-labelledby="hsvc-title">
        <div className="hsvc__head">
          <p className="hsvc__tag"><span className="hsvc__dot" aria-hidden="true" />Free visit within 5 km</p>
          <h2 id="hsvc-title" className="hsvc__title">Everything we do at your door.</h2>
        </div>
        <ul className="hsvc__grid">
          {doorServices.map((s, i) => (
            <li key={s.title} style={{ "--i": i }}>
              <a href={wa(`Hello IFOURHUB, I would like a free doorstep visit for: ${s.title}.\nMy area:\nDetails:`)} target="_blank" rel="noopener" data-track="doorstep_book">
                <span className="hsvc__ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[s.icon]}</svg>
                </span>
                <span className="hsvc__t">{s.title}</span>
                <span className="hsvc__d">{s.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
