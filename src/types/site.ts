export type ThemePalette = {
  primary: string;
  primaryDark: string;
  secondary: string;
  accent: string;
  accentSecondary: string;
};

export type SocialLinks = {
  instagram: string;
  facebook: string;
  youtube: string;
  telegram: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export type HeroStat = {
  label: string;
  value: number;
  suffix?: string;
};

export type AboutStat = {
  label: string;
  value: string;
};

export type AboutContent = {
  badge: string;
  title: string;
  subtitle: string;
  founderQuote: string;
  founderAttribution: string;
  points: string[];
  imageEmoji: string;
  imageBadgeValue: string;
  imageBadgeLabel: string;
  stats: AboutStat[];
};

export type Course = {
  id: string;
  tag: string;
  title: string;
  description: string;
  duration: string;
  timing: string;
  icon: string;
  gradient: string;
  features: string[];
};

export type Faculty = {
  id: string;
  name: string;
  subject: string;
  experience: string;
  avatar: string;
  badges: string[];
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  initials: string;
  message: string;
};

export type Feature = {
  id: string;
  icon: string;
  title: string;
  description: string;
};

export type Topper = {
  id: string;
  initials: string;
  name: string;
  exam: string;
  rank: string;
};

export type ResultStat = {
  id: string;
  value: number;
  suffix: string;
  label: string;
};

export type ScholarshipCard = {
  id: string;
  tag: string;
  title: string;
  description: string;
  gradient: string;
  cta: string;
};

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export type GalleryItem = {
  id: string;
  emoji: string;
  label: string;
  gradient: string;
  featured?: boolean;
};

export type SiteConfig = {
  coachingName: string;
  location: string;
  tagline: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  mapLink: string;
  playStoreLink: string;
  appStoreLink: string;
  socialLinks: SocialLinks;
  theme: ThemePalette;
  navLinks: NavLink[];
  heroStats: HeroStat[];
};
