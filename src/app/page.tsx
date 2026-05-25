import Hero from "@/sections/Hero";
import TrustStrip from "@/sections/TrustStrip";
import WhoThisIsFor from "@/sections/WhoThisIsFor";
import WhyUs from "@/sections/WhyUs";
import ProgramsPreview from "@/sections/ProgramsPreview";
import LearningJourney from "@/sections/LearningJourney";
import MentorSection from "@/sections/MentorSection";
import Testimonials from "@/sections/Testimonials";
import FAQ from "@/sections/FAQ";
import FinalCTA from "@/sections/FinalCTA";
import { generateOrganizationSchema, generateFAQSchema } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Knowledge Duniya | Structured Hindi Learning for Tamil Learners",
  description:
    "Premium mentor-guided Hindi learning platform for Tamil speakers. Live online classes for DBHPS exams, spoken Hindi, and professional communication skills.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const orgSchema = generateOrganizationSchema();
  const faqSchema = generateFAQSchema();

  return (
    <>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Hero />
      <TrustStrip />
      <WhoThisIsFor />
      <WhyUs />
      <ProgramsPreview />
      <LearningJourney />
      <MentorSection />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </>
  );
}
