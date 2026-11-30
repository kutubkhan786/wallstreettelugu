import { PageHero } from "../components/PageHero";
import { PerformanceDashboard } from "../components/PerformanceDashboard";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

export default function Performance() {
  useDocumentMeta({
    title: "Trading Performance — Wall Street Telugu",
    description:
      "Historical trading records for Wall Street Telugu, shown only when supplied and labelled as verified or unverified. Past performance is not a forecast.",
  });

  return (
    <>
      <PageHero
        eyebrow="Performance"
        title="Historical performance."
        lede="A record of finished work. Past performance is not a forecast."
      />
      <PerformanceDashboard variant="full" />
    </>
  );
}
