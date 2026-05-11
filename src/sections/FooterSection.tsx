import { siteConfig } from "../config/siteConfig";
import { courses } from "../data/content";
import { Container } from "../components/ui/Container";

const footerQuickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Results", href: "#results" },
  { label: "Faculty", href: "#faculty" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
];

export function FooterSection() {
  return (
    <footer className="bg-slate-900 py-16 text-white">
      <Container>
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <h3 className="text-2xl font-black">🎓 {siteConfig.coachingName}</h3>
            <p className="mt-3 max-w-[280px] text-sm leading-relaxed text-white/60">
              Aurangabad&apos;s most trusted coaching institute since 2014. Building careers, shaping futures, one student at a
              time.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href={siteConfig.socialLinks.instagram}
                className="btn-motion-lift grid h-[38px] w-[38px] place-content-center rounded-[10px] bg-white/10 text-base hover:bg-white/20"
                aria-label="Instagram"
              >
                📸
              </a>
              <a
                href={siteConfig.socialLinks.facebook}
                className="btn-motion-lift grid h-[38px] w-[38px] place-content-center rounded-[10px] bg-white/10 text-base hover:bg-white/20"
                aria-label="Facebook"
              >
                👍
              </a>
              <a
                href={siteConfig.socialLinks.youtube}
                className="btn-motion-lift grid h-[38px] w-[38px] place-content-center rounded-[10px] bg-white/10 text-base hover:bg-white/20"
                aria-label="YouTube"
              >
                ▶
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.06em] text-white/90">Quick Links</h4>
            <div className="mt-4 space-y-2.5">
              {footerQuickLinks.map((link) => (
                <a key={link.href} href={link.href} className="block text-sm text-white/55 transition-colors hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.06em] text-white/90">Courses</h4>
            <div className="mt-4 space-y-2.5">
              {courses.map((course) => (
                <a key={course.id} href="#courses" className="block text-sm text-white/55 transition-colors hover:text-white">
                  {course.title}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.06em] text-white/90">Contact</h4>
            <div className="mt-4 space-y-3 text-sm text-white/60">
              <p className="flex items-center gap-2">
                <span aria-hidden>📞</span> {siteConfig.phone}
              </p>
              <p className="flex items-center gap-2">
                <span aria-hidden>📧</span> info@bfa.com
              </p>
              <p className="flex items-center gap-2">
                <span aria-hidden>📍</span> Aurangabad, MH
              </p>
            </div>
            <a
              href="#enquiry"
              className="btn-motion-lift btn-primary-solid mt-3 inline-flex rounded-full bg-blue-600 px-5 py-2.5 text-[13px] font-bold text-white hover:bg-blue-700"
            >
              Book Free Demo
            </a>
          </div>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-3 text-[13px] text-white/40 sm:flex-row sm:items-center">
          <p>© 2026 {siteConfig.coachingName}, Aurangabad. All rights reserved.</p>
          <p className="text-white/30">Designed with ❤️ | NEET | JEE | MPSC | UPSC | SSC | Banking</p>
        </div>
      </Container>
    </footer>
  );
}
