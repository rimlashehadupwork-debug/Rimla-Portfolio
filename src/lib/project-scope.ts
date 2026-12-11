export const projectTypeOptions = [
  "AI-Powered App",
  "Full-Stack Web Platform",
  "Cross-Platform Mobile App",
  "E-Commerce / Automation",
  "Custom Idea",
] as const;

export const projectFeatureOptions = [
  "AI Chatbot / OpenAI",
  "User Auth & Dashboards",
  "Mobile iOS & Android",
  "Payments / Booking",
  "API Integration",
  "Not Sure Yet — Help Me Plan",
] as const;

export const projectTimelineOptions = [
  "ASAP / Sprint",
  "1–2 Months",
  "Flexible",
] as const;

export type ProjectType = (typeof projectTypeOptions)[number];
export type ProjectFeature = (typeof projectFeatureOptions)[number];
export type ProjectTimeline = (typeof projectTimelineOptions)[number];

export type ProjectBlueprint = {
  projectType: ProjectType;
  features: ProjectFeature[];
  timeline: ProjectTimeline;
  name: string;
  email: string;
  vision: string;
};
