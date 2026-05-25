import { TIMELINE_STEPS } from "@/constants/data";
import { Sparkles } from "lucide-react";

export default function LearningJourney() {
  return (
    <section className="bg-white py-16 md:py-24 border-b border-brand-blue-soft" id="journey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-semibold tracking-wider text-brand-accent bg-brand-blue-soft px-3 py-1 rounded-full uppercase">
            Step-by-step Progression
          </span>
          <h2 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary mt-3 mb-4">
            The Student Journey
          </h2>
          <p className="font-body text-sm md:text-base text-brand-text-secondary leading-relaxed">
            How we take you from basic sounds to absolute structural fluency without stress. A reliable academic pathway backed by continuous mentorship.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Vertical central line (desktop only) */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full timeline-line hidden md:block" />

          <div className="space-y-12 md:space-y-20 relative">
            {TIMELINE_STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={step.step}
                  className={`flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0 relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  
                  {/* Left content block (takes 45% width on desktop) */}
                  <div className="w-full md:w-[45%] flex flex-col space-y-4">
                    <div className="academic-card bg-white rounded-2xl p-6 md:p-8 border border-brand-blue-medium shadow-premium">
                      <div className="flex items-center gap-3.5 mb-3">
                        <span className="font-headings font-extrabold text-2xl text-brand-accent/30 tracking-tight">
                          {step.step}
                        </span>
                        <h3 className="font-headings font-bold text-base md:text-lg text-brand-text-primary">
                          {step.title}
                        </h3>
                      </div>
                      <p className="font-body text-xs md:text-sm text-brand-text-secondary leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Desktop Center Circle (takes 10% width) */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full bg-white border border-brand-accent flex items-center justify-center shadow-md shrink-0 hidden md:flex z-10">
                    <span className="w-3.5 h-3.5 bg-brand-accent rounded-full" />
                  </div>

                  {/* Right side spacer for layout balance */}
                  <div className="w-full md:w-[45%] hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
