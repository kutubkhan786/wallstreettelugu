import { Container } from "./Container";

export function PageHero({ eyebrow, title, lede }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 pt-36 pb-16 md:pt-44 md:pb-20">
      <div className="market-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="gold-glow pointer-events-none absolute -left-24 top-0 h-72 w-72" aria-hidden="true" />
      <Container className="relative">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-4xl uppercase text-white md:text-6xl">{title}</h1>
        {lede && <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{lede}</p>}
      </Container>
    </section>
  );
}
