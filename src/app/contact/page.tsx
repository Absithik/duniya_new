"use client";

import { useState, useEffect } from "react";
// import type { Metadata } from "next";
import { useRouter } from "next/navigation";
import { useActionState } from "react";
import { submitInquiry, ActionResponse } from "@/actions/inquiry";
import {
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Loader2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";



// export const metadata: Metadata = {
//   title: "Contact Knowledge Duniya | Expert Hindi Mentorship",
//   description: "Contact Knowledge Duniya for Hindi classes in Chennai. Get expert guidance from our Hindi mentor, inquire about programs, and start your learning journey.",
//   alternates: { canonical: "/contact" },
// };


const initialState: ActionResponse = { success: false, message: "" };

export default function ContactPage() {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(submitInquiry, initialState);

  // Redirect to thank-you on success
  useEffect(() => {
    if (state.success) {
      const timer = setTimeout(() => router.push("/thank-you"), 1200);
      return () => clearTimeout(timer);
    }
  }, [state.success, router]);

  const programs = [
    "DBHPS Hindi Exam Program",
    "Spoken Hindi Program",
    "Hindi Communication Skills Program",
    "Not sure yet — need guidance",
  ];
  const levels = [
    "Complete Beginner (No Hindi)",
    "Basic (Can read alphabets)",
    "Intermediate (Basic conversations)",
    "Preparing for DBHPS exams",
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative pt-14 pb-20 bg-brand-blue-soft/20 border-b border-brand-blue-medium overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-brand-blue-soft/50 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-brand-accent bg-white border border-brand-blue-medium px-3 py-1 rounded-full uppercase">
              Get in Touch
            </span>
            <h1 className="font-headings text-3xl md:text-4xl font-extrabold text-brand-text-primary mt-4 mb-4 leading-tight">
              Contact Knowledge Duniya
            </h1>
            <p className="font-body text-base md:text-lg text-brand-text-secondary leading-relaxed">
              Discuss your learning goals and get guidance on choosing the right Hindi learning program.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="max-w-4xl mx-auto mb-16 text-center">
            <p className="font-body text-base md:text-lg text-brand-text-secondary leading-relaxed">
              Whether you are preparing for DBHPS exams, improving spoken Hindi, or building communication confidence, guidance is available to help you choose the right learning path.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Contact Info */}
            <div className="lg:col-span-4 space-y-6">

              {/* WhatsApp Support Option */}
              <div className="academic-card bg-white border border-brand-blue-medium rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand-green-light text-brand-whatsapp rounded-lg">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <h3 className="font-headings font-bold text-base text-brand-text-primary">
                    WhatsApp Support
                  </h3>
                </div>
                <p className="font-body text-sm text-brand-text-secondary leading-relaxed">
                  Talk directly for program guidance and learning-related questions.
                </p>
                <a
                  href="https://wa.me/919876543210?text=Hello%21%20I%20would%20like%20to%20get%20program%20guidance%20from%20Knowledge%20Duniya."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 font-headings font-bold text-xs text-white bg-brand-whatsapp hover:bg-[#20ba56] rounded-xl transition-colors shadow-sm"
                >
                  Message on WhatsApp
                </a>
              </div>

              {/* Program Inquiry Option */}
              <div className="academic-card bg-brand-blue-soft/50 border border-brand-blue-medium rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand-blue-soft text-brand-accent rounded-lg">
                    <Loader2 className="w-5 h-5 animate-pulse" />
                  </div>
                  <h3 className="font-headings font-bold text-base text-brand-text-primary">
                    Program Inquiry
                  </h3>
                </div>
                <p className="font-body text-sm text-brand-text-secondary leading-relaxed">
                  Share your learning goals and current level for personalized guidance.
                </p>
              </div>

            </div>

            {/* Right: Form */}
            <div className="lg:col-span-8">
              <div className="academic-card bg-white border border-brand-blue-medium rounded-2xl p-8 md:p-10">
                <h2 className="font-headings font-bold text-xl text-brand-text-primary mb-6">
                  Send a Learning Inquiry
                </h2>

                {state.success ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                    <div className="w-16 h-16 bg-brand-green-light rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="font-headings font-bold text-lg text-brand-text-primary">
                      Inquiry Received!
                    </h3>
                    <p className="font-body text-sm text-brand-text-secondary max-w-sm">
                      {state.message} Redirecting you to the next steps…
                    </p>
                  </div>
                ) : (
                  <form action={formAction} className="space-y-5">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block font-headings font-semibold text-xs uppercase tracking-wider text-brand-text-secondary"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="E.g. Senthil Kumar"
                        className="w-full px-4 py-3 font-body text-sm text-brand-text-primary border border-brand-blue-medium rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-colors placeholder:text-brand-text-secondary/40"
                      />
                      {state.errors?.name && (
                        <p className="text-xs text-red-500 font-body">{state.errors.name[0]}</p>
                      )}
                    </div>

                    {/* WhatsApp Number */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="block font-headings font-semibold text-xs uppercase tracking-wider text-brand-text-secondary"
                      >
                        WhatsApp Number *
                      </label>
                      <input
                        id="contact-phone"
                        name="whatsappNumber"
                        type="tel"
                        required
                        placeholder="E.g. 9876543210"
                        className="w-full px-4 py-3 font-body text-sm text-brand-text-primary border border-brand-blue-medium rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-colors placeholder:text-brand-text-secondary/40"
                      />
                      {state.errors?.whatsappNumber && (
                        <p className="text-xs text-red-500 font-body">
                          {state.errors.whatsappNumber[0]}
                        </p>
                      )}
                    </div>

                    {/* Program Interest */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-program"
                        className="block font-headings font-semibold text-xs uppercase tracking-wider text-brand-text-secondary"
                      >
                        Program Interest *
                      </label>
                      <select
                        id="contact-program"
                        name="programInterest"
                        required
                        className="w-full px-4 py-3 font-body text-sm text-brand-text-primary border border-brand-blue-medium rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-colors"
                      >
                        <option value="">Select a program…</option>
                        {programs.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                      {state.errors?.programInterest && (
                        <p className="text-xs text-red-500 font-body">
                          {state.errors.programInterest[0]}
                        </p>
                      )}
                    </div>

                    {/* Current Level */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-level"
                        className="block font-headings font-semibold text-xs uppercase tracking-wider text-brand-text-secondary"
                      >
                        Current Hindi Level *
                      </label>
                      <select
                        id="contact-level"
                        name="currentLevel"
                        required
                        className="w-full px-4 py-3 font-body text-sm text-brand-text-primary border border-brand-blue-medium rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-colors"
                      >
                        <option value="">Select your current level…</option>
                        {levels.map((l) => (
                          <option key={l} value={l}>
                            {l}
                          </option>
                        ))}
                      </select>
                      {state.errors?.currentLevel && (
                        <p className="text-xs text-red-500 font-body">
                          {state.errors.currentLevel[0]}
                        </p>
                      )}
                    </div>

                    {/* Learning Goal */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-goal"
                        className="block font-headings font-semibold text-xs uppercase tracking-wider text-brand-text-secondary"
                      >
                        Learning Goal *
                      </label>
                      <textarea
                        id="contact-goal"
                        name="learningGoal"
                        required
                        rows={3}
                        placeholder="E.g. pass DBHPS Madhyama, speak confidently with North Indian colleagues, help my child with Hindi homework…"
                        className="w-full px-4 py-3 font-body text-sm text-brand-text-primary border border-brand-blue-medium rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-colors placeholder:text-brand-text-secondary/40 resize-none"
                      />
                      {state.errors?.learningGoal && (
                        <p className="text-xs text-red-500 font-body">
                          {state.errors.learningGoal[0]}
                        </p>
                      )}
                    </div>

                    {/* General error */}
                    {!state.success && state.message && !state.errors && (
                      <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 font-body">
                        {state.message}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isPending}
                      className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 font-headings font-bold text-sm text-white bg-brand-accent hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed rounded-xl transition-colors shadow-sm"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Submitting…
                        </>
                      ) : (
                        "Submit Learning Inquiry"
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Page-level Final CTA */}
      <section className="py-16 md:py-20 bg-brand-blue-soft/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-blue-soft border border-brand-blue-medium rounded-3xl px-8 py-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
            <div className="relative z-10 max-w-xl mx-auto space-y-5">
              <h2 className="font-headings text-2xl md:text-3xl font-extrabold text-brand-text-primary animate-pulse">
                Begin Your Hindi Learning Journey
              </h2>
              <p className="font-body text-sm md:text-base text-brand-text-secondary">
                Structured online Hindi learning with mentor guidance designed for Tamil learners.
              </p>
              <a
                href="https://wa.me/919876543210?text=Hello%21%20I%20am%20ready%20to%20begin%20my%20Hindi%20learning%20journey%20with%20Knowledge%20Duniya."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 font-headings font-bold text-sm text-white bg-brand-whatsapp hover:bg-[#20ba56] rounded-xl transition-colors shadow-md"
              >
                <MessageCircle className="w-5 h-5" />
                Talk to Mentor on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
