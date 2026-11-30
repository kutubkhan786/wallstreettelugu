import { ArrowUpRight, GraduationCap, KeyRound, MessagesSquare, Waypoints } from "lucide-react";
import { site } from "../data/site";
import { services } from "../data/services";
import { Button } from "./Button";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Stagger, StaggerItem } from "./Reveal";

const icons = {
  community: MessagesSquare,
  vip: KeyRound,
  copy: Waypoints,
  education: GraduationCap,
};

function actionFor(service) {
  if (service.action === "telegram") return { href: site.telegram };
  if (service.action === "education") return { to: "/education" };
  return { to: `/contact?service=${encodeURIComponent(service.enquireService)}#enquire` };
}

export function ServicesSection() {
  return (
    <section className="bg-ink-2 py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="04 — Services"
          title="Four ways to take part."
          lede="Start in the free room. Move toward VIP, copy trading, or the study desk only if the fit is real. None of these remove market risk."
        />
        <Stagger className="mt-14 grid gap-4 md:grid-cols-2">
          {services.map((service) => {
            const Icon = icons[service.id];
            const action = actionFor(service);
            return (
              <StaggerItem key={service.id}>
                <article className="flex h-full flex-col border border-white/10 bg-panel p-7 transition duration-300 hover:border-gold/40 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center border border-gold/40 text-gold">
                      <Icon size={20} strokeWidth={1.5} />
                    </span>
                    <span className="font-display text-sm text-white/40">{service.index}</span>
                  </div>
                  <h3 className="mt-8 text-2xl text-white">{service.title}</h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{service.summary}</p>
                  {service.id === "copy" && (
                    <p className="mt-4 text-xs tracking-wide text-gold-soft uppercase">
                      Minimum stated capital $2,000
                    </p>
                  )}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Button {...action}>{service.cta}</Button>
                    <a
                      href={`/services#${service.id}`}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.16em] text-gold uppercase"
                    >
                      View the service <ArrowUpRight size={14} />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
