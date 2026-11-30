import { Link } from "react-router-dom";

export function Logo({ compact = false }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Wall Street Telugu, home">
      <img
        src="/logo.png"
        alt=""
        width="64"
        height="64"
        className={`shrink-0 rounded-full object-cover ${compact ? "h-9 w-9" : "h-11 w-11 md:h-12 md:w-12"}`}
      />
    </Link>
  );
}
