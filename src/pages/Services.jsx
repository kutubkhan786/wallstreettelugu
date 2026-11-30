import { CopyTrading } from "../components/CopyTrading";
import { PageHero } from "../components/PageHero";
import { VIPProcess } from "../components/VIPProcess";
import { Button } from "../components/Button";
import { Container } from "../components/Container";
import { services } from "../data/services";
import { site } from "../data/site";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

function ServiceBlock({ service }) {
  const primary =
    service.action === "telegram"
      ? { href: site.telegram }
      : service.action === "education"
        ? { to: "/education" }
        : { to: `/contact?service=${encodeURIComponent(service.enquireService)}#enquire` };

  return (
    <section id={service.id} className="scroll-mt-28 border-t border-white/10 py-16 md:py-20">
      <Container className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-display text-sm text-gold">{service.index}</p>
          <h2 className="mt-3 text-3xl text-white md:text-4xl">{service.title}</h2>
        </div>
        <div className="lg:col-span-8">
          <div className="space-y-4 text-base leading-relaxed text-muted">
            {service.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-6 space-y-3">
            {service.points.map((point) => (
              <li key={point} className="border-l border-gold/60 pl-4 text-sm text-white">
                {point}
              </li>
            ))}
          </ul>
          <Button {...primary} className="mt-8">
            {service.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default function Services() {
  useDocumentMeta({
    title: "Trading Services — Wall Street Telugu",
    description:
      "Free community, VIP trading, copy trading from a stated $2,000, and forex education from Wall Street Telugu.",
  });

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Choose the room that matches the work you want to do."
        lede="Every service is a form of market participation with risk attached. The free community is the open door. The others begin with a conversation."
      />
      <nav className="border-b border-white/10" aria-label="Service sections">
        <Container className="flex gap-6 overflow-x-auto py-4 text-[11px] tracking-[0.16em] uppercase">
          {services.map((service) => (
            <a key={service.id} href={`#${service.id}`} className="shrink-0 text-muted hover:text-gold">
              {service.title}
            </a>
          ))}
        </Container>
      </nav>
      {services.map((service) => (
        <ServiceBlock key={service.id} service={service} />
      ))}
      <VIPProcess />
      <CopyTrading />
    </>
  );
}
