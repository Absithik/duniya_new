import { TESTIMONIALS } from "@/constants/data";
import { Star, Quote, User } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="bg-white py-16 md:py-24 border-b border-brand-blue-soft" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-wider text-brand-accent bg-brand-blue-soft px-3 py-1 rounded-full uppercase">
            Student & Parent Reviews
          </span>
          <h2 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary mt-3 mb-4">
            Verified Experiences from Serious Learners
          </h2>
          <p className="font-body text-sm md:text-base text-brand-text-secondary leading-relaxed">
            Real feedback from professionals, students, and parents who pursued structured learning pathways with our mentors.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="academic-card bg-white rounded-2xl p-8 border border-brand-blue-medium flex flex-col justify-between relative overflow-hidden"
            >
              {/* Quote graphic element */}
              <div className="absolute top-6 right-6 opacity-[0.03] text-brand-accent">
                <Quote className="w-16 h-16 transform rotate-180" />
              </div>

              <div className="space-y-4">
                {/* Rating stars */}
                <div className="flex items-center gap-1">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-accent text-brand-accent" />
                  ))}
                </div>

                {/* Quote block */}
                <blockquote className="font-body text-sm text-brand-text-secondary leading-relaxed italic">
                  "{test.quote}"
                </blockquote>
              </div>

              {/* User Bio */}
              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-gray-50">
                <div className="w-10 h-10 rounded-full bg-brand-blue-soft border border-brand-blue-medium flex items-center justify-center text-brand-accent shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-headings font-bold text-xs md:text-sm text-brand-text-primary">
                    {test.name}
                  </span>
                  <span className="text-[10px] md:text-xs font-body text-brand-text-secondary">
                    {test.role} • {test.location}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
