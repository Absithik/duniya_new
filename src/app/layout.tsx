import type { Metadata } from "next";
import { Poppins, Open_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const poppins = Poppins({
  variable: "--font-headings",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Knowledge Duniya | Structured Hindi Learning for Tamil Learners",
  description: "Learn Hindi in a structured, comfortable environment designed specifically for Tamil speakers. Master spoken Hindi, business communication, and DBHPS examinations with 25+ years of expert mentor guidance.",
  keywords: [
    "Learn Hindi through Tamil",
    "Hindi classes in Tamil Nadu",
    "DBHPS exam coaching Chennai",
    "Spoken Hindi for Tamil speakers",
    "Hindi speaking course Tamil",
    "Dakshina Bharat Hindi Prachar Sabha coaching",
    "Knowledge Duniya Hindi"
  ],
  authors: [{ name: "Knowledge Duniya" }],
  creator: "Knowledge Duniya",
  metadataBase: new URL("https://knowledgeduniya.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Knowledge Duniya | Structured Hindi Learning for Tamil Learners",
    description: "Premium, mentor-led Hindi learning platform designed for Tamil speakers. Live classes, certified DBHPS exam prep, and professional communication skills.",
    url: "https://knowledgeduniya.com",
    siteName: "Knowledge Duniya",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Knowledge Duniya | Hindi Learning for Tamil Speakers",
    description: "Structured live classes, spoken Hindi, and DBHPS exams guided by an expert mentor with 25+ years experience.",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${openSans.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-brand-text-primary">
        {/* Sticky premium header */}
        <Header />
        
        {/* Main educational website contents */}
        <main className="flex-grow">{children}</main>
        
        {/* Trust educational footer */}
        <Footer />
        
        {/* Direct mentor messaging support */}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
