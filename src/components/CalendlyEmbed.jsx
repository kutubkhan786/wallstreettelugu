import { useEffect, useRef } from "react";
import { site } from "../data/site";
import { Container } from "./Container";

const WIDGET_SRC = "https://assets.calendly.com/assets/external/widget.js";
const WIDGET_CSS = "https://assets.calendly.com/assets/external/widget.css";

function whenCalendlyReady() {
  if (window.Calendly?.initInlineWidget) return Promise.resolve();

  if (!document.querySelector(`link[href="${WIDGET_CSS}"]`)) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = WIDGET_CSS;
    document.head.appendChild(link);
  }

  let script = document.querySelector(`script[src="${WIDGET_SRC}"]`);
  if (!script) {
    script = document.createElement("script");
    script.src = WIDGET_SRC;
    script.async = true;
    document.body.appendChild(script);
  }

  return new Promise((resolve, reject) => {
    const done = () => {
      if (window.Calendly?.initInlineWidget) resolve();
      else reject(new Error("Calendly failed to load"));
    };
    if (window.Calendly?.initInlineWidget) {
      resolve();
      return;
    }
    script.addEventListener("load", done);
    script.addEventListener("error", () => reject(new Error("Calendly failed to load")));
  });
}

export function CalendlyEmbed() {
  const frame = useRef(null);

  useEffect(() => {
    const parent = frame.current;
    if (!parent) return undefined;
    let cancelled = false;

    whenCalendlyReady()
      .then(() => {
        if (cancelled || !frame.current) return;
        frame.current.innerHTML = "";
        window.Calendly.initInlineWidget({
          url: `${site.calendly}?hide_gdpr_banner=1&background_color=10151d&text_color=ffffff&primary_color=d6ae62`,
          parentElement: frame.current,
        });
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (parent) parent.innerHTML = "";
    };
  }, []);

  return (
    <section id="schedule" className="scroll-mt-28 border-t border-white/10 bg-ink-2 py-16 md:py-20">
      <Container>
        <p className="eyebrow">Onboarding</p>
        <h2 className="mt-4 text-4xl text-white md:text-5xl">Schedule a meeting.</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          Choose a time for client onboarding. The calendar is open here.
        </p>
        <div
          ref={frame}
          className="calendly-frame mt-8 h-[1180px] overflow-hidden border border-white/10 bg-panel"
        />
      </Container>
    </section>
  );
}
