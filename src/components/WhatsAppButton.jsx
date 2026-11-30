import { whatsappLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "./BrandIcons";

export function WhatsAppButton() {
  const href = whatsappLink(
    "Hello Wall Street Telugu, I would like to ask about your trading community.",
  );
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Message Wall Street Telugu on WhatsApp"
      className="fixed bottom-24 right-4 z-40 grid h-14 w-14 place-items-center bg-positive text-ink shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition duration-300 hover:scale-105 md:bottom-6 md:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
