import { siteConfig } from "../config/siteConfig";
import { courses } from "../data/content";
import { Container } from "../components/ui/Container";

export function FooterSection() {
  return (
    <footer className="bg-slate-900 py-16 text-white">
      <Container>
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-2xl font-black">🎓 {siteConfig.coachingName}</h3>
            <p className="mt-3 max-w-xs text-sm leading-7 text-white/70">
              Trusted coaching institute focused on outcomes, mentorship and premium student experience.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.08em] text-white/80">Quick Links</h4>
            <div className="mt-4 space-y-2">
              {siteConfig.navLinks.map((link) => (
                <a key={link.href} href={link.href} className="block text-sm text-white/60 hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.08em] text-white/80">Courses</h4>
            <div className="mt-4 space-y-2">
              {courses.map((course) => (
                <a key={course.id} href="#courses" className="block text-sm text-white/60 hover:text-white">
                  {course.title}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.08em] text-white/80">Contact</h4>
            <div className="mt-4 space-y-3 text-sm text-white/70">
              <p>📞 {siteConfig.phone}</p>
              <p>📧 {siteConfig.email}</p>
              <p>📍 {siteConfig.location}</p>
            </div>
            <a href="#enquiry" className="mt-4 inline-flex rounded-full bg-blue-600 px-5 py-2 text-sm font-bold">
              Book Free Demo
            </a>
          </div>
        </div>
        <div className="mt-6 text-sm text-white/50">
          © 2026 {siteConfig.coachingName}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
