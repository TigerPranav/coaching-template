import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../animations/variants";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Container } from "../components/ui/Container";
import { courses } from "../data/content";

export function CoursesSection() {
  return (
    <section id="courses" className="bg-slate-50 py-20">
      <Container>
        <SectionHeading
          centered
          badge="Our Programs"
          title="Courses We Offer"
          subtitle="Choose from our wide range of programs designed by expert educators with proven results."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
        >
          {courses.map((course) => (
            <motion.article
              key={course.id}
              variants={fadeUp}
              className="group cursor-pointer overflow-hidden rounded-[20px] border-[1.5px] border-slate-200 bg-white shadow-[0_4px_24px_rgba(37,99,235,0.06)] transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] hover:-translate-y-2 hover:border-blue-600 hover:shadow-[0_12px_48px_rgba(37,99,235,0.16)]"
            >
              <div className="relative h-40 overflow-hidden">
                <div
                  className={`grid h-full w-full place-content-center bg-gradient-to-br text-[56px] transition-transform duration-500 ease-out group-hover:scale-105 ${course.gradient}`}
                >
                  {course.icon}
                </div>
              </div>
              <div className="p-5">
                <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-blue-600">
                  {course.tag}
                </span>
                <h3 className="mt-2.5 text-xl font-extrabold text-slate-900">{course.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">{course.description}</p>
                <div className="mt-3 flex flex-wrap gap-3.5 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">⏱ {course.duration}</span>
                  <span className="inline-flex items-center gap-1">🕐 {course.timing}</span>
                </div>
                <ul className="mt-3 flex flex-col gap-1 text-xs text-slate-500">
                  {course.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-1.5 before:font-bold before:text-blue-600 before:content-['→']">
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#enquiry"
                  className="course-cta-shine btn-motion-lift btn-primary-solid mt-[18px] flex w-full items-center justify-center rounded-[10px] bg-blue-600 py-3 text-sm font-bold text-white hover:bg-blue-700"
                >
                  Enquire Now →
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
