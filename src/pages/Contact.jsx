import { LeadForm } from "../components/LeadForm";
import { CalendlyEmbed } from "../components/CalendlyEmbed";
import { PageHero } from "../components/PageHero";
import { InstagramIcon, TelegramIcon, YoutubeIcon } from "../components/BrandIcons";
import { Container } from "../components/Container";
import { site } from "../data/site";
import { whatsappLink } from "../lib/whatsapp";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

const channels = [
  { name: "Telegram", href: site.telegram, icon: TelegramIcon, text: "Free community" },
  { name: "YouTube", href: site.youtube, icon: YoutubeIcon, text: "Sessions and lessons" },
  { name: "Instagram", href: site.instagram, icon: InstagramIcon, text: "Updates and notes" },
];

export default function Contact() {
  const whatsapp = whatsappLink("Hello Wall Street Telugu, I would like to enquire.");

  useDocumentMeta({
    title: "Contact — Wall Street Telugu",
    description:
      "Enquire about the Wall Street Telugu community, VIP access, copy trading, or forex education.",
  });

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Your trading journey starts with the right connection."
        lede="The free Telegram community is open. Choose an onboarding time, or send a note about VIP, copy trading, or education."
      />
      <CalendlyEmbed />
      <LeadForm intro={false} />
      <section className="pb-20">
        <Container>
          <h2 className="text-2xl text-white">Direct channels</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {channels.map((channel) => (
              <li key={channel.name}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 border border-white/10 p-5 hover:border-gold/40"
                >
                  <channel.icon className="h-6 w-6 text-gold" />
                  <span>
                    <span className="block text-white">{channel.name}</span>
                    <span className="text-sm text-muted">{channel.text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
            {whatsapp
              ? "WhatsApp is available from the button on this page."
              : "WhatsApp appears on the site once a number is added to the configuration. Until then, Telegram is the direct line."}
          </p>
        </Container>
      </section>
    </>
  );
}
