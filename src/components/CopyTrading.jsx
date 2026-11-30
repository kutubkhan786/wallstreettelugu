import { copySteps } from "../data/services";
import { Button } from "./Button";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { whatsappLink } from "../lib/whatsapp";

const accounts = ["Account A", "Account B", "Account C"];

export function CopyTrading() {
  const whatsapp = whatsappLink(
    "Hello Wall Street Telugu, I would like to enquire about copy trading.",
  );

  return (
    <section className="bg-ink-2 py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="06 — Copy trading"
          title="Your account. Automated trade execution."
          lede="The copy link can place trades in an account you fund and configure. It does not remove the chance of loss, and your fills can differ from the source."
        />
        <div className="mt-14 grid items-center gap-8 border border-white/10 bg-panel p-6 md:p-10 lg:grid-cols-[1fr_auto_1fr]">
          <div className="border border-gold/40 p-6">
            <p className="eyebrow">Source</p>
            <h3 className="mt-3 text-2xl text-white">Trading strategy</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              The strategy on one side. The accounts that follow it on the other.
            </p>
          </div>
          <svg viewBox="0 0 120 180" className="mx-auto hidden h-40 w-28 lg:block" aria-hidden="true">
            <path className="market-dash" d="M0 90 H70" fill="none" stroke="#D6AE62" strokeWidth="1" />
            <path className="market-dash" d="M70 90 V20 H120" fill="none" stroke="#D6AE62" strokeWidth="1" />
            <path className="market-dash" d="M70 90 H120" fill="none" stroke="#D6AE62" strokeWidth="1" />
            <path className="market-dash" d="M70 90 V160 H120" fill="none" stroke="#D6AE62" strokeWidth="1" />
          </svg>
          <ul className="space-y-3">
            {accounts.map((account) => (
              <li key={account} className="border border-white/10 px-5 py-4">
                <p className="text-sm text-white">{account}</p>
                <p className="mt-1 text-xs text-muted">Connected account</p>
              </li>
            ))}
          </ul>
        </div>
        <ol className="mt-12 grid gap-6 md:grid-cols-5">
          {copySteps.map((step) => (
            <li key={step.index} className="border-t border-gold/50 pt-4">
              <p className="font-display text-sm text-gold">{step.index}</p>
              <h3 className="mt-3 text-lg text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
        <aside className="mt-10 border border-white/10 px-5 py-4 text-sm leading-relaxed text-muted">
          Copy trading keeps the risk in your account. You can lose some or all of the capital you
          deposit. The stated minimum starting capital is $2,000. Settings, spreads, latency, and
          broker conditions can make your result differ from the source strategy.
        </aside>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/contact?service=Copy%20Trading#enquire">Enquire about copy trading</Button>
          {whatsapp && (
            <Button href={whatsapp} variant="ghost">
              WhatsApp
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
