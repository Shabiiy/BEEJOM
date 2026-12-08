import type { TeamMember } from "./types";

export const ABOUT_CONTENT = {
  eyebrow: "About Us",
  headline: "Rooted in care, grown by nature.",
  subtitle: "Why Beejom exists, who is behind it and where it is going.",
  origin: {
    eyebrow: "Origin",
    title: "Why Beejom exists.",
    bodyPlaceholder: "[Origin and beginning, factual, from the team]",
    bullets: ["Origin of Beejom", "Why it exists"],
  },
  landAndAnimals: {
    eyebrow: "Land and animals",
    title: "Soil and indigenous cattle.",
    body: "How land, soil and animals shape everything here.",
    bullets: ["Relationship with land", "Indigenous cattle", "Responsible farming"],
  },
  peopleAndCraft: {
    eyebrow: "People and craft",
    title: "Livelihoods and making.",
    body: "Rural livelihoods, weaving, pottery and women-led making.",
    bullets: ["Community", "Craft and making", "People behind Beejom"],
  },
  connectedInitiatives: [
    { label: "Shreevanam", href: "/our-work/shreevanam" },
    { label: "Dung Ho!!", href: "/our-work/dung-ho" },
    { label: "Bunkar", href: "/our-work/bunkar" },
    { label: "Potternama", href: "/our-work/potternama" },
    { label: "Strijan", href: "/our-work/strijan" },
    { label: "Cattle Preservation Centre", href: "/our-work/cattle-preservation-centre" },
  ],
  vision: {
    eyebrow: "Vision",
    title: "Where Beejom is going.",
    bodyPlaceholder: "[Vision for the future]",
  },
};

export const TEAM_MEMBERS: TeamMember[] = [
  { id: "team-1", name: "[Portrait · Name · Role]", role: "", isPlaceholder: true },
  { id: "team-2", name: "[Portrait · Name · Role]", role: "", isPlaceholder: true },
  { id: "team-3", name: "[Portrait · Name · Role]", role: "", isPlaceholder: true },
  { id: "team-4", name: "[Portrait · Name · Role]", role: "", isPlaceholder: true },
];
