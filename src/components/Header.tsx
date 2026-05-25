"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageSquare, PhoneCall } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Mentor", href: "/about" },
    { name: "Programs", href: "/programs" },
    { name: "Student Journey", href: "/#journey" },
    { name: "Contact", href: "/contact" },
  ];

  const whatsappLink = "https://wa.me/919876543210?text=Hello%21%20I%20am%20interested%20in%20learning%20Hindi%20with%20Knowledge%20Duniya.%20Please%20share%20details.";

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md border-b border-brand-blue-medium py-3 shadow-sm"
          : "bg-white py-4 border-b border-gray-50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <Link href="/" className="flex flex-col group">
            <span className="font-headings font-bold text-xl md:text-2xl text-brand-text-primary tracking-tight group-hover:text-brand-accent transition-colors duration-200">
              Knowledge Duniya
            </span>
            <span className="text-[10px] md:text-xs font-body text-brand-text-secondary font-medium tracking-wide">
              Structured Hindi Learning for Tamil Learners
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href.startsWith("/#") && pathname === "/");
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`font-body text-sm font-medium transition-colors duration-200 hover:text-brand-accent ${
                    isActive ? "text-brand-accent" : "text-brand-text-secondary"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wider uppercase text-white bg-brand-whatsapp hover:bg-[#20ba56] rounded-full transition-colors duration-200 shadow-sm gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              Talk to Mentor
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-text-primary hover:text-brand-accent focus:outline-none p-1.5 rounded-lg hover:bg-brand-blue-soft transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-brand-blue-medium shadow-lg animate-fadeIn">
          <div className="px-4 pt-2 pb-6 space-y-3">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href.startsWith("/#") && pathname === "/");
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2.5 rounded-xl font-body text-base font-medium transition-colors ${
                    isActive
                      ? "bg-brand-blue-soft text-brand-accent"
                      : "text-brand-text-secondary hover:bg-gray-50 hover:text-brand-accent"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-4 border-t border-gray-100">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-brand-whatsapp hover:bg-[#20ba56] rounded-xl transition-colors duration-200 gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                Talk to Mentor on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
