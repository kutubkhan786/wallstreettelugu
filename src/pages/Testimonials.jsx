import { PageHero } from "../components/PageHero";
import { Testimonials as TestimonialSection } from "../components/Testimonials";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

export default function Testimonials() {
  useDocumentMeta({
    title: "Testimonials — Wall Street Telugu",
    description:
      "Community testimonials for Wall Street Telugu are published only when a member supplies them and agrees to be named.",
  });

  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="The community, in its own words."
        lede="Members on the sessions, the education, and the way they use the community."
      />
      <TestimonialSection />
    </>
  );
}
