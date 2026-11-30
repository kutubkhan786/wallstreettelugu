import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { nav, site } from "../data/site";
import { Button } from "./Button";
import { Logo } from "./Logo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const itemClass = ({ isActive }) =>
    `text-[11px] font-medium tracking-[0.12em] uppercase transition ${
      isActive ? "text-gold" : "text-muted hover:text-white"
    }`;

  return (
    <>
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur-md">
      <Link
        to="/contact"
        className="flex h-7 items-center justify-center gap-x-3 bg-[#E10600] px-4 text-center text-[10px] font-semibold tracking-[0.14em] text-white uppercase"
      >
        <span>Onboarding offer</span>
        <span className="hidden font-medium tracking-[0.04em] normal-case sm:inline">
          Book this month and join at a reduced rate
        </span>
        <span className="underline decoration-white/50 underline-offset-2">Book now</span>
      </Link>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-[4.5rem] md:px-8">
        <Logo />
        <nav className="hidden items-center gap-3 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} className={itemClass} end={item.to === "/"}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Button href={site.telegram} className="px-4 py-2.5">
              Join community
            </Button>
          </div>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center border border-white/15 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
    {open && (
      <nav
        id="mobile-nav"
        className="fixed inset-x-0 bottom-0 top-[5.75rem] z-[45] overflow-y-auto bg-ink px-6 py-8 md:top-[6.25rem] lg:hidden"
        aria-label="Mobile"
      >
          <ul className="space-y-2">
            {nav.map((item) => (
              <li key={item.to} className="border-b border-white/10">
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className="block py-4 font-display text-3xl text-white"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Button href={site.telegram} className="mt-8 w-full">
            Join community
          </Button>
        </nav>
      )}
    </>
  );
}
