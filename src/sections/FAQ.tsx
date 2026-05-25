"use client";

import { useState } from "react";
import { FAQS } from "@/constants/data";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="bg-brand-blue-soft/10 py-16 md:py-24 border-b border-brand-blue-soft" id="faq">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-wider text-brand-accent bg-brand-blue-soft px-3 py-1 rounded-full uppercase">
            Common Questions
          </span>
          <h2 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary mt-3 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="font-body text-sm md:text-base text-brand-text-secondary leading-relaxed">
            Answers to the most common questions from parents, students, and working professionals considering structured Hindi learning.
          </p>
        </div>

        {/* Accordion Items */}
        <div className="max-w-3xl mx-auto space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`border rounded-2xl overflow-hidden transition-all duration-200 ${
                  isOpen
                    ? "border-brand-accent/20 shadow-sm bg-white"
                    : "border-brand-blue-medium bg-white hover:border-brand-accent/20"
                }`}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left gap-4 group"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-lg shrink-0 transition-colors ${isOpen ? "bg-brand-blue-soft text-brand-accent" : "bg-gray-50 text-brand-text-secondary group-hover:bg-brand-blue-soft group-hover:text-brand-accent"}`}>
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <span className={`font-headings font-semibold text-sm md:text-base transition-colors ${isOpen ? "text-brand-accent" : "text-brand-text-primary"}`}>
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-brand-text-secondary transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-brand-accent" : ""
                    }`}
                  />
                </button>

                {/* Expandable Answer */}
                {isOpen && (
                  <div className="px-6 pb-5">
                    <div className="pl-9 border-l-2 border-brand-blue-medium ml-3">
                      <p className="font-body text-sm text-brand-text-secondary leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Prompt for more questions */}
        <div className="text-center mt-12">
          <p className="font-body text-sm text-brand-text-secondary mb-3">
            Have a question that's not here?
          </p>
          <a
            href="https://wa.me/919876543210?text=Hello%21%20I%20have%20a%20question%20about%20Knowledge%20Duniya%20programs."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 font-headings font-bold text-sm text-white bg-brand-whatsapp hover:bg-[#20ba56] rounded-xl transition-colors"
          >
            Ask Mentor Directly
          </a>
        </div>

      </div>
    </section>
  );
}
