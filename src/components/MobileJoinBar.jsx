import { useLocation } from "react-router-dom";
import { site } from "../data/site";

export function MobileJoinBar() {
  const { pathname } = useLocation();
  if (pathname === "/contact") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 p-3 backdrop-blur md:hidden">
      <a
        href={site.telegram}
        target="_blank"
        rel="noreferrer"
        className="block bg-gold py-3 text-center text-[12px] font-semibold tracking-[0.16em] text-ink uppercase"
      >
        Join free Telegram
      </a>
    </div>
  );
}
