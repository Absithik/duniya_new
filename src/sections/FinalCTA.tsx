import { MessageCircle, ArrowRight } from "lucide-react";

export default function FinalCTA() {
  const whatsappLink =
    "https://wa.me/919876543210?text=Hello%21%20I%20am%20ready%20to%20start%20my%20Hindi%20learning%20journey.%20Please%20share%20details%20about%20the%20next%20available%20batch.";

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-brand-blue-soft border border-brand-blue-medium rounded-3xl px-8 py-16 md:px-16 overflow-hidden text-center">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#2563eb_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue-medium/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-green-light/60 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-brand-blue-medium rounded-full">
              <span className="w-2 h-2 rounded-full bg-brand-whatsapp animate-pulse" />
              <span className="text-xs font-semibold text-brand-accent uppercase tracking-wider">
                Mentor Available Now
              </span>
            </div>

            <h2 className="font-headings text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-text-primary leading-tight">
              Start Your Hindi Learning Journey with Structured Guidance
            </h2>

            <p className="font-body text-sm md:text-base text-brand-text-secondary leading-relaxed max-w-xl">
              Build Hindi confidence step-by-step through live mentor-guided online learning.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 font-headings font-bold text-sm text-white bg-brand-whatsapp hover:bg-[#20ba56] rounded-xl transition-colors shadow-md gap-2.5"
              >
                <MessageCircle className="w-5 h-5" />
                Talk to Mentor on WhatsApp
              </a>
              <a
                href="/programs"
                className="inline-flex items-center justify-center px-8 py-4 font-headings font-bold text-sm text-brand-accent bg-white hover:bg-brand-blue-soft border border-brand-blue-medium rounded-xl transition-colors gap-2"
              >
                View All Programs
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <p className="text-xs font-body text-brand-text-secondary/70 mt-2">
              No registration fees to explore. First consultation is free.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
