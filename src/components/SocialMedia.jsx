import { site } from "../data/site";
import { InstagramIcon, TelegramIcon, YoutubeIcon } from "./BrandIcons";
import { Button } from "./Button";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Stagger, StaggerItem } from "./Reveal";
import { VideoLibrary } from "./VideoLibrary";
import { ChallengeSection } from "./ChallengeSection";

const channels = [
  {
    name: "YouTube",
    href: site.youtube,
    text: "Live trading sessions and forex educational videos.",
    icon: YoutubeIcon,
    cta: "Open YouTube",
  },
  {
    name: "Telegram",
    href: site.telegram,
    text: "Free trading community and VIP community.",
    icon: TelegramIcon,
    cta: "Open Telegram",
  },
  {
    name: "Instagram",
    href: site.instagram,
    text: "Trading updates, personal journey and educational content.",
    icon: InstagramIcon,
    cta: "Open Instagram",
  },
];

export function SocialMedia() {
  return (
    <>
    <section className="bg-ink-2 pt-12 pb-16 md:pt-16 md:pb-20">
      <Container>
        <div id="channel-videos" className="scroll-mt-28">
          <VideoLibrary />
        </div>
      </Container>
    </section>
    <ChallengeSection />
    <section className="bg-ink-2 py-16 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Channels"
          title="Follow along."
          lede="Sessions, education, and market notes on YouTube, Telegram, and Instagram."
        />
        <Stagger className="mt-12 grid gap-4 lg:grid-cols-3">
          {channels.map((channel) => (
            <StaggerItem key={channel.name}>
              <article className="flex h-full flex-col border border-white/10 bg-panel p-7">
                <channel.icon className="h-7 w-7 text-gold" />
                <h3 className="mt-6 text-2xl text-white">{channel.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{channel.text}</p>
                <Button href={channel.href} variant="ghost" className="mt-8">
                  {channel.cta}
                </Button>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-12 border border-white/10 p-6 md:p-8">
          <p className="eyebrow">Live sessions</p>
          <h3 className="mt-3 text-3xl text-white">Watch the New York session on YouTube.</h3>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            New York session trading is on the YouTube channel, alongside the lessons and market notes.
          </p>
          <Button href={site.youtube} className="mt-6">
            Open the YouTube channel
          </Button>
        </div>
      </Container>
    </section>
    </>
  );
}
