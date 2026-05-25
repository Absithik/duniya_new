import type { Metadata } from "next";
import Link from "next/link";
import {
  Heart,
  BookOpen,
  Users,
  Target,
  GraduationCap,
  Lightbulb,
  MessageCircle,
  CheckCircle2,
  Star,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About the Mentor | Knowledge Duniya",
  description:
    "Learn about the teaching philosophy and 25+ year legacy of structured, patient Hindi mentorship designed specifically for Tamil learners.",
  alternates: { canonical: "/about" },
};

const teachingPhilosophy = {
  headline: "Calm Learning. Clear Understanding. Consistent Progress.",
  subtitle: "The goal is not rushed learning or memorization.",
  focus: [
    "Understanding concepts clearly",
    "Improving confidence gradually",
    "Building practical language ability through structured learning"
  ],
  footer: "Every learner progresses differently. The teaching style is designed to support that journey patiently."
};

const designedFor = [
  "DBHPS exam learners",
  "Working professionals",
  "College students",
  "Spoken Hindi learners",
  "Tamil learners starting from basics"
];

const learningApproach = [
  {
    title: "Structured Foundation",
    description: "Build strong basics before moving toward advanced communication and exams."
  },
  {
    title: "Practical Communication",
    description: "Focus on real understanding instead of theoretical memorization alone."
  },
  {
    title: "Guided Support",
    description: "Consistent mentor guidance throughout the learning process."
  }
];

const whatsappLink =
  "https://wa.me/919876543210?text=Hello%21%20I%20read%20about%20the%20mentor%20at%20Knowledge%20Duniya%20and%20would%20like%20to%20discuss%20my%20learning%20goals.";

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative pt-14 pb-20 bg-brand-blue-soft/20 border-b border-brand-blue-medium overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-brand-blue-soft/50 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold tracking-wider text-brand-accent bg-white border border-brand-blue-medium px-3 py-1 rounded-full uppercase">
              Mentor Profile
            </span>
            <h1 className="font-headings text-3xl md:text-4xl font-extrabold text-brand-text-primary mt-4 mb-4 leading-tight">
              About the Mentor
            </h1>
            <p className="font-body text-base md:text-lg text-brand-text-secondary leading-relaxed">
              Structured Hindi learning guided with patience, clarity, and practical understanding for Tamil learners.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 md:py-24 border-b border-brand-blue-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary">
                Introduction
              </h2>
              <div className="font-body text-sm md:text-base text-brand-text-secondary space-y-4 leading-relaxed">
                <p>
                  Learning a new language becomes easier when the guidance is structured, supportive, and easy to understand.
                </p>
                <p>
                  Knowledge Duniya was created to help Tamil learners approach Hindi with confidence instead of fear or hesitation.
                </p>
              </div>
            </div>
            
            <div className="lg:col-span-5">
              <div className="academic-card bg-white border border-brand-blue-medium rounded-2xl p-8 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-brand-blue-soft rounded-xl text-brand-accent shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h3 className="font-headings font-bold text-base text-brand-text-primary">
                    Teaching Approach Focuses On
                  </h3>
                </div>
                <ul className="space-y-3.5">
                  {[
                    "step-by-step learning",
                    "practical understanding",
                    "communication confidence",
                    "long-term consistency"
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm font-semibold font-body text-brand-text-primary capitalize">
                      <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy Section */}
      <section className="py-16 md:py-24 bg-brand-blue-soft/10 border-b border-brand-blue-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-wider text-brand-accent bg-brand-blue-soft border border-brand-blue-medium px-3 py-1 rounded-full uppercase">
              Teaching Philosophy
            </span>
            <h2 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary mt-3 mb-3">
              {teachingPhilosophy.headline}
            </h2>
            <p className="font-body text-base text-brand-text-secondary italic">
              "{teachingPhilosophy.subtitle}"
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teachingPhilosophy.focus.map((point, index) => (
              <div key={index} className="academic-card bg-white border border-brand-blue-medium rounded-2xl p-7 flex flex-col justify-between shadow-sm">
                <div className="flex gap-4 items-start">
                  <div className="p-2.5 bg-brand-blue-soft rounded-xl text-brand-accent shrink-0">
                    <Star className="w-5 h-5 fill-brand-accent/25" />
                  </div>
                  <p className="font-headings font-semibold text-sm md:text-base text-brand-text-primary leading-snug">
                    {point}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 max-w-2xl mx-auto">
            <p className="font-body text-sm md:text-base text-brand-text-secondary leading-relaxed">
              {teachingPhilosophy.footer}
            </p>
          </div>
        </div>
      </section>

      {/* Who the Programs are Designed For & Learning Approach */}
      <section className="py-16 md:py-24 border-b border-brand-blue-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Who it is designed for */}
            <div className="space-y-6">
              <div>
                <span className="text-xs font-semibold tracking-wider text-brand-accent bg-brand-blue-soft border border-brand-blue-medium px-3 py-1 rounded-full uppercase">
                  Audience Alignment
                </span>
                <h2 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary mt-3 mb-3">
                  Who the Programs Are Designed For
                </h2>
              </div>
              <ul className="space-y-4">
                {designedFor.map((item) => (
                  <li key={item} className="flex items-center gap-3 font-body text-sm md:text-base font-semibold text-brand-text-primary">
                    <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Learning Approach */}
            <div className="space-y-6">
              <div>
                <span className="text-xs font-semibold tracking-wider text-brand-accent bg-brand-blue-soft border border-brand-blue-medium px-3 py-1 rounded-full uppercase">
                  Our Methodology
                </span>
                <h2 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary mt-3 mb-3">
                  Learning Approach
                </h2>
              </div>
              <div className="space-y-6">
                {learningApproach.map((item) => (
                  <div key={item.title} className="academic-card bg-white border border-brand-blue-medium rounded-xl p-5 flex gap-4">
                    <div className="p-2.5 bg-brand-blue-soft rounded-lg text-brand-accent shrink-0 h-fit">
                      <Lightbulb className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-headings font-bold text-sm md:text-base text-brand-text-primary">
                        {item.title}
                      </h3>
                      <p className="font-body text-xs md:text-sm text-brand-text-secondary leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-blue-soft border border-brand-blue-medium rounded-3xl px-8 py-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
            <div className="relative z-10 max-w-xl mx-auto space-y-5">
              <h2 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary">
                Discuss Your Learning Goals
              </h2>
              <p className="font-body text-sm md:text-base text-brand-text-secondary">
                Get guidance on choosing the right learning path based on your current level and goals.
              </p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 font-headings font-bold text-sm text-white bg-brand-whatsapp hover:bg-[#20ba56] rounded-xl transition-colors shadow-md"
              >
                <MessageCircle className="w-5 h-5" />
                Talk to Mentor
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
