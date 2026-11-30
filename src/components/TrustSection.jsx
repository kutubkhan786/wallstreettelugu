import { historicalClaim } from "../data/site";
import { media } from "../data/media";
import { Container } from "./Container";
import { ImageGallery } from "./ImageGallery";
import { Reveal } from "./Reveal";
import { RiskDisclaimer } from "./RiskDisclaimer";
import { SectionHeading } from "./SectionHeading";

const points = [
  {
    title: "8,000+ Telegram community members",
    body: "A growing room for market updates, discussion, and selected live sessions.",
  },
  {
    title: "Live New York session trading",
    body: "The live work is built around the New York session and published on YouTube.",
  },
  {
    title: "Previously shared trade setups",
    body: "Setups shared with the community, kept here as a record of the work.",
  },
  {
    title: "Historical trading records",
    body: historicalClaim,
  },
  {
    title: "Community testimonials",
    body: "Notes from members who follow the sessions and the education.",
  },
];

export function TrustSection() {
  return (
    <section className="bg-ink-2 py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="02 — Credibility"
            title="Built on market experience. Driven by community."
            lede="The community, the New York session, and the market work shared in public."
          />
        </Reveal>
        <ol className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {points.map((point, index) => (
            <li key={point.title} className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline">
              <span className="font-display text-sm text-gold md:col-span-1">0{index + 1}</span>
              <h3 className="text-xl text-white md:col-span-4">{point.title}</h3>
              <p className="text-sm leading-relaxed text-muted md:col-span-7">{point.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h3 className="text-2xl text-white">Trading screenshots</h3>
            <p className="max-w-sm text-right text-xs text-muted">
              Market work shared with the community.
            </p>
          </div>
          <ImageGallery images={media.trading} />
        </div>
        <RiskDisclaimer className="mt-10">
          {historicalClaim} Historical performance does not guarantee future results. Trading forex and
          leveraged products involves significant risk, including the possible loss of your entire investment.
        </RiskDisclaimer>
      </Container>
    </section>
  );
}
