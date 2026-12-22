import TradeIn from "@/components/TradeIn";
import Close from "@/components/Close";
import Crumbs from "@/components/Crumbs";
import { msg } from "@/lib/content";

export const metadata = { title: "Trade-in estimator", description: "Get an approximate trade-in value for your iPhone in a few taps. IFOURHUB, Taliparamba, Kannur. Final value confirmed after checking the phone." };

export default function TradeInPage() {
  return (
    <>
      <header className="wrap phead">
        <Crumbs items={[["/", "Home"], ["/trade-in", "Trade-in"]]} />
        <div className="phead__row">
          <h1 className="display">What is your phone worth?</h1>
          <p className="lead">iPhones get an approximate value straight away. Android phones are valued by our team on WhatsApp. Use it towards a new or pre-owned phone, or take cash.</p>
        </div>
      </header>
      <section className="wrap" aria-label="Trade-in estimator"><TradeIn /></section>
      <Close title="Prefer to talk it through?" text="Send photos of the phone on WhatsApp and we will reply with a value." message={msg.trade} action="Send photos on WhatsApp" />
    </>
  );
}
