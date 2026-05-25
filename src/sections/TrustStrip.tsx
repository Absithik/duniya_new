import { BookOpen, UserCheck, Laptop, MessageSquare, Award } from "lucide-react";

export default function TrustStrip() {
  const items = [
    {
      icon: BookOpen,
      title: "Structured Learning",
      description: "Gradual step-by-step progress"
    },
    {
      icon: UserCheck,
      title: "Mentor Guidance",
      description: "Direct tracking & correction"
    },
    {
      icon: Laptop,
      title: "Flexible Online Classes",
      description: "Convenient morning/evening hours"
    },
    {
      icon: MessageSquare,
      title: "Practical Communication",
      description: "Daily conversational training"
    },
    {
      icon: Award,
      title: "DBHPS Exam Support",
      description: "Prathmic to Praveen guides"
    }
  ];

  return (
    <section className="bg-brand-blue-soft/20 py-8 border-b border-brand-blue-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-brand-blue-medium">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex flex-col items-center text-center p-3 transition-transform duration-300 hover:scale-[1.02] ${
                  idx > 1 ? "pt-6 md:pt-3" : ""
                }`}
              >
                <div className="p-2.5 bg-white border border-brand-blue-medium rounded-full text-brand-accent shadow-sm mb-3">
                  <Icon className="w-5 h-5 shrink-0" />
                </div>
                <h3 className="font-headings font-bold text-xs sm:text-sm text-brand-text-primary mb-1">
                  {item.title}
                </h3>
                <p className="font-body text-[11px] sm:text-xs text-brand-text-secondary">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
