import { CountdownBanner } from "../components/common/CountdownBanner";
// import { FloatingWhatsApp } from "../components/common/FloatingWhatsApp";
import { LeadPopup } from "../components/common/LeadPopup";
import { MobileStickyCTA } from "../components/common/MobileStickyCTA";
import { ScrollProgress } from "../components/common/ScrollProgress";
import { Navbar } from "../components/navigation/Navbar";
import { siteConfig } from "../config/siteConfig";
import { useThemeVariables } from "../hooks/useThemeVariables";
import { CoursesSection } from "../sections/CoursesSection";
import { CtaStripSection } from "../sections/CtaStripSection";
import { AboutSection } from "../sections/AboutSection";
import { WhyChooseSection } from "../sections/WhyChooseSection";
import { ResultsSection } from "../sections/ResultsSection";
import { ScholarshipSection } from "../sections/ScholarshipSection";
import { FacultySection } from "../sections/FacultySection";
import { FooterSection } from "../sections/FooterSection";
import { HeroSection } from "../sections/HeroSection";
import { InquirySection } from "../sections/InquirySection";
import { TestimonialsSection } from "../sections/TestimonialsSection";
import { AppSection } from "../sections/AppSection";
import { GallerySection } from "../sections/GallerySection";
import { FaqSection } from "../sections/FaqSection";
import { ContactSection } from "../sections/ContactSection";

export function LandingLayout() {
  useThemeVariables(siteConfig.theme);

  return (
    <>
      <ScrollProgress />
      <CountdownBanner />
      <Navbar />
      <main>
        <HeroSection />
        <CtaStripSection />
        <AboutSection />
        <CoursesSection />
        <WhyChooseSection />
        <ResultsSection />
        <ScholarshipSection />
        <FacultySection />
        <AppSection />
        <GallerySection />
        <FaqSection />
        <TestimonialsSection />
        <InquirySection />
        <ContactSection />
      </main>
      <FooterSection />
      {/* <FloatingWhatsApp /> — re-enable when client provides WhatsApp number */}
      <MobileStickyCTA />
      <LeadPopup />
    </>
  );
}
