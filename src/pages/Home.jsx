import { AboutSection } from "../components/AboutSection";
import { CopyTrading } from "../components/CopyTrading";
import { EducationSection } from "../components/EducationSection";
import { Hero } from "../components/Hero";
import { LeadForm } from "../components/LeadForm";
import { PerformanceDashboard } from "../components/PerformanceDashboard";
import { ServicesSection } from "../components/ServicesSection";
import { SocialMedia } from "../components/SocialMedia";
import { Testimonials } from "../components/Testimonials";
import { TrustSection } from "../components/TrustSection";
import { VIPProcess } from "../components/VIPProcess";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

export default function Home() {
  useDocumentMeta({
    title: "Wall Street Telugu — Trade the Markets. Build Your Edge.",
    description:
      "Learn, analyze and navigate the forex markets with Wall Street Telugu. Join the free Telegram community, or enquire about VIP access, copy trading, and education.",
  });

  return (
    <>
      <Hero />
      <SocialMedia />
      <TrustSection />
      <AboutSection />
      <ServicesSection />
      <VIPProcess />
      <CopyTrading />
      <PerformanceDashboard />
      <Testimonials />
      <EducationSection />
      <LeadForm />
    </>
  );
}
