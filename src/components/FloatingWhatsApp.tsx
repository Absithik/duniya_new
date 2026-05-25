"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show a professional tooltip after 3 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const whatsappLink = "https://wa.me/919876543210?text=Hello%21%20I%20am%20interested%20in%20learning%20Hindi%20with%20Knowledge%20Duniya.%20Please%20share%20details.";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 pointer-events-none">
      {/* Dynamic greeting bubble */}
      {showTooltip && (
        <div className="bg-white border border-brand-blue-medium shadow-lg rounded-2xl p-3 max-w-[240px] pointer-events-auto animate-fadeIn relative text-xs">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 text-brand-text-secondary hover:text-brand-text-primary focus:outline-none"
            aria-label="Close tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="font-headings font-semibold text-brand-accent mb-0.5">
            Knowledge Duniya Mentor
          </div>
          <p className="font-body text-brand-text-secondary text-[11px] leading-relaxed">
            Vanakkam! Learn Hindi step-by-step. Click here to chat directly and check details.
          </p>
        </div>
      )}

      {/* Floating CTA Icon */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-brand-whatsapp hover:bg-[#20ba56] text-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95 duration-200 pointer-events-auto relative group"
        aria-label="Chat with Hindi Mentor on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-white text-brand-whatsapp" />
        
        {/* Decorative pulsating dot */}
        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-brand-accent border-2 border-white rounded-full animate-ping" />
        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-brand-accent border-2 border-white rounded-full" />
      </a>
    </div>
  );
}
