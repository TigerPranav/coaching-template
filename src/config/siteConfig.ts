import type { SiteConfig } from "../types/site";

export const siteConfig: SiteConfig = {
  coachingName: "Bright Future Academy",
  location: "Aurangabad, Maharashtra",
  tagline: "Build Your Future With Expert Guidance",
  phone: "+91 98765 43210",
  whatsappNumber: "919876543210",
  email: "info@brightfutureacademy.com",
  address: "Near Kranti Chowk, Aurangabad - 431001, Maharashtra",
  mapLink: "https://maps.google.com",
  playStoreLink: "#",
  appStoreLink: "#",
  socialLinks: {
    instagram: "#",
    facebook: "#",
    youtube: "#",
    telegram: "#",
  },
  theme: {
    primary: "#2563eb",
    primaryDark: "#1d4ed8",
    secondary: "#0f172a",
    accent: "#f59e0b",
    accentSecondary: "#10b981",
  },
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Courses", href: "#courses" },
    { label: "Faculty", href: "#faculty" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Enquiry", href: "#enquiry" },
  ],
  heroStats: [
    { label: "Students Trained", value: 5000, suffix: "+" },
    { label: "Result Rate", value: 98, suffix: "%" },
    { label: "Years Experience", value: 10, suffix: "+" },
    { label: "Expert Faculty", value: 50, suffix: "+" },
  ],
};
