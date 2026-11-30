import { Link } from "react-router-dom";

export function Logo({ compact = false }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Wall Street Telugu, home">
      <span className="grid h-9 w-9 shrink-0 place-items-center border border-gold/80 font-display text-[11px] tracking-[0.14em] text-gold">
        W
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block font-display text-[13px] font-semibold tracking-[0.18em] text-white">
            WALL STREET
          </span>
          <span className="mt-1 block text-[10px] tracking-[0.34em] text-gold">TELUGU</span>
        </span>
      )}
    </Link>
  );
}
