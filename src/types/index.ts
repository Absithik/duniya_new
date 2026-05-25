export interface Inquiry {
  id?: string;
  _id?: string;
  name: string;
  whatsappNumber: string;
  learningGoal: string;
  programInterest: string;
  currentLevel: string;
  status: "New" | "Contacted" | "Enrolled";
  createdAt: string;
}

export interface Program {
  id: string;
  title: string;
  tagline: string;
  overview: string;
  focusAreas: string[];
  suitableFor: string[];
  format: string;
  duration: string;
  ctaText: string;
  whatsappGreeting: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
}
