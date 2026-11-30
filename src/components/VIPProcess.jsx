import { motion } from "framer-motion";
import { vipSteps } from "../data/services";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { Button } from "./Button";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

export function VIPProcess() {
  const reduced = usePrefersReducedMotion();

  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="05 — VIP access"
          title="A review, then a room."
          lede="Open the brokerage account, complete verification, and request access. A place in the room follows approval."
        />
        <div className="relative mt-16">
          <motion.div
            className="absolute top-5 right-0 left-0 hidden h-px origin-left bg-gold/50 lg:block"
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />
          <ol className="grid gap-10 lg:grid-cols-4">
            {vipSteps.map((step) => (
              <li key={step.index} className="relative">
                <span className="relative z-10 grid h-10 w-10 place-items-center border border-gold bg-ink font-display text-sm text-gold">
                  {step.index}
                </span>
                <h3 className="mt-5 text-xl text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <Button to="/contact?service=VIP%20Trading#enquire" className="mt-12">
          Enquire about VIP access
        </Button>
      </Container>
    </section>
  );
}
