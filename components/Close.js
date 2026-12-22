import { wa, msg } from "@/lib/content";
import { WhatsApp } from "./Icons";
import Reveal from "./Reveal";

export default function Close({ title = "Questions? Ask us on WhatsApp.", text = "We usually reply during shop hours.", message = msg.hello, action = "Chat on WhatsApp" }) {
  return (
    <section className="wrap close">
      <Reveal className="close__inner">
        <div><h2 className="h2">{title}</h2><p className="lead" style={{ marginTop: "1rem" }}>{text}</p></div>
        <a className="btn btn--lime" href={wa(message)} target="_blank" rel="noopener"><WhatsApp className="btn__icon" />{action}</a>
      </Reveal>
    </section>
  );
}
