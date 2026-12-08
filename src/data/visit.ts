import type { ProcessStep } from "./types";

export const ENQUIRY_TYPES = [
  {
    id: "stay",
    title: "Stay",
    subtitle: "Rooms and dates",
    ctaLabel: "Enquire",
  },
  {
    id: "experience",
    title: "Farm and experiences",
    subtitle: "Walks, food, craft",
    ctaLabel: "Enquire",
  },
  {
    id: "celebration",
    title: "Celebrations and groups",
    subtitle: "Private gatherings",
    ctaLabel: "Enquire",
  },
  {
    id: "general",
    title: "General",
    subtitle: "Anything else",
    ctaLabel: "Enquire",
  },
] as const;

export type EnquiryTypeId = (typeof ENQUIRY_TYPES)[number]["id"];

export const VISIT_STEPS: ProcessStep[] = [
  { number: "01", title: "By road", description: "Directions and travel time." },
  { number: "02", title: "Arrival", description: "What to expect at the gate." },
  { number: "03", title: "Visiting hours", description: "Days and timings." },
  { number: "04", title: "Before you come", description: "What to bring." },
];

export const FOLLOW_CHANNELS = [
  { label: "Instagram", href: "#follow-instagram" },
  { label: "Facebook", href: "#follow-facebook" },
  { label: "YouTube", href: "#follow-youtube" },
  { label: "WhatsApp", href: "#follow-whatsapp" },
  { label: "Newsletter", href: "#newsletter" },
];
