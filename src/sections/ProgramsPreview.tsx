import Link from "next/link";
import { PROGRAMS } from "@/constants/data";
import { Check, Calendar, Users, ArrowRight } from "lucide-react";

export default function ProgramsPreview() {
  return (
    <section className="bg-white py-16 md:py-24 border-b border-brand-blue-soft" id="programs-preview">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-brand-accent bg-brand-blue-soft px-3 py-1 rounded-full uppercase">
              Curriculum Overview
            </span>
            <h2 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary mt-3 mb-4">
              Structured Live Learning Programs
            </h2>
            <p className="font-body text-sm md:text-base text-brand-text-secondary leading-relaxed">
              Explore our structured learning blueprints. Every program includes personalized attention, complete worksheets support, and direct mentor access.
            </p>
          </div>
          <Link
            href="/programs"
            className="inline-flex items-center gap-1.5 font-headings font-bold text-sm text-brand-accent hover:text-blue-700 transition-colors"
          >
            <span>Compare Full Curriculums</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Reusable Program Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROGRAMS.map((prog) => {
            const encodedText = encodeURIComponent(prog.whatsappGreeting);
            const waLink = `https://wa.me/919876543210?text=${encodedText}`;

            return (
              <div
                key={prog.id}
                className="academic-card bg-white rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  {/* Title & Tag */}
                  <div className="mb-6">
                    <h3 className="font-headings font-bold text-lg text-brand-text-primary mb-1.5">
                      {prog.title}
                    </h3>
                    <p className="font-body text-xs font-semibold text-brand-accent uppercase tracking-wider">
                      {prog.tagline}
                    </p>
                  </div>

                  {/* Summary */}
                  <p className="font-body text-sm text-brand-text-secondary leading-relaxed mb-6">
                    {prog.overview}
                  </p>

                  {/* Key Focus List */}
                  <div className="space-y-3 mb-8">
                    <h4 className="font-headings font-bold text-xs uppercase tracking-wider text-brand-text-primary opacity-60">
                      Primary Focus Areas
                    </h4>
                    <ul className="space-y-2.5">
                      {prog.focusAreas.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs text-brand-text-secondary font-body">
                          <Check className="w-4.5 h-4.5 text-brand-accent shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom stats and action */}
                <div className="pt-6 border-t border-gray-50 space-y-4">
                  <div className="flex items-center justify-between text-xs text-brand-text-secondary font-body">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-brand-accent" />
                      {prog.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-brand-accent" />
                      Live Cohort
                    </span>
                  </div>

                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center px-4 py-3 font-headings font-bold text-xs tracking-wider uppercase text-white bg-brand-whatsapp hover:bg-[#20ba56] rounded-xl transition-colors gap-1.5 shadow-sm"
                  >
                    Talk to Mentor
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
