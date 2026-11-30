import { Link } from "react-router-dom";
import { nav, performanceDisclaimer, site } from "../data/site";
import { services } from "../data/services";
import { InstagramIcon, TelegramIcon, YoutubeIcon } from "./BrandIcons";
import { Logo } from "./Logo";
import { whatsappLink } from "../lib/whatsapp";

const social = [
  { label: "YouTube", href: site.youtube, icon: YoutubeIcon },
  { label: "Telegram", href: site.telegram, icon: TelegramIcon },
  { label: "Instagram", href: site.instagram, icon: InstagramIcon },
];

export function Footer() {
  const whatsapp = whatsappLink("Hello Wall Street Telugu, I would like to ask about the community.");

  return (
    <footer className="border-t border-white/10 bg-ink-2">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
            Wall Street Telugu is a forex education and trading community built around market
            discussion, New York session work, and structured learning.
          </p>
          <ul className="mt-6 flex gap-3">
            {social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="grid h-10 w-10 place-items-center border border-white/15 text-gold transition hover:border-gold"
                >
                  <item.icon className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <p className="eyebrow">Navigate</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="eyebrow">Services</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {services.map((service) => (
              <li key={service.id}>
                <Link to={`/services#${service.id}`} className="hover:text-white">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="eyebrow">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <a href={site.telegram} target="_blank" rel="noreferrer" className="hover:text-white">
                Join the free Telegram
              </a>
            </li>
            {whatsapp && (
              <li>
                <a href={whatsapp} target="_blank" rel="noreferrer" className="hover:text-white">
                  WhatsApp
                </a>
              </li>
            )}
            <li>
              <Link to="/contact" className="hover:text-white">
                Enquiry form
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-xs leading-relaxed text-muted md:px-8">
          <p>{performanceDisclaimer}</p>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Wall Street Telugu</p>
            <ul className="flex flex-wrap gap-4">
              <li>
                <Link to="/privacy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/risk" className="hover:text-white">
                  Risk Disclosure
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
