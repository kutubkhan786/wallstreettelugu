import { performanceDisclaimer } from "../data/site";

export function RiskDisclaimer({ children, className = "" }) {
  return (
    <aside className={`border border-white/10 bg-ink px-5 py-4 text-sm leading-relaxed text-muted ${className}`}>
      <p className="eyebrow">Risk disclosure</p>
      <p className="mt-3">{children || performanceDisclaimer}</p>
    </aside>
  );
}
