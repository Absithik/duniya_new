import type { Metadata } from "next";
import { PROGRAMS } from "@/constants/data";
import { Check, Calendar, Users, MessageCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Hindi Programs | Knowledge Duniya",
  description:
    "Explore DBHPS exam preparation, spoken Hindi, and professional Hindi communication programs. Structured live online classes for Tamil learners.",
  alternates: { canonical: "/programs" },
};

export default function ProgramsPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative pt-14 pb-20 bg-brand-blue-soft/20 border-b border-brand-blue-medium overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-brand-blue-soft/50 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold tracking-wider text-brand-accent bg-white border border-brand-blue-medium px-3 py-1 rounded-full uppercase">
              Structured Curriculum
            </span>
            <h1 className="font-headings text-3xl md:text-4xl font-extrabold text-brand-text-primary mt-4 mb-4 leading-tight">
              Structured Hindi Learning Programs
            </h1>
            <p className="font-body text-base md:text-lg text-brand-text-secondary leading-relaxed">
              Online mentor-guided programs designed for Tamil learners, working professionals, and DBHPS aspirants.
            </p>
          </div>
        </div>
      </section>

      {/* Programs */}
      {PROGRAMS.map((prog, idx) => {
        const isEven = idx % 2 === 0;
        const waLink = `https://wa.me/919876543210?text=${encodeURIComponent(prog.whatsappGreeting)}`;

        return (
          <section
            key={prog.id}
            id={prog.id}
            className={`py-16 md:py-24 border-b border-brand-blue-soft ${isEven ? "bg-white" : "bg-brand-blue-soft/10"}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Text Column */}
                <div className={`lg:col-span-7 space-y-6 ${!isEven ? "lg:order-2" : ""}`}>
                  <div>
                    <span className="text-xs font-semibold tracking-wider text-brand-accent bg-brand-blue-soft border border-brand-blue-medium px-3 py-1 rounded-full uppercase">
                      {prog.tagline}
                    </span>
                    <h2 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary mt-3 mb-3">
                      {prog.title}
                    </h2>
                    <p className="font-body text-sm md:text-base text-brand-text-secondary leading-relaxed">
                      {prog.overview}
                    </p>
                  </div>

                  {/* Focus Areas */}
                  <div className="space-y-3">
                    <h3 className="font-headings font-bold text-sm uppercase tracking-wider text-brand-text-primary opacity-60">
                      Focus Areas
                    </h3>
                    <ul className="space-y-2.5">
                      {prog.focusAreas.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm font-body text-brand-text-secondary">
                          <Check className="w-4.5 h-4.5 text-brand-accent shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 font-headings font-bold text-sm text-white bg-brand-whatsapp hover:bg-[#20ba56] rounded-xl transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4.5 h-4.5" />
                    {prog.ctaText}
                  </a>
                </div>

                {/* Detail Card Column */}
                <div className={`lg:col-span-5 ${!isEven ? "lg:order-1" : ""}`}>
                  <div className="academic-card bg-white border border-brand-blue-medium rounded-2xl p-7 space-y-6">
                    <div className="flex items-center justify-between text-sm font-body text-brand-text-secondary">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4.5 h-4.5 text-brand-accent" />
                        {prog.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users className="w-4.5 h-4.5 text-brand-accent" />
                        Small Batch
                      </span>
                    </div>

                    <div>
                      <h4 className="font-headings font-bold text-xs uppercase tracking-wider text-brand-text-primary opacity-60 mb-3">
                        Suitable For
                      </h4>
                      <ul className="space-y-2">
                        {prog.suitableFor.map((s) => (
                          <li key={s} className="flex items-start gap-2 text-xs font-body text-brand-text-secondary">
                            <ArrowRight className="w-3.5 h-3.5 text-brand-accent shrink-0 mt-0.5" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-gray-50">
                      <h4 className="font-headings font-bold text-xs uppercase tracking-wider text-brand-text-primary opacity-60 mb-2">
                        Learning Format
                      </h4>
                      <p className="font-body text-xs text-brand-text-secondary leading-relaxed">{prog.format}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Page-level CTA */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-blue-soft border border-brand-blue-medium rounded-3xl px-8 py-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
            <div className="relative z-10 max-w-xl mx-auto space-y-5">
              <h2 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary">
                Not Sure Which Program Fits You?
              </h2>
              <p className="font-body text-sm md:text-base text-brand-text-secondary">
                Talk to the mentor directly. We will assess your current level and guide you to the most suitable program for your specific goals.
              </p>
              <a
                href="https://wa.me/919876543210?text=Hello%21%20I%20am%20not%20sure%20which%20program%20suits%20me.%20Can%20you%20help%20me%20choose%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 font-headings font-bold text-sm text-white bg-brand-whatsapp hover:bg-[#20ba56] rounded-xl transition-colors shadow-md"
              >
                <MessageCircle className="w-5 h-5" />
                Help Me Choose a Program
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
