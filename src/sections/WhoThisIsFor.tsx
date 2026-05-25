import { GraduationCap, Briefcase, HeartHandshake } from "lucide-react";

export default function WhoThisIsFor() {
  const cards = [
    {
      icon: GraduationCap,
      title: "DBHPS Exam Learners",
      description: "Structured preparation support from Prathmic to Praveen with guided learning and syllabus-focused practice.",
      badge: "Academic Certification"
    },
    {
      icon: Briefcase,
      title: "Working Professionals",
      description: "Practical Hindi communication training designed for workplace confidence and everyday interaction.",
      badge: "Workplace Fluency"
    },
    {
      icon: HeartHandshake,
      title: "Serious Hindi Learners",
      description: "Step-by-step Hindi learning for learners who want strong reading, writing, and speaking foundations.",
      badge: "Personal Growth"
    }
  ];

  return (
    <section className="bg-white py-16 md:py-24 border-b border-brand-blue-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary mb-4">
            Designed for Learners Seeking Structure & Depth
          </h2>
          <p className="font-body text-sm md:text-base text-brand-text-secondary leading-relaxed">
            We do not sell instant shortcuts. Our batches are carefully organized to provide comprehensive academic mentorship for three specific categories of learners.
          </p>
        </div>

        {/* 3 Premium Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="academic-card bg-white rounded-2xl p-8 flex flex-col justify-between"
              >
                <div>
                  {/* Category chip */}
                  <span className="inline-block text-[10px] font-semibold tracking-wider text-brand-accent bg-brand-blue-soft border border-brand-blue-medium px-2.5 py-1 rounded-full mb-6 uppercase">
                    {card.badge}
                  </span>

                  {/* Header/Icon */}
                  <div className="flex items-center gap-4 mb-5">
                    <div className="p-3 bg-brand-blue-soft rounded-xl text-brand-accent shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-headings font-bold text-lg text-brand-text-primary">
                      {card.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="font-body text-sm text-brand-text-secondary leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Sub-indicator */}
                <div className="pt-6 mt-6 border-t border-gray-50 flex items-center text-xs text-brand-text-secondary font-semibold">
                  <span>Structured live cohort model</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
