import Link from "next/link";
import { Mail, Phone, MapPin, PlayCircle, ExternalLink, ShieldCheck } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-brand-blue-medium pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12">
          {/* Brand Info (5 cols) */}
          <div className="md:col-span-5 flex flex-col space-y-4">
            <Link href="/" className="flex flex-col">
              <span className="font-headings font-bold text-xl text-brand-text-primary tracking-tight">
                Knowledge Duniya
              </span>
              <span className="text-xs font-body text-brand-text-secondary font-medium tracking-wide">
                Structured Hindi Learning for Tamil Learners
              </span>
            </Link>
            
            <p className="font-body text-sm text-brand-text-secondary leading-relaxed max-w-sm">
              Knowledge Duniya is a structured, trust-focused Hindi learning platform designed specifically for Tamil learners. We prioritize academic integrity, practical communication skills, and serious mentor-led guidance.
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-brand-accent bg-brand-blue-soft border border-brand-blue-medium px-3 py-1.5 rounded-full w-fit">
              <ShieldCheck className="w-4 h-4 text-brand-accent" />
              <span>Mentor-Guided Academic Legacy</span>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="md:col-span-3 flex flex-col space-y-4">
            <h3 className="font-headings font-semibold text-sm text-brand-text-primary uppercase tracking-wider">
              Explore Programs
            </h3>
            <ul className="space-y-2.5 font-body text-sm text-brand-text-secondary">
              <li>
                <Link href="/programs#dbhps-exams" className="hover:text-brand-accent transition-colors flex items-center gap-1">
                  DBHPS Exam Prep <ExternalLink className="w-3.5 h-3.5 opacity-40" />
                </Link>
              </li>
              <li>
                <Link href="/programs#spoken-hindi" className="hover:text-brand-accent transition-colors flex items-center gap-1">
                  Spoken Hindi Cohorts <ExternalLink className="w-3.5 h-3.5 opacity-40" />
                </Link>
              </li>
              <li>
                <Link href="/programs#hindi-communication" className="hover:text-brand-accent transition-colors flex items-center gap-1">
                  Corporate Communication <ExternalLink className="w-3.5 h-3.5 opacity-40" />
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-accent transition-colors">
                  Our Teaching Philosophy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details (4 cols) */}
          <div className="md:col-span-4 flex flex-col space-y-4">
            <h3 className="font-headings font-semibold text-sm text-brand-text-primary uppercase tracking-wider">
              Contact & Support
            </h3>
            <ul className="space-y-3 font-body text-sm text-brand-text-secondary">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-brand-accent mt-0.5 shrink-0" />
                <span>support@knowledgeduniya.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-accent mt-0.5 shrink-0" />
                <div className="flex flex-col">
                  <span>+91 98765 43210</span>
                  <span className="text-xs text-brand-text-secondary/70">Mon - Sat (9 AM - 6 PM)</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-accent mt-0.5 shrink-0" />
                <span>Interactive Live Online Classes based out of Chennai, Tamil Nadu</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brand-blue-medium pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a
              href="https://youtube.com/@knowledgeduniya"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-text-secondary hover:text-red-600 transition-colors flex items-center gap-1 text-sm font-medium"
              title="Knowledge Duniya YouTube Channel"
            >
              <PlayCircle className="w-5 h-5 text-red-600 shrink-0" />
              <span>Watch Free Tutorials</span>
            </a>
          </div>

          <p className="font-body text-xs text-brand-text-secondary text-center md:text-right">
            &copy; {currentYear} Knowledge Duniya. Structured Hindi learning platform for Tamil learners focused on confidence, communication, and guided learning. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
