import { challengeEmbedUrl, challengePosts, challengeUrl } from "../data/challenge";
import { site } from "../data/site";
import { Button } from "./Button";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

export function ChallengeSection() {
  return (
    <section id="challenge" className="scroll-mt-28 bg-ink py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="30 day challenge"
          title="30 Day Challenge"
          lede="Thirty days. One target. Watch the reels as the challenge moves."
        />
        <ul className="mt-12 grid gap-6 lg:grid-cols-2">
          {challengePosts.map((post) => (
            <li key={post.code} className="border border-white/10 bg-panel">
              <div className="aspect-[4/5] bg-ink sm:aspect-video">
                <iframe
                  title={post.title}
                  src={challengeEmbedUrl(post.code)}
                  className="h-full w-full"
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                />
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4 px-5 py-5">
                <div>
                  <h3 className="text-xl text-white">{post.title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{post.caption}</p>
                </div>
                <Button href={challengeUrl(post.code)} variant="ghost">
                  Open post
                </Button>
              </div>
            </li>
          ))}
        </ul>
        <Button href={site.instagram} variant="ghost" className="mt-8">
          View the Instagram profile
        </Button>
      </Container>
    </section>
  );
}
