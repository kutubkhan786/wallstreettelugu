import { ArrowUpRight } from "lucide-react";
import { media } from "../data/media";
import { Button } from "./Button";
import { Container } from "./Container";
import { Portrait } from "./Portrait";
import { Reveal } from "./Reveal";

export const pillars = [
  {
    title: "Trading experience",
    body: "Years in the market, spent on the New York session and the currency pairs that move through it.",
  },
  {
    title: "Trading philosophy",
    body: "Define the risk, then the idea. Size follows the invalidation, not the hope attached to a story.",
  },
  {
    title: "Market analysis",
    body: "Commentary is built around price, session context, and what would prove a read wrong. It is analysis, not an instruction.",
  },
  {
    title: "Community mission",
    body: "Give traders a place to study the market together, with education in public and a smaller room for people who ask for it.",
  },
  {
    title: "New York sessions",
    body: "Live work is oriented to the New York session, roughly 08:00 to 17:00 America/New_York. The channel carries the actual schedule.",
  },
];

export function AboutSection() {
  return (
    <section className="py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Portrait image={media.trader.about} />
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.08}>
          <p className="eyebrow">03 — The trader</p>
          <h2 className="mt-4 text-4xl text-white md:text-5xl">
            More than trading. A journey of market discipline.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
            <p>
              Wall Street Telugu is a forex community centred on the New York session. The work in
              public is market discussion, education, and a clear way to study how prices move.
            </p>
            <p>
              Discipline comes first: define the risk, then the idea. The community studies the
              session together and decides what belongs in their own account.
            </p>
          </div>
          <Button to="/about" className="mt-8">
            Discover our journey <ArrowUpRight size={16} />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
