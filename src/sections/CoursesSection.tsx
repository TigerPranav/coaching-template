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
          subtitle="Choose from our range of high-converting programs designed by expert educators."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid gap-6 md:grid-cols-2"
        >
          {courses.map((course) => (
            <motion.article key={course.id} variants={fadeUp} className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className={`grid h-36 place-content-center rounded-2xl bg-gradient-to-br text-5xl ${course.gradient}`}>
                {course.icon}
              </div>
              <span className="mt-4 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-blue-600">
                {course.tag}
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-slate-900">{course.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-500">{course.description}</p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                <span>⏱ {course.duration}</span>
                <span>🕐 {course.timing}</span>
              </div>
              <ul className="mt-4 space-y-1 text-sm text-slate-600">
                {course.features.map((feature) => (
                  <li key={feature} className="before:mr-2 before:font-bold before:text-blue-600 before:content-['→']">
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#enquiry" className="mt-5 inline-block w-full rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-bold text-white">
                Enquire Now →
              </a>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
