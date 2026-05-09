import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../animations/variants";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Container } from "../components/ui/Container";
import { facultyMembers } from "../data/content";

export function FacultySection() {
  return (
    <section id="faculty" className="bg-slate-50 py-20">
      <Container>
        <SectionHeading
          centered
          badge="Our Faculty"
          title="Meet Our Expert Mentors"
          subtitle="Learn from experienced faculty with strong exam and subject expertise."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {facultyMembers.map((faculty) => (
            <motion.article key={faculty.id} variants={fadeUp} className="rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="grid h-40 place-content-center rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 text-6xl">
                {faculty.avatar}
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-slate-900">{faculty.name}</h3>
              <p className="mt-1 text-sm font-semibold text-blue-600">{faculty.subject}</p>
              <p className="mt-1 text-xs text-slate-500">{faculty.experience}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {faculty.badges.map((badge) => (
                  <span key={badge} className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold text-blue-700">
                    {badge}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
