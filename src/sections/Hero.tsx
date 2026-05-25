import Link from "next/link";
import { CheckCircle2, Award, Calendar, BookOpen, Star } from "lucide-react";

export default function Hero() {
  const trustPoints = [
    "Live Online Classes",
    "Prathmic to Praveen Guidance",
    "Spoken Hindi & Communication Skills",
    "Tamil-Friendly Teaching Approach"
  ];

  const whatsappLink = "https://wa.me/919876543210?text=Hello%21%20I%20am%20interested%20in%20learning%20Hindi%20with%20Knowledge%20Duniya.%20Please%20share%20details.";

  return (
    <section className="relative bg-white pt-12 pb-20 md:py-24 overflow-hidden border-b border-brand-blue-soft">
      {/* Dynamic background patterns */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-blue-soft/30 rounded-bl-[200px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Content (7 cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-blue-soft border border-brand-blue-medium rounded-full w-fit">
              <Star className="w-4 h-4 text-brand-accent fill-brand-accent" />
              <span className="text-xs font-semibold text-brand-accent uppercase tracking-wider">
                Tamil Nadu's Premium Structured Platform
              </span>
            </div>

            <h1 className="font-headings text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-text-primary leading-[1.1] tracking-tight">
              Structured Online Hindi Learning <span className="text-brand-accent">for Tamil Learners</span>
            </h1>

            <p className="font-body text-base md:text-lg text-brand-text-secondary leading-relaxed max-w-2xl">
              Live mentor-guided Hindi classes focused on Dakshina Bharat Hindi Prachar Sabha exams, spoken Hindi, and communication confidence for working professionals, students, and serious learners.
            </p>

            {/* Structured checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 py-2">
              {trustPoints.map((point) => (
                <div key={point} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5.5 h-5.5 text-brand-accent shrink-0" />
                  <span className="font-body text-sm font-semibold text-brand-text-primary">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 font-headings font-bold text-sm text-white bg-brand-whatsapp hover:bg-[#20ba56] rounded-xl transition-colors shadow-sm gap-2"
              >
                <span>Talk to Mentor</span>
              </a>
              <Link
                href="/programs"
                className="inline-flex items-center justify-center px-6 py-3.5 font-headings font-bold text-sm text-brand-accent bg-brand-blue-soft hover:bg-brand-blue-medium rounded-xl border border-brand-blue-medium transition-colors"
              >
                Explore Programs
              </Link>
            </div>
          </div>

          {/* Right Visual Image Card (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              {/* Outer decorative card */}
              <div className="absolute inset-0 bg-brand-blue-medium/50 rounded-2xl transform rotate-3 -z-10" />
              
              {/* Core Visual Container */}
              <div className="bg-white border border-brand-blue-medium rounded-2xl p-6 shadow-premium relative overflow-hidden flex flex-col space-y-6">
                
                {/* Academic Graphic / Shield representation */}
                <div className="w-full h-48 bg-brand-blue-soft rounded-xl flex items-center justify-center border border-brand-blue-medium relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#2563eb_1.5px,transparent_1.5px)] [background-size:16px_16px]" />
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <Award className="w-8 h-8 text-brand-accent" />
                    </div>
                    <div className="font-headings font-bold text-sm text-brand-text-primary">
                      Knowledge Duniya Academy
                    </div>
                    <div className="text-[11px] font-body text-brand-text-secondary bg-white px-2 py-0.5 rounded-full border border-gray-100">
                      Dakshina Bharat Syllabus Certified
                    </div>
                  </div>
                </div>

                {/* Mentor Credentials */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-brand-blue-soft rounded-lg text-brand-accent shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-headings font-bold text-sm text-brand-text-primary">25+ Years Experience</div>
                      <div className="text-xs font-body text-brand-text-secondary">Patience-driven academic mentorship</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-brand-green-light rounded-lg text-[#16a34a] shrink-0">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-headings font-bold text-sm text-brand-text-primary">Tamil-Friendly Approach</div>
                      <div className="text-xs font-body text-brand-text-secondary">Phonetics and grammar matching</div>
                    </div>
                  </div>
                </div>

                {/* Secure Trust Stamp */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-brand-text-secondary">
                  <span>✓ Parent-Approved</span>
                  <span>✓ Serious Learning</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
