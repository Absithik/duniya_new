import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank You | Knowledge Duniya",
  description: "Your inquiry has been received. Our mentor will connect with you soon.",
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-white py-20 px-4">
      <div className="max-w-lg w-full text-center space-y-8">
        <div className="w-20 h-20 bg-brand-green-light rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>

        <div className="space-y-3">
          <h1 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary">
            Inquiry Received Successfully!
          </h1>
          <p className="font-body text-sm md:text-base text-brand-text-secondary leading-relaxed">
            Thank you for reaching out to Knowledge Duniya. Our mentor will review your
            inquiry and contact you on WhatsApp within 24 hours to discuss your learning
            goals and program options.
          </p>
        </div>

        <div className="bg-brand-blue-soft border border-brand-blue-medium rounded-2xl p-6 text-left space-y-3">
          <h2 className="font-headings font-bold text-sm text-brand-text-primary">
            What Happens Next?
          </h2>
          <ul className="space-y-2 text-sm font-body text-brand-text-secondary">
            {[
              "Mentor reviews your inquiry details",
              "A free 15-minute introductory call or WhatsApp chat",
              "Program recommendation based on your level and goal",
              "Batch schedule and details shared within 24 hours",
            ].map((s) => (
              <li key={s} className="flex items-start gap-2.5">
                <ArrowRight className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/919876543210?text=Hello%21%20I%20just%20submitted%20my%20inquiry%20on%20knowledgeduniya.com.%20Looking%20forward%20to%20hearing%20from%20you!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 font-headings font-bold text-sm text-white bg-brand-whatsapp hover:bg-[#20ba56] rounded-xl transition-colors shadow-sm"
          >
            <MessageCircle className="w-5 h-5" />
            Chat Now on WhatsApp
          </a>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 font-headings font-bold text-sm text-brand-accent bg-brand-blue-soft hover:bg-brand-blue-medium border border-brand-blue-medium rounded-xl transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
