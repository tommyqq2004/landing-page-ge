export interface Testimonial {
  id: string;
  name: string;
  text: string;
  score: string; // e.g., "DSE 5**" or "IELTS 8.0"
}

export type TemplateStyle = 'classic' | 'modern' | 'minimal';

export interface LandingPageData {
  tutorName: string;
  courseTitle: string;
  headline: string;
  subheadline: string;
  teachingPhilosophy: string;
  courseIntro: string;
  syllabus: string[];
  achievements: string[];
  testimonials: Testimonial[];
  price: string;
  originalPrice: string;
  themeColor: 'blue' | 'emerald' | 'rose' | 'violet';
  template: TemplateStyle;
}

export type AppState = 'input' | 'processing' | 'preview';