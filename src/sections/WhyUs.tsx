import { SearchCheck, Languages, UserCog, Scale, GraduationCap } from "lucide-react";

export default function WhyUs() {
  const benefits = [
    {
      icon: SearchCheck,
      title: "Structured Learning Approach",
      description: "Hindi learning designed with clear progression instead of random lessons and shortcuts."
    },
    {
      icon: Languages,
      title: "Tamil-Friendly Teaching",
      description: "Concepts explained in a way that helps Tamil learners understand comfortably and confidently."
    },
    {
      icon: UserCog,
      title: "Mentor-Led Guidance",
      description: "Consistent support and guidance throughout the learning journey."
    },
    {
      icon: Scale,
      title: "Communication + Exam Balance",
      description: "Programs designed to improve both practical communication and academic confidence."
    }
  ];

  return (
    <section className="bg-brand-blue-soft/10 py-16 md:py-24 border-b border-brand-blue-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Core benefits (7 cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-8">
            <div>
              <span className="text-xs font-semibold tracking-wider text-brand-accent bg-brand-blue-soft px-3 py-1 rounded-full uppercase">
                Educational Quality
              </span>
              <h2 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary mt-3 mb-4">
                Why Tamil Learners Prefer Our Teaching Approach
              </h2>
              <p className="font-body text-sm md:text-base text-brand-text-secondary leading-relaxed">
                Knowledge Duniya represents structured learning. We avoid cheap commercial hacks in favor of genuine academic support. Here is how we ensure comfortable progress:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {benefits.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="p-2.5 bg-white border border-brand-blue-medium text-brand-accent rounded-xl shrink-0 h-fit shadow-sm">
                      <Icon className="w-5.5 h-5.5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-headings font-bold text-sm md:text-base text-brand-text-primary">
                        {item.title}
                      </h3>
                      <p className="font-body text-xs md:text-sm text-brand-text-secondary leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Visual Graphic layout (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="bg-white border border-brand-blue-medium rounded-2xl p-8 shadow-premium w-full max-w-sm relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue-soft rounded-bl-[100px] -z-10" />

              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-brand-blue-soft rounded-lg text-brand-accent shrink-0">
                  <GraduationCap className="w-5.5 h-5.5" />
                </div>
                <h4 className="font-headings font-bold text-sm text-brand-text-primary">
                  The Bridging Classroom
                </h4>
              </div>

              {/* Graphic elements showcasing the Phonetic bridge */}
              <div className="space-y-4 font-body text-xs text-brand-text-secondary">
                <div className="p-3.5 bg-gray-50 border border-gray-100 rounded-xl space-y-1">
                  <span className="font-semibold text-brand-text-primary uppercase tracking-wider text-[10px] block opacity-60">
                    Tamil Root (Source)
                  </span>
                  <div className="font-headings text-sm font-bold text-brand-text-primary">
                    நான் போகிறேன் <span className="text-xs font-normal font-body opacity-70">(Naan Pogiren)</span>
                  </div>
                </div>

                <div className="flex justify-center py-1">
                  <div className="text-xs text-brand-accent font-semibold bg-brand-blue-soft border border-brand-blue-medium px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Grammatical Alignment
                  </div>
                </div>

                <div className="p-3.5 bg-brand-blue-soft/30 border border-brand-blue-medium rounded-xl space-y-1">
                  <span className="font-semibold text-brand-accent uppercase tracking-wider text-[10px] block opacity-75">
                    Hindi Equivalency (Target)
                  </span>
                  <div className="font-headings text-sm font-bold text-brand-accent">
                    मैं जाता हूँ <span className="text-xs font-normal font-body text-brand-text-primary opacity-80">(Mein Jaata Hoon)</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-[10px] font-semibold tracking-wider text-brand-text-secondary uppercase">
                  <span>✓ Grammar Matched</span>
                  <span>✓ Phonetics Bridge</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
