import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { communityClaim, riskLine, site } from "../data/site";
import { media } from "../data/media";
import { useCountUp } from "../hooks/useCountUp";
import { Button } from "./Button";
import { CandlestickField } from "./CandlestickField";
import { Container } from "./Container";
import { Portrait } from "./Portrait";
import { Reveal } from "./Reveal";

export function Hero() {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const members = useCountUp(8000, active);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(true);
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden pt-32 md:pt-40">
      <div className="market-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="gold-glow pointer-events-none absolute top-10 -left-10 h-[28rem] w-[28rem]" aria-hidden="true" />
      <Container className="relative grid items-center gap-12 pb-14 lg:grid-cols-12 lg:pb-20">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow">Forex education · New York session</p>
          <h1 className="mt-6 text-[2.7rem] leading-[0.92] text-white uppercase sm:text-6xl lg:text-[3.35rem] xl:text-[3.55rem]">
            Trade the markets.
            <span className="mt-2 block text-gold">Build your edge.</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Learn, analyze and navigate the forex markets with Wall Street Telugu. Join a growing
            trading community built around market insights, education and disciplined trading.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={site.telegram}>
              Join free Telegram <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5" />
            </Button>
            <Button href={site.youtube} variant="ghost">
              Watch live trading
            </Button>
            <Button to="/services" variant="ghost">
              Explore our services
            </Button>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={0.1}>
          <div className="relative">
            <CandlestickField className="pointer-events-none absolute -inset-x-6 -top-16 -z-10 h-72 w-[115%] opacity-80" />
            <Portrait image={media.trader.hero} priority />
          </div>
        </Reveal>
      </Container>
      <div ref={ref} className="border-y border-white/10 bg-ink-2/90">
        <Container className="grid gap-8 py-8 md:grid-cols-3 md:py-10">
          <div>
            <p className="font-display text-4xl text-white md:text-5xl">
              {members.toLocaleString("en-US")}+
            </p>
            <p className="mt-2 text-sm text-white">Community members</p>
            <p className="mt-2 text-xs leading-relaxed text-muted">{communityClaim}</p>
          </div>
          <div className="md:border-l md:border-white/10 md:pl-8">
            <p className="font-display text-2xl text-white md:text-3xl">Live New York session trading</p>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Sessions run through the New York day. The latest one is on YouTube.
            </p>
          </div>
          <div className="md:border-l md:border-white/10 md:pl-8">
            <p className="font-display text-2xl text-white md:text-3xl">Forex education & market analysis</p>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Guides on this site, plus the video archive on the YouTube channel.
            </p>
          </div>
        </Container>
      </div>
      <Container className="py-4">
        <p className="text-xs text-muted">{riskLine}</p>
      </Container>
    </section>
  );
}
