import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "../data/testimonials";
import { site } from "../data/site";
import { media } from "../data/media";
import { Button } from "./Button";
import { Container } from "./Container";
import { ImageGallery } from "./ImageGallery";
import { SectionHeading } from "./SectionHeading";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

function QuoteCard({ item }) {
  const name = item.nameAuthorised ? item.name : "Community member";
  return (
    <article className="flex min-h-72 w-[85%] shrink-0 snap-start flex-col border border-white/10 bg-panel p-7 md:w-[46%] lg:w-[32%]">
      {item.photo && (
        <img src={item.photo} alt="" className="mb-5 h-16 w-16 object-cover" />
      )}
      <p className="text-base leading-relaxed text-white">“{item.quote}”</p>
      <p className="mt-auto pt-6 text-sm text-gold-soft">{name}</p>
      {item.detail && <p className="mt-1 text-xs text-muted">{item.detail}</p>}
    </article>
  );
}

export function Testimonials() {
  const scroller = useRef(null);
  const reduced = usePrefersReducedMotion();

  const move = (direction) => {
    const element = scroller.current;
    if (!element) return;
    element.scrollBy({
      left: direction * element.clientWidth * 0.8,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="09 — Community"
            title="From the community."
            lede="Members on the sessions, the education, and the way they use the community."
          />
          {testimonials.length > 1 && (
            <div className="flex gap-2">
              <button type="button" aria-label="Previous stories" onClick={() => move(-1)} className="grid h-11 w-11 place-items-center border border-white/15">
                <ChevronLeft size={18} />
              </button>
              <button type="button" aria-label="Next stories" onClick={() => move(1)} className="grid h-11 w-11 place-items-center border border-white/15">
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
        {testimonials.length === 0 ? (
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {["01", "02", "03"].map((slot) => (
              <article key={slot} className="min-h-64 border border-white/10 bg-panel p-7">
                <p className="font-display text-6xl text-gold/30">“</p>
                <p className="mt-6 text-sm leading-relaxed text-muted">
                  Reserved for an authorised community story.
                </p>
                <p className="mt-8 text-[10px] tracking-[0.2em] text-white/40">NO REVIEW ADDED</p>
              </article>
            ))}
          </div>
        ) : (
          <div
            ref={scroller}
            className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
            tabIndex={0}
            aria-label="Testimonial carousel"
          >
            {testimonials.map((item) => (
              <QuoteCard key={item.id} item={item} />
            ))}
          </div>
        )}
        {media.community.length > 0 && (
          <div className="mt-10">
            <ImageGallery images={media.community} />
          </div>
        )}
        <Button href={site.telegram} variant="ghost" className="mt-10">
          Join the community
        </Button>
      </Container>
    </section>
  );
}
