import { pillars } from "../components/AboutSection";
import { Button } from "../components/Button";
import { Container } from "../components/Container";
import { PageHero } from "../components/PageHero";
import { Portrait } from "../components/Portrait";
import { media } from "../data/media";
import { site } from "../data/site";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

export default function About() {
  useDocumentMeta({
    title: "About — Wall Street Telugu",
    description:
      "The story behind Wall Street Telugu: a forex education and trading community focused on market discipline and the New York session.",
  });

  return (
    <>
      <PageHero
        eyebrow="About"
        title="More than trading. A journey of market discipline."
        lede="Market discussion, education, and the New York session."
      />
      <section className="py-16 md:py-24">
        <Container className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Portrait image={media.trader.about} priority />
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow">Biography</p>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Wall Street Telugu is a forex community built around the New York session. The public
                work is market discussion, education, and a clear way to study how currency markets move.
              </p>
              <p>
                The standard is discipline: define the risk, then the idea. Members study the session,
                follow the updates, and decide for themselves how far they want to go.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.telegram}>Join free Telegram</Button>
              <Button to="/services" variant="ghost">
                Explore our services
              </Button>
            </div>
          </div>
        </Container>
      </section>
      <section className="border-t border-white/10 bg-ink-2 py-16 md:py-24">
        <Container>
          <h2 className="text-3xl text-white md:text-4xl">What the community is built around</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {pillars.map((pillar) => (
              <li key={pillar.title} className="border border-white/10 bg-panel p-6">
                <h3 className="text-xl text-white">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{pillar.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
