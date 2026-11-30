import { EducationSection } from "../components/EducationSection";
import { PageHero } from "../components/PageHero";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

export default function Education() {
  useDocumentMeta({
    title: "Forex Education — Wall Street Telugu",
    description:
      "Beginner, intermediate, and advanced forex guides from Wall Street Telugu, plus a shelf for YouTube lessons.",
  });

  return (
    <>
      <PageHero
        eyebrow="Education"
        title="A desk for learning the market."
        lede="Read the mechanics first. The guides explain how forex works, how sessions are organised, and why size matters more than a story."
      />
      <EducationSection mode="full" />
    </>
  );
}
