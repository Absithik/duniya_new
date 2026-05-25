import { FAQS } from "@/constants/data";

/** Injects structured JSON-LD for EducationOrganization into the page <head> */
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationOrganization",
    name: "Knowledge Duniya",
    description:
      "Structured Hindi learning platform for Tamil speakers. Offering live mentor-guided classes for DBHPS exams, spoken Hindi, and professional communication.",
    url: "https://knowledgeduniya.com",
    logo: "https://knowledgeduniya.com/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-98765-43210",
      contactType: "admissions",
      availableLanguage: ["Tamil", "Hindi", "English"],
      hoursAvailable: "Mo-Sa 09:00-18:00",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Tamil Nadu",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Hindi Learning Programs",
      itemListElement: [
        {
          "@type": "Course",
          name: "DBHPS Hindi Exam Program",
          description:
            "Preparation for Dakshina Bharat Hindi Prachar Sabha exams from Prathmic to Praveen level.",
          provider: { "@type": "Organization", name: "Knowledge Duniya" },
        },
        {
          "@type": "Course",
          name: "Spoken Hindi Program",
          description:
            "Conversational Hindi for Tamil speakers — pronunciation, daily dialogue, and confidence building.",
          provider: { "@type": "Organization", name: "Knowledge Duniya" },
        },
        {
          "@type": "Course",
          name: "Hindi Communication Skills Program",
          description:
            "Business and professional Hindi for corporate workers and IT professionals.",
          provider: { "@type": "Organization", name: "Knowledge Duniya" },
        },
      ],
    },
  };
}

/** Generates FAQ schema from the shared data constants */
export function generateFAQSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
