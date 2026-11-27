import Hero from "@/components/home/Hero";
import CredibilityStrip from "@/components/home/CredibilityStrip";
import Outcomes from "@/components/home/Outcomes";
import Capabilities from "@/components/home/Capabilities";
import SelectedWork from "@/components/home/SelectedWork";
import Industries from "@/components/home/Industries";
import Process from "@/components/home/Process";
import Technology from "@/components/home/Technology";
import ScopeEstimator from "@/components/home/ScopeEstimator";
import EngagementModels from "@/components/home/EngagementModels";
import WhyCalder from "@/components/home/WhyCalder";
import FaqAccordion from "@/components/home/FaqAccordion";
import FinalCta from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CredibilityStrip />
      <Outcomes />
      <Capabilities />
      <SelectedWork />
      <Industries />
      <Process />
      <Technology />
      <ScopeEstimator />
      <EngagementModels />
      <WhyCalder />
      <FaqAccordion />
      <FinalCta />
    </>
  );
}