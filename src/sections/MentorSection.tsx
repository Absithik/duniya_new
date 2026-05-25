import { Smile, Award, Heart, CheckCircle } from "lucide-react";

export default function MentorSection() {
  const qualities = [
    {
      icon: Smile,
      title: "Patience",
      description: "A patient, supportive environment where every learner progresses comfortably."
    },
    {
      icon: Award,
      title: "Clarity",
      description: "Clear explanations and step-by-step guidance designed specifically for Tamil speakers."
    },
    {
      icon: Heart,
      title: "Consistency",
      description: "Consistent mentor support and systematic learning throughout the language journey."
    },
    {
      icon: CheckCircle,
      title: "Practical Understanding",
      description: "A focus on real communication confidence and useful, active language ability."
    }
  ];

  return (
    <section className="bg-brand-blue-soft/10 py-16 md:py-24 border-b border-brand-blue-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Mission Letter (7 cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div>
              <span className="text-xs font-semibold tracking-wider text-brand-accent bg-brand-blue-soft px-3 py-1 rounded-full uppercase">
                Structured Mentor Guidance
              </span>
              <h2 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary mt-3">
                Learn with Structured Mentor Guidance
              </h2>
            </div>

            <div className="font-body text-sm md:text-base text-brand-text-secondary space-y-4 leading-relaxed">
              <p>
                Knowledge Duniya was created with a simple goal — to help Tamil learners learn Hindi in a structured, comfortable, and confidence-building environment.
              </p>
              
              <div className="bg-white/80 border border-brand-blue-medium rounded-xl p-4 space-y-2">
                <span className="text-xs font-bold text-brand-accent uppercase tracking-wider block">
                  The learning approach focuses on:
                </span>
                <ul className="grid grid-cols-2 gap-2 text-xs font-semibold text-brand-text-primary">
                  <li className="flex items-center gap-1.5">✓ Patience</li>
                  <li className="flex items-center gap-1.5">✓ Clarity</li>
                  <li className="flex items-center gap-1.5">✓ Consistency</li>
                  <li className="flex items-center gap-1.5">✓ Practical Understanding</li>
                </ul>
              </div>

              <p>
                Whether you are preparing for DBHPS exams, improving communication skills, or starting Hindi from the basics, the focus remains the same: structured learning with proper mentor guidance.
              </p>
            </div>

            {/* Signature Area */}
            <div className="pt-4 border-t border-gray-100 flex flex-col">
              <span className="font-headings font-bold text-sm text-brand-text-primary">
                Knowledge Duniya Academy
              </span>
              <span className="text-xs text-brand-text-secondary">
                Mentor-led, structured progression
              </span>
            </div>
          </div>

          {/* Right Column: Values grid (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            {qualities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="academic-card bg-white border border-brand-blue-medium rounded-2xl p-5 flex gap-4"
                >
                  <div className="p-2.5 bg-brand-blue-soft rounded-xl text-brand-accent shrink-0 h-fit">
                    <Icon className="w-5.5 h-5.5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-headings font-bold text-sm text-brand-text-primary">
                      {item.title}
                    </h3>
                    <p className="font-body text-xs text-brand-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
