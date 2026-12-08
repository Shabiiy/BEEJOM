export type PlaceholderText = {
  text: string;
  isPlaceholder?: boolean;
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export interface StayItem {
  id: string;
  slug: string;
  eyebrow: string;
  title: string;
  headline: string;
  shortDesc: string;
  description: string;
  bullets: string[];
  image: string;
  fullCardImage: string;
  alt: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ExperienceItem {
  id: string;
  slug: string;
  title: string;
  shortLabel: string;
  description: string;
  durationPlaceholder: string;
  image: string;
  alt: string;
  relatedProjectSlug?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  sketch?: "cow" | "plant" | "farmhouse" | "basket" | "loom";
  image?: string;
}

export interface ProjectItem {
  slug: string;
  eyebrow: string;
  title: string;
  headline: string;
  summary: string;
  bullets: string[];
  image: string;
  alt: string;
  aspectRatio?: string;
  sketch: "cow" | "plant" | "farmhouse" | "basket" | "loom";
  relatedStoryCategory: string;
  relatedStoreCategory?: string;
  relatedStaySlug?: string;
  detailSections: {
    heading: string;
    body: string;
    isPlaceholder?: boolean;
  }[];
  journeySteps?: ProcessStep[];
}

export interface StoreCategory {
  slug: string;
  name: string;
  description: string;
  image?: string;
  alt: string;
  comingSoon?: boolean;
}

export interface ProductItem {
  slug: string;
  name: string;
  isNamePlaceholder: boolean;
  priceDisplay: string;
  priceAmount: number | null;
  isPricePlaceholder: boolean;
  categorySlug: string;
  categoryName: string;
  image: string;
  alt: string;
  originNote: string;
  makerNote: string;
  makingNote: string;
  relatedProjectSlug: string;
  relatedStorySlug: string;
  shippingNote: string;
  returnsNote: string;
}

export interface StoryItem {
  slug: string;
  category: string;
  title: string;
  isTitlePlaceholder: boolean;
  summary: string;
  isSummaryPlaceholder?: boolean;
  image: string;
  alt: string;
  featured?: boolean;
  readTime: string;
  bodyParagraphs: { text: string; isPlaceholder?: boolean }[];
  relatedWorkSlug: string;
  relatedStaySlug: string;
  relatedExperienceSlug: string;
  relatedStoreCategory: string;
}

export type ReviewSource = "Google" | "Airbnb" | "Booking" | "Direct";

export interface ReviewItem {
  id: string;
  text: string;
  isTextPlaceholder?: boolean;
  name: string;
  isNamePlaceholder?: boolean;
  rating: string;
  source: ReviewSource;
  sourceDisplay: string;
  isSourcePlaceholder?: boolean;
  link?: string;
}

export interface PracticalInfoItem {
  id: string;
  title: string;
  details: string;
  isPlaceholder?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  portrait?: string;
  isPlaceholder?: boolean;
}
